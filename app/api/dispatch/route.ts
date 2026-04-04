import { generateText } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';

const google = createGoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY || 'AIzaSyD8HZ0KBz6d08pbx5b8hPsoRNTOfrE__So',
});

// A simple utility to format the standard date
const getTodayString = () => new Intl.DateTimeFormat('en-US', { dateStyle: 'full' }).format(new Date());

export async function POST(req: Request) {
  try {
    const { overridePlan } = await req.json();

    const systemPrompt = `You are the Executive Dispatch Generator for Kuriftu Resort Management System.
The GM has just approved a structured Operations Override Plan. 
Your task is to generate the "Executive Morning Brief" email payload that will be sent to department heads.

Use standard, crisp Markdown. 
Start with a professional greeting, iterate through the approved actions in a structured bulleted format, and express the required urgency.

OVERRIDE PLAN TO DISPATCH:
${JSON.stringify(overridePlan, null, 2)}
`;

    const { text } = await generateText({
      model: google('gemini-1.5-flash'),
      system: systemPrompt,
      prompt: `Date: ${getTodayString()}. Generate the markdown email brief immediately.`,
    });

    // MOCK EMAIL SEND (T-17)
    // We simulate a 1-second network delay to mimic the Resend API.
    await new Promise((resolve) => setTimeout(resolve, 1200));
    
    // Simulate API Response mapping
    const mockResendSuccess = {
      id: `re_mock_${Math.random().toString(36).substring(7)}`,
      status: 'sent',
      to: ['department.heads@kuriftu.com'],
      content: text
    };

    return new Response(JSON.stringify(mockResendSuccess), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error: any) {
    console.error('Dispatch Generation Error:', error);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}
