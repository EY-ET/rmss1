import { z } from 'zod';

export const OverrideActionSchema = z.object({
  actionType: z.enum(['transfer_staff', 'defer_task', 'escalate_issue', 'approve_budget']),
  department: z.string().describe('The primary department affected (e.g. Housekeeping, F&B, Security)'),
  targetDepartment: z.string().optional().describe('For staff transfers, where they are going'),
  headcount: z.number().optional().describe('Number of staff to move or assign'),
  urgency: z.enum(['low', 'medium', 'high', 'critical']),
  notes: z.string().describe('Specific instructions or context for the action')
});

export const OverridePayloadSchema = z.object({
  intentSummary: z.string().describe('A 1-sentence summary of the GM\'s override intent'),
  isFeasible: z.boolean().describe('Whether this request is logical and physically possible based strictly on the current context'),
  rejectionReason: z.string().optional().describe('If isFeasible is false, explain why concisely'),
  actions: z.array(OverrideActionSchema).describe('The discrete operational steps to execute this override')
});
