import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common';
import { MockStoreService } from '../../data/mock-store.service';

interface ConversationQuery {
  keyword?: string;
  account_id?: string;
  status?: string;
  assigned?: string;
  page?: string;
  page_size?: string;
}

interface UpdateConversationBody {
  status?: 'unread' | 'read' | 'pending';
  owner_user_id?: string | null;
  note?: string;
  follow_up_status?: 'needs_reply' | 'waiting_contact' | 'qualified';
}

@Controller('conversations')
export class ConversationsController {
  constructor(private readonly store: MockStoreService) {}

  @Get()
  getConversations(@Query() query: ConversationQuery) {
    return this.store.getConversations({
      keyword: query.keyword,
      account_id: query.account_id,
      status: query.status,
      assigned: query.assigned,
      page: query.page ? Number(query.page) : 1,
      page_size: query.page_size ? Number(query.page_size) : 20,
    });
  }

  @Get(':id')
  getConversationDetail(@Param('id') id: string) {
    return this.store.getConversationDetail(id);
  }

  @Patch(':id')
  updateConversation(
    @Param('id') id: string,
    @Body() body: UpdateConversationBody,
  ) {
    return this.store.updateConversation(id, body);
  }
}
