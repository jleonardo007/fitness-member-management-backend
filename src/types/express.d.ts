import { UserRoles } from '../types';

declare global {
  namespace Express {
    interface Locals {
      validatedDto: Record<string, unknown>;
      userId?: string;
      role?: UserRoles;
    }
  }
}
