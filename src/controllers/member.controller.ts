import { Request, Response } from 'express';
import { memberService } from '@services';
import { env } from '@config/environment';

export async function getMembers(req: Request, res: Response) {
  const page = Number(req.query.page) || 1;
  const pageSize = Number(req.query.pageSize) || env.DEFAULT_PAGE_SIZE;

  const result = await memberService.getMembers(page, pageSize);

  res.status(200).json({
    data: result.members,
    meta: {
      total: result.total,
      page: result.page,
      pageSize: result.pageSize,
      totalPages: Math.ceil(result.total / result.pageSize),
    },
  });
}

export async function getMemberById(req: Request, res: Response) {
  const rawId = req.params.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;
  const member = await memberService.getMemberById(id);
  res.status(200).json({ data: member });
}

export async function searchMembers(req: Request, res: Response) {
  const { query } = req.query;
  const members = await memberService.searchMembers(query as string);
  res.status(200).json({ data: members });
}
