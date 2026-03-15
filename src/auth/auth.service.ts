import { Injectable } from '@nestjs/common';

@Injectable({})
export class AuthService {
  signup() {
    return { msg: 'tui ben service signup' };
  }

  signin() {
    return { msg: 'tui ben service signin' };
  }
}
