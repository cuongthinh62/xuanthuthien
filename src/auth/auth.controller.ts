import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthDto } from './dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // auth/sigup
  @Post('signup')
  sigup(@Body() dto: AuthDto) {
    console.log(dto);
    return this.authService.signup();
  }

  // auth/sigins
  @Post('signin')
  sigin() {
    return this.authService.signin();
  }
}
