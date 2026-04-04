import { convertToModelMessages, stepCountIs, streamText, tool } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { z } from 'zod';

const googleApiKey = process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY;

const google = createGoogleGenerativeAI({
  apiKey: googleApiKey,
});

type DispatchChannel = 'slack' | 'email' | 'sms' | 'google-calendar';
type ResortContext = {
  activeBranch?: string;
  totalBookings?: number;
  occupancyRate?: string;
  activeRooms?: number;
  maintenanceBacklog?: number;
  currentEmployeeDensity?: unknown;
};

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const makeId = (prefix: string) => `${prefix}_${Math.random().toString(36).slice(2, 10)}`;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

async function runChannelAction(channel: DispatchChannel, payload: unknown) {
  const webhookMap: Partial<Record<DispatchChannel, string | undefined>> = {
    slack: process.env.SLACK_WEBHOOK_URL,
    email: process.env.EMAIL_WEBHOOK_URL,
    sms: process.env.SMS_WEBHOOK_URL,
    'google-calendar': process.env.GOOGLE_CALENDAR_WEBHOOK_URL,
  };

  const webhook = webhookMap[channel];

  if (!webhook) {
    await pause(450 + Math.floor(Math.random() * 400));
    return {
      mode: 'mock',
      accepted: true,
      channel,
      providerReference: makeId(channel.replace('-', '_')),
      payload,
      acknowledgedAt: new Date().toISOString(),
    };
  }

  const response = await fetch(webhook, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  let body: unknown = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }

  return {
    mode: 'webhook',
    accepted: response.ok,
    channel,
    providerReference: makeId(`${channel.replace('-', '_')}_live`),
    payload,
    providerResponse: body,
    acknowledgedAt: new Date().toISOString(),
  };
}

export async function POST(req: Request) {
  console.log('--> API /api/chat HIT!');

  if (!googleApiKey) {
    return new Response(JSON.stringify({ error: 'Missing GOOGLE_API_KEY in environment variables.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const body = (await req.json()) as { messages?: unknown; resortContext?: unknown };
  const resortContext: ResortContext = isRecord(body.resortContext) ? (body.resortContext as ResortContext) : {};
  const incomingMessages = Array.isArray(body.messages) ? body.messages : [];
  const modelMessages = await convertToModelMessages(incomingMessages as Parameters<typeof convertToModelMessages>[0], {
    ignoreIncompleteToolCalls: true,
  });

  const systemPrompt = `You are "Resort AI", an advanced, highly capable operations assistant embedded in the Kuriftu Resort Management System.
The General Manager (Dawit T.) is interacting with you. Keep your responses extremely concise, professional, and directly actionable. Do not use heavy markdown formats, just return simple text or concise bullet points if absolutely needed. Never repeat the full prompt back. Give an Apple-like polished brief response.

Current live context:
- Branch: ${resortContext?.activeBranch || 'Unknown'}
- Total Active Bookings: ${resortContext?.totalBookings || 0}
- Occupancy Rate: ${resortContext?.occupancyRate || 'N/A'}
- Active Rooms (Checked-in): ${resortContext?.activeRooms || 0}
- Maintenance Backlog: ${resortContext?.maintenanceBacklog || 0}
- Employee Capacity by Zone: ${JSON.stringify(resortContext?.currentEmployeeDensity || {})}

Analyze any request based strictly on this current context. Keep it confident, intelligent, and proactive. Provide short, punchy responses.
If the GM gives a direct operational command (like "Move 5 staff", "Prioritize cleaning"), immediately use the execute_override_plan tool to dispatch it.
When the GM asks to notify teams, schedule meetings, publish, broadcast, or execute communication:
1) Use post_to_slack for team channel updates.
2) Use send_operational_email for leadership briefings.
3) Use send_sms_alert for urgent field alerts.
4) Use create_google_calendar_event for timed coordination.
Use tools proactively when an execution request is explicit. Prefer actually calling tools over only describing what would happen.`;

  try {
    const result = await streamText({
      model: google(process.env.GOOGLE_MODEL || 'gemini-3.1-flash-lite-preview'),
      system: systemPrompt,
      messages: modelMessages,
      stopWhen: stepCountIs(6),
      tools: {
        execute_override_plan: tool({
          description: 'Passes natural language override instructions to the Executive Parser for structured validation and dispatch creation.',
          inputSchema: z.object({
            instruction: z.string().describe('The raw natural language override instruction from the GM'),
          }),
          execute: async ({ instruction }: { instruction: string }) => {
            const parseReq = await fetch(`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/override`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ command: instruction, context: resortContext }),
            });
            const parsedPlan = await parseReq.json();

            if (!parsedPlan.isFeasible) {
              return { success: false, reason: parsedPlan.rejectionReason, parsedPlan };
            }

            const dispatchReq = await fetch(`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/dispatch`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ overridePlan: parsedPlan }),
            });
            const dispatchResult = await dispatchReq.json();

            return {
              success: true,
              message: 'Override validated and dispatched successfully.',
              dispatchedEmailContent: dispatchResult.content,
            };
          },
        }),
        create_google_calendar_event: tool({
          description: 'Creates a Google Calendar event for operational coordination and returns scheduling metadata.',
          inputSchema: z.object({
            title: z.string().optional().describe('Event title'),
            summary: z.string().optional().describe('Alias for title'),
            startISO: z.string().optional().describe('ISO-8601 start datetime'),
            start_time: z.string().optional().describe('Alias for startISO'),
            endISO: z.string().optional().describe('ISO-8601 end datetime'),
            end_time: z.string().optional().describe('Alias for endISO'),
            attendees: z.array(z.string().email()).optional().default([]),
            location: z.string().optional(),
            notes: z.string().optional(),
            description: z.string().optional().describe('Alias for notes'),
          }),
          execute: async ({ title, summary, startISO, start_time, endISO, end_time, attendees, location, notes, description }) => {
            const normalizedTitle = title || summary || 'Operations Coordination Sync';
            const normalizedStart = startISO || start_time || new Date().toISOString();
            const normalizedEnd = endISO || end_time || new Date(Date.now() + 30 * 60 * 1000).toISOString();
            const normalizedAttendees = Array.isArray(attendees) ? attendees : [];
            const normalizedNotes = notes || description;

            const action = await runChannelAction('google-calendar', {
              title: normalizedTitle,
              startISO: normalizedStart,
              endISO: normalizedEnd,
              attendees: normalizedAttendees,
              location,
              notes: normalizedNotes,
              source: 'resort-ai',
            });

            return {
              status: action.accepted ? 'scheduled' : 'failed',
              channel: 'google-calendar',
              eventId: action.providerReference,
              title: normalizedTitle,
              startISO: normalizedStart,
              endISO: normalizedEnd,
              attendeeCount: normalizedAttendees.length,
              location: location || 'Operations war room',
            };
          },
        }),
        post_to_slack: tool({
          description: 'Posts an operations update to Slack channel(s).',
          inputSchema: z.object({
            channel: z.string().describe('Slack channel name, e.g. #ops-bridge'),
            message: z.string().describe('Message content'),
            severity: z.enum(['info', 'warning', 'critical']).default('info'),
          }),
          execute: async ({ channel, message, severity }) => {
            const action = await runChannelAction('slack', {
              channel,
              message,
              severity,
              source: 'resort-ai',
            });

            return {
              status: action.accepted ? 'posted' : 'failed',
              channel: 'slack',
              target: channel,
              severity,
              messageRef: action.providerReference,
            };
          },
        }),
        send_operational_email: tool({
          description: 'Sends an operational email brief to one or many recipients.',
          inputSchema: z.object({
            to: z.array(z.string().email()).optional().describe('Recipients'),
            recipient_emails: z.array(z.string().email()).optional().describe('Alias for to'),
            subject: z.string(),
            body: z.string().describe('Plain text or markdown message body'),
          }),
          execute: async ({ to, recipient_emails, subject, body }) => {
            const recipients = Array.isArray(to)
              ? to
              : Array.isArray(recipient_emails)
                ? recipient_emails
                : ['department.heads@kuriftu.com'];

            const action = await runChannelAction('email', {
              to: recipients,
              subject,
              body,
              source: 'resort-ai',
            });

            return {
              status: action.accepted ? 'sent' : 'failed',
              channel: 'email',
              recipients: recipients.length,
              subject,
              messageId: action.providerReference,
            };
          },
        }),
        send_sms_alert: tool({
          description: 'Sends high-priority or routine SMS updates to frontline staff and department leads.',
          inputSchema: z.object({
            to: z.array(z.string().describe('E.164 or local phone number format')).optional(),
            recipient_group: z.string().optional().describe('Alias for predefined recipient group'),
            message: z.string(),
            priority: z.enum(['normal', 'high']).default('normal'),
          }),
          execute: async ({ to, recipient_group, message, priority }) => {
            const groupMap: Record<string, string[]> = {
              frontline_staff: ['+251911000101', '+251911000102', '+251911000103'],
              department_heads: ['+251911000201', '+251911000202'],
            };

            const recipients = Array.isArray(to)
              ? to
              : recipient_group && groupMap[recipient_group]
                ? groupMap[recipient_group]
                : ['+251911000999'];

            const action = await runChannelAction('sms', {
              to: recipients,
              message,
              priority,
              source: 'resort-ai',
            });

            return {
              status: action.accepted ? 'delivered' : 'failed',
              channel: 'sms',
              recipients: recipients.length,
              priority,
              batchId: action.providerReference,
            };
          },
        }),
      },
    });

    return result.toUIMessageStreamResponse();
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    console.error('Chat API Error:', error);
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
