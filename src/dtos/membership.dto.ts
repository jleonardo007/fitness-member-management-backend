import { z } from 'zod';
import { MembershipDuration } from '@appTypes';

export const AssignMembershipSchema = z.object({
  memberId: z.uuid(),
  planId: z.uuid(),
  assignedById: z.uuid(),
  startDate: z.coerce.date(),
  duration: z.enum(MembershipDuration),
});

export const CancelMembershipSchema = z.object({
  memberId: z.uuid(),
  cancelBy: z.uuid(),
  membershipId: z.uuid(),
  cancelReason: z.string().min(10),
});

export type AssignMembershipDTO = z.infer<typeof AssignMembershipSchema>;
export type CancelMembershipDTO = z.infer<typeof CancelMembershipSchema>;
