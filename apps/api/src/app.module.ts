import { Module } from '@nestjs/common';
import { AccountsModule } from './modules/accounts/accounts.module';
import { AuthModule } from './modules/auth/auth.module';
import { ConversationsModule } from './modules/conversations/conversations.module';
import { MessagesModule } from './modules/messages/messages.module';
import { SyncModule } from './modules/sync/sync.module';
import { TagsModule } from './modules/tags/tags.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MockStoreService } from './data/mock-store.service';

@Module({
  imports: [
    AuthModule,
    AccountsModule,
    ConversationsModule,
    MessagesModule,
    TagsModule,
    SyncModule,
  ],
  controllers: [AppController],
  providers: [AppService, MockStoreService],
})
export class AppModule {}
