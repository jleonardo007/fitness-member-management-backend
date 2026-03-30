import { Request, Response, NextFunction } from 'express';
import { UserRoles } from '@appTypes';
import { ForbiddenException } from '@exceptions';

export const authorize = (allowed: UserRoles) => {
  return (_req: Request, res: Response, next: NextFunction) => {
    const role = res.locals.role as UserRoles;

    if (!role) {
      return next(new ForbiddenException("Forbidden, user hasn't privileges"));
    }

    if (role !== allowed) {
      return next(new ForbiddenException("Forbidden, user hasn't enough privileges"));
    }

    return next();
  };
};
