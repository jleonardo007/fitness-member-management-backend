import { z } from 'zod';
import { env } from '@config/environment';

export const PlaceCheckInSchema = z.object({
  memberId: z.uuid(),
  membershipId: z.uuid(),
  lastCheckin: z.coerce.date(),
});

export const GetCheckInsSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(env.MAX_PAGE_SIZE).default(env.DEFAULT_PAGE_SIZE),
});

export type PlaceCheckInDTO = z.infer<typeof PlaceCheckInSchema>;
export type GetCheckInsDTO = z.infer<typeof GetCheckInsSchema>;
