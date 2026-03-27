import { BaseException } from './base-exception';

export class UnauthorizedException extends BaseException {
  constructor(message: string = 'Not authorized', code: string = 'UNAUTHORIZED') {
    super(message, 401, code);
  }
}
