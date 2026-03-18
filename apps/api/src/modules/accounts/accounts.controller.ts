import { Body, Controller, Get, Post } from '@nestjs/common';
import { MockStoreService } from '../../data/mock-store.service';

interface ConnectAccountBody {
  account_name?: string;
}

@Controller('accounts')
export class AccountsController {
  constructor(private readonly store: MockStoreService) {}

  @Get()
  getAccounts() {
    return this.store.getAccounts();
  }

  @Post('connect')
  connectAccount(@Body() body: ConnectAccountBody) {
    return this.store.connectAccount(
      body.account_name ?? 'New LinkedIn Account',
    );
  }
}
