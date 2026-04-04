import { google } from '@ai-sdk/google';
import { streamText } from 'ai';

// Allow responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages, resortContext } = await req.json();

    const systemPrompt = `You are the Kuriftu AI Operations Assistant.
    You assist GM Dawit in managing high-density luxury resorts in Ethiopia (Bishoftu, Entoto, Lakeside).
    
    Current Resort State:
    ${JSON.stringify(resortContext, null, 2)}
    
    GUIDELINES:
    1. Be tactical and data-driven.
    2. Identify operational gaps (e.g., high density at Entoto Zipline but low staff).
    3. Suggest revenue optimization (e.g., matching pending check-ins to ready suites).
    4. Keep it concise.
    5. Be proactive. If you see an operational risk, alert the GM immediately.`;

    const result = await streamText({
      model: google('gemini-1.5-pro'),
      system: systemPrompt,
      messages,
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error('AI_ERROR:', error);
    return new Response('Operational Intelligence Node Unavailable', { status: 500 });
  }
}
