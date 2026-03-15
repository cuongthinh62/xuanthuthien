import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
// import { User, Bookmark } from '@prisma/client';

@Injectable({})
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}
  signup() {
    return { msg: 'tui ben service signup' };
  }

  signin() {
    return { msg: 'tui ben service signin' };
  }
}
