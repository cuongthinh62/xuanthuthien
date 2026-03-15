import { Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  // auth/sigup
  @Post('signup')
  sigup() {
    return this.authService.signup();
  }

  // auth/sigin
  @Post('signin')
  sigin() {
    return this.authService.signin();
  }
}
