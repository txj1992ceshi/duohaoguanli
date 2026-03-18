import { Body, Controller, Get, Post } from '@nestjs/common';
import { MockStoreService } from '../../data/mock-store.service';

interface LoginBody {
  email?: string;
  password?: string;
}

@Controller()
export class AuthController {
  constructor(private readonly store: MockStoreService) {}

  @Post('login')
  login(@Body() body: LoginBody) {
    return this.store.login(body.email ?? 'maya@signaldesk.io');
  }

  @Get('me')
  getCurrentUser() {
    return this.store.getCurrentUser();
  }
}
