import { streamText } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';

const google = createGoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(req: Request) {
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

Analyze any request based strictly on this current context. Keep it confident, intelligent, and proactive. Provide short, punchy responses.`;

  const result = await streamText({
    model: google('gemini-2.5-flash'),
    system: systemPrompt,
    messages,
  });

  return result.toTextStreamResponse();
}
