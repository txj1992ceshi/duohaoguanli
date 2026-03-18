import { Body, Controller, Post } from '@nestjs/common';
import { MockStoreService } from '../../data/mock-store.service';

interface SendMessageBody {
  conversation_id: string;
  account_id: string;
  content: string;
  message_type?: 'text' | 'attachment';
  attachments?: string[];
}

@Controller('messages')
export class MessagesController {
  constructor(private readonly store: MockStoreService) {}

  @Post('send')
  sendMessage(@Body() body: SendMessageBody) {
    return this.store.sendMessage(body);
  }
}
