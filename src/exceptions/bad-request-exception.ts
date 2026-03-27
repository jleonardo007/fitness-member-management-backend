import { BaseException } from './base-exception';

export class BadRequestException extends BaseException {
  constructor(message: string = 'Invalid request', code: string = 'BAD_REQUEST') {
    super(message, 400, code);
  }
}
