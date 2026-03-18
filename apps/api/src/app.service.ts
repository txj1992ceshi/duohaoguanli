import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getStatus() {
    return {
      name: 'SignalDesk API',
      status: 'ok',
      docs: {
        auth: ['POST /login', 'GET /me'],
        accounts: ['GET /accounts', 'POST /accounts/connect'],
        conversations: [
          'GET /conversations',
          'GET /conversations/:id',
          'PATCH /conversations/:id',
        ],
        messages: ['POST /messages/send'],
        tags: ['GET /tags'],
      },
    };
  }
}
