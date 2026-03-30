import { MembershipDuration } from '@appTypes';

export const MembershipDurationMonths: Record<MembershipDuration, number> = {
  [MembershipDuration.MONTHLY]: 1,
  [MembershipDuration.QUARTERLY]: 3,
  [MembershipDuration.SEMI_ANNUAL]: 6,
  [MembershipDuration.ANNUAL]: 12,
};
