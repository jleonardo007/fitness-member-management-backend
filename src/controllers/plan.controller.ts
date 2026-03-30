import { Request, Response } from 'express';
import { planService } from '@services';

export async function getPlans(_req: Request, res: Response) {
  const plans = await planService.getPlans();
  res.status(200).json({ data: plans });
}
