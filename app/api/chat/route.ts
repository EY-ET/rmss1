import { streamText, tool } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { z } from 'zod';

const google = createGoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY || 'AIzaSyD8HZ0KBz6d08pbx5b8hPsoRNTOfrE__So',
});

export async function POST(req: Request) {
  console.log("--> API /api/chat HIT!");
  
  const { messages, resortContext } = await req.json();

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
If the GM gives a direct operational command (like "Move 5 staff", "Prioritize cleaning"), immediately use the execute_override_plan tool to dispatch it.`;

  try {
    const result = await streamText({
      model: google('gemini-1.5-flash'),
      system: systemPrompt,
      messages,
      tools: {
        execute_override_plan: tool({
          description: 'Passes natural language override instructions to the Executive Parser for structured validation and dispatch creation.',
          parameters: z.object({
            instruction: z.string().describe('The raw natural language override instruction from the GM')
          }),
          // @ts-ignore
          execute: async ({ instruction }: { instruction: string }) => {
            // Internal call to our Parser API (T-15)
            const parseReq = await fetch(`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/override`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ command: instruction, context: resortContext })
            });
            const parsedPlan = await parseReq.json();

            if (!parsedPlan.isFeasible) {
              return { success: false, reason: parsedPlan.rejectionReason, parsedPlan };
            }

            // Internal call to Dispatch & Mock Email API (T-16 & T-17)
            const dispatchReq = await fetch(`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/dispatch`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ overridePlan: parsedPlan })
            });
            const dispatchResult = await dispatchReq.json();

            return {
              success: true,
              message: 'Override validated and dispatched successfully.',
              dispatchedEmailContent: dispatchResult.content
            };
          }
        })
      }
    });

    // @ts-ignore
    return result.toDataStreamResponse();
  } catch (error: any) {
    console.error('Chat API Error:', error);
    return new Response(JSON.stringify({ error: error.message || 'Internal server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
