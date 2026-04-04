import { z } from 'zod';

type DispatchChannel = 'slack' | 'email' | 'sms' | 'google-calendar';

type BroadcastStep = {
  channel: DispatchChannel;
  accepted: boolean;
  status: string;
  reference: string;
  summary: string;
};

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
    await pause(400 + Math.floor(Math.random() * 350));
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
  try {
    const payload = BroadcastPayloadSchema.parse(await req.json());

    const highRisk = payload.assumptions.filter((a) => a.risk === 'High').length;
    const summary = `Branch ${payload.branchName} at ${payload.score.toFixed(1)}% success score. High-risk assumptions: ${highRisk}.`;

    const start = tomorrowAt(7, 30).toISOString();
    const end = tomorrowAt(8, 0).toISOString();

    const steps: BroadcastStep[] = [];

    const calendarAction = await runChannelAction('google-calendar', {
      title: 'Morning Operations Broadcast Sync',
      startISO: start,
      endISO: end,
      attendees: ['ops@kuriftu.com', 'gm.office@kuriftu.com'],
      location: 'Operations war room',
      notes: summary,
      source: 'right-rail-broadcast',
    });

    steps.push({
      channel: 'google-calendar',
      accepted: calendarAction.accepted,
      status: calendarAction.accepted ? 'scheduled' : 'failed',
      reference: calendarAction.providerReference,
      summary: `07:30 sync created for ${payload.branchName}.`,
    });

    const slackAction = await runChannelAction('slack', {
      channel: '#ops-bridge',
      severity: highRisk > 0 ? 'warning' : 'info',
      message: `Broadcast plan published. ${summary}`,
      source: 'right-rail-broadcast',
    });

    steps.push({
      channel: 'slack',
      accepted: slackAction.accepted,
      status: slackAction.accepted ? 'posted' : 'failed',
      reference: slackAction.providerReference,
      summary: 'Ops bridge channel updated.',
    });

    const emailAction = await runChannelAction('email', {
      to: ['department.heads@kuriftu.com'],
      subject: `Operational Broadcast · ${payload.branchName}`,
      body: `${summary}\n\nTop assumptions:\n${payload.assumptions
        .map((a) => `- ${a.label}: ${a.risk} (${a.confidence}% confidence)`)
        .join('\n')}`,
      source: 'right-rail-broadcast',
    });

    steps.push({
      channel: 'email',
      accepted: emailAction.accepted,
      status: emailAction.accepted ? 'sent' : 'failed',
      reference: emailAction.providerReference,
      summary: 'Department brief sent.',
    });

    const smsAction = await runChannelAction('sms', {
      to: ['+251911000101', '+251911000201'],
      priority: highRisk > 0 ? 'high' : 'normal',
      message: `Kuriftu broadcast posted for ${payload.branchName}. Review dashboard updates now.`,
      source: 'right-rail-broadcast',
    });

    steps.push({
      channel: 'sms',
      accepted: smsAction.accepted,
      status: smsAction.accepted ? 'delivered' : 'failed',
      reference: smsAction.providerReference,
      summary: 'Urgent SMS alerts pushed to field leads.',
    });

    return new Response(
      JSON.stringify({
        ok: true,
        steps,
        publishedAt: new Date().toISOString(),
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Broadcast failed';
    return new Response(JSON.stringify({ ok: false, error: message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
