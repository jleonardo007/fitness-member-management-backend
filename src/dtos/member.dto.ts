import { z } from 'zod';
import { env } from '@config/environment';

export const GetMembersSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(env.MAX_PAGE_SIZE).default(env.DEFAULT_PAGE_SIZE),
});

export const GetMemberByIdSchema = z.object({
  id: z.uuid(),
});

export const SearchMembersSchema = z.object({
  query: z.string().min(2).max(100),
});

export type GetMembersDto = z.infer<typeof GetMembersSchema>;
export type GetMemberByIdDto = z.infer<typeof GetMemberByIdSchema>;
export type SearchMembersDto = z.infer<typeof SearchMembersSchema>;
