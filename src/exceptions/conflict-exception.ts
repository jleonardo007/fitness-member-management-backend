import { BaseException } from './base-exception';

export class ConflictException extends BaseException {
  constructor(message: string = 'Resource is in a conflicting state', code: string = 'CONFLICT') {
    super(message, 409, code);
  }
}
