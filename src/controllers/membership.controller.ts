import { Request, Response } from 'express';
import { membershipService } from '@services';
import { AssignMembershipDTO, CancelMembershipDTO } from '@dtos';

export async function assignMembership(_req: Request, res: Response) {
  const dto = res.locals.validatedDto as AssignMembershipDTO;
  const membership = await membershipService.assignMembership(dto);

  res.status(201).json({
    message: 'Membership assigned successfully',
    data: membership,
  });
}

export async function cancelMembership(_req: Request, res: Response) {
  const dto = res.locals.validatedDto as CancelMembershipDTO;
  const membership = await membershipService.cancelMembership(dto);

  res.status(200).json({
    message: 'Membership cancelled successfully',
    data: membership,
  });
}
