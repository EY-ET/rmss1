import { generateObject } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { OverridePayloadSchema } from '@/lib/override-schema';

const google = createGoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY || 'AIzaSyD8HZ0KBz6d08pbx5b8hPsoRNTOfrE__So',
});

export async function POST(req: Request) {
  try {
    const { command, context } = await req.json();

    const systemPrompt = `You are the core logic parser for the Resort Executive Action override system.
The General Manager has submitted a natural-language command to override standard operations.
Your job is to strictly interpret this command based on the following snapshot context:

CURRENT RESORT CONTEXT:
${JSON.stringify(context, null, 2)}

INSTRUCTIONS:
1. Validate Feasibility: Are there enough staff in the "from" department? Is the targeted action physically logical?
2. Structure: Break down the request into discrete actions mapping to specific departments.
3. If the request is impossible or highly destructive, set 'isFeasible' to false and provide a rejection reason.
`;

    const { object } = await generateObject({
      model: google('gemini-1.5-flash'),
      schema: OverridePayloadSchema,
      system: systemPrompt,
      prompt: `GM COMAND: "${command}"`,
    });

    return new Response(JSON.stringify(object), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error: any) {
    console.error('Validation Parse Error:', error);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}
