import { Request, Response } from 'express';
import { checkInService } from '@services';
import { PlaceCheckInDTO } from '@dtos';
import { env } from '@config/environment';

export async function placeCheckIn(_req: Request, res: Response) {
  const dto = res.locals.validatedDto as PlaceCheckInDTO;
  const checkIn = await checkInService.placeCheckIn(dto);

  res.status(201).json({
    message: 'Check-in placed successfully',
    data: checkIn,
  });
}

export async function getCheckIns(req: Request, res: Response) {
  const page = Number(req.query.page) || 1;
  const pageSize = Number(req.query.pageSize) || env.DEFAULT_PAGE_SIZE;
  const result = await checkInService.getCheckIns(page, pageSize);

  res.status(200).json({
    data: result.checkIns,
    meta: {
      total: result.total,
      page: result.page,
      pageSize: result.pageSize,
      totalPages: Math.ceil(result.total / result.pageSize),
    },
  });
}
