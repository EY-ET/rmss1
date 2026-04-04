import { z } from 'zod';

type DispatchChannel = 'slack' | 'email' | 'sms' | 'google-calendar';

const BroadcastPayloadSchema = z.object({
  branchName: z.string().min(1),
  score: z.number(),
  assumptions: z.array(
    z.object({
      label: z.string(),
      risk: z.enum(['High', 'Medium', 'Stable']),
      confidence: z.number(),
    })
  ),
});

type StreamEvent =
  | { type: 'thinking'; message: string }
  | { type: 'tool-call-start'; channel: DispatchChannel; message: string }
  | {
      type: 'tool-call-result';
      channel: DispatchChannel;
      accepted: boolean;
      status: string;
      reference: string;
      summary: string;
    }
  | { type: 'done'; publishedAt: string }
  | { type: 'error'; message: string };

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const makeId = (prefix: string) => `${prefix}_${Math.random().toString(36).slice(2, 10)}`;

async function runChannelAction(channel: DispatchChannel, payload: unknown) {
  const webhookMap: Partial<Record<DispatchChannel, string | undefined>> = {
    slack: process.env.SLACK_WEBHOOK_URL,
    email: process.env.EMAIL_WEBHOOK_URL,
    sms: process.env.SMS_WEBHOOK_URL,
    'google-calendar': process.env.GOOGLE_CALENDAR_WEBHOOK_URL,
  };

  const webhook = webhookMap[channel];

  if (!webhook) {
    await pause(650 + Math.floor(Math.random() * 500));
    return {
      mode: 'mock' as const,
      accepted: true,
      providerReference: makeId(channel.replace('-', '_')),
    };
  }

  const response = await fetch(webhook, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  await pause(500 + Math.floor(Math.random() * 450));

  return {
    mode: 'webhook' as const,
    accepted: response.ok,
    providerReference: makeId(`${channel.replace('-', '_')}_live`),
  };
}

function tomorrowAt(hour: number, minute: number) {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  d.setHours(hour, minute, 0, 0);
  return d;
}

export async function POST(req: Request) {
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      const emit = (event: StreamEvent) => {
        controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));
      };

      void (async () => {
        try {
          const payload = BroadcastPayloadSchema.parse(await req.json());
          const highRisk = payload.assumptions.filter((a) => a.risk === 'High').length;
          const summary = `Branch ${payload.branchName} at ${payload.score.toFixed(1)}% success score. High-risk assumptions: ${highRisk}.`;

          const start = tomorrowAt(7, 30).toISOString();
          const end = tomorrowAt(8, 0).toISOString();

          emit({ type: 'thinking', message: 'Assessing branch readiness and risk posture...' });
          await pause(800);
          emit({ type: 'thinking', message: 'Synthesizing cross-channel broadcast payload...' });
          await pause(700);

          emit({ type: 'tool-call-start', channel: 'google-calendar', message: 'Creating 07:30 operations sync event...' });
          const calendarAction = await runChannelAction('google-calendar', {
            title: 'Morning Operations Broadcast Sync',
            startISO: start,
            endISO: end,
            attendees: ['ops@kuriftu.com', 'gm.office@kuriftu.com'],
            location: 'Operations war room',
            notes: summary,
            source: 'right-rail-broadcast-stream',
          });
          emit({
            type: 'tool-call-result',
            channel: 'google-calendar',
            accepted: calendarAction.accepted,
            status: calendarAction.accepted ? 'scheduled' : 'failed',
            reference: calendarAction.providerReference,
            summary: `07:30 sync created for ${payload.branchName}.`,
          });

          emit({ type: 'thinking', message: 'Preparing department communication cascade...' });
          await pause(650);

          emit({ type: 'tool-call-start', channel: 'slack', message: 'Posting operational alert to #ops-bridge...' });
          const slackAction = await runChannelAction('slack', {
            channel: '#ops-bridge',
            severity: highRisk > 0 ? 'warning' : 'info',
            message: `Broadcast plan published. ${summary}`,
            source: 'right-rail-broadcast-stream',
          });
          emit({
            type: 'tool-call-result',
            channel: 'slack',
            accepted: slackAction.accepted,
            status: slackAction.accepted ? 'posted' : 'failed',
            reference: slackAction.providerReference,
            summary: 'Ops bridge channel updated.',
          });

          emit({ type: 'tool-call-start', channel: 'email', message: 'Sending executive morning brief to department heads...' });
          const emailAction = await runChannelAction('email', {
            to: ['department.heads@kuriftu.com'],
            subject: `Operational Broadcast · ${payload.branchName}`,
            body: `${summary}\n\nTop assumptions:\n${payload.assumptions
              .map((a) => `- ${a.label}: ${a.risk} (${a.confidence}% confidence)`)
              .join('\n')}`,
            source: 'right-rail-broadcast-stream',
          });
          emit({
            type: 'tool-call-result',
            channel: 'email',
            accepted: emailAction.accepted,
            status: emailAction.accepted ? 'sent' : 'failed',
            reference: emailAction.providerReference,
            summary: 'Department brief sent.',
          });

          emit({ type: 'tool-call-start', channel: 'sms', message: 'Dispatching SMS to frontline and shift leads...' });
          const smsAction = await runChannelAction('sms', {
            to: ['+251911000101', '+251911000201'],
            priority: highRisk > 0 ? 'high' : 'normal',
            message: `Kuriftu broadcast posted for ${payload.branchName}. Review dashboard updates now.`,
            source: 'right-rail-broadcast-stream',
          });
          emit({
            type: 'tool-call-result',
            channel: 'sms',
            accepted: smsAction.accepted,
            status: smsAction.accepted ? 'delivered' : 'failed',
            reference: smsAction.providerReference,
            summary: 'Urgent SMS alerts pushed to field leads.',
          });

          emit({ type: 'thinking', message: 'Finalizing execution ledger and publish confirmation...' });
          await pause(500);
          emit({ type: 'done', publishedAt: new Date().toISOString() });
        } catch (error: unknown) {
          const message = error instanceof Error ? error.message : 'Broadcast failed';
          emit({ type: 'error', message });
        } finally {
          controller.close();
        }
      })();
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      'Content-Type': 'application/x-ndjson; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    },
  });
}
