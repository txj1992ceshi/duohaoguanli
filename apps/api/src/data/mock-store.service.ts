import { Injectable, NotFoundException } from '@nestjs/common';

type AccountAuthStatus = 'connected' | 'reconnect_required' | 'sync_warning';
type ConversationStatus = 'unread' | 'read' | 'pending';
type SendStatus = 'sending' | 'sent' | 'failed';
type FollowUpStatus = 'needs_reply' | 'waiting_contact' | 'qualified';

interface UserRecord {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: 'admin' | 'agent';
  createdAt: string;
}

interface AccountRecord {
  id: string;
  platform: 'linkedin';
  accountName: string;
  accountAvatar: string;
  authToken: string;
  authStatus: AccountAuthStatus;
  ownerUserId: string;
  ownerUserName: string;
  lastSyncedAt: string;
  createdAt: string;
}

interface ConversationRecord {
  id: string;
  accountId: string;
  platformContactId: string;
  contactName: string;
  contactAvatar: string;
  status: ConversationStatus;
  ownerUserId: string | null;
  ownerUserName: string | null;
  lastMessageAt: string;
  lastMessagePreview: string;
  note: string;
  followUpStatus: FollowUpStatus;
  createdAt: string;
}

interface MessageRecord {
  id: string;
  conversationId: string;
  platformMessageId: string;
  senderType: 'contact' | 'agent' | 'system';
  content: string;
  messageType: 'text' | 'attachment' | 'system';
  sendStatus: SendStatus;
  sentAt: string;
  errorMessage: string | null;
  createdAt: string;
}

interface TagRecord {
  id: string;
  name: string;
  createdAt: string;
}

@Injectable()
export class MockStoreService {
  private readonly users: UserRecord[] = [
    {
      id: 'usr_admin_1',
      name: 'Maya Lin',
      email: 'maya@signaldesk.io',
      passwordHash: 'demo-hash',
      role: 'admin',
      createdAt: '2026-01-10T09:00:00.000Z',
    },
    {
      id: 'usr_agent_1',
      name: 'Noah Chen',
      email: 'noah@signaldesk.io',
      passwordHash: 'demo-hash',
      role: 'agent',
      createdAt: '2026-01-16T09:00:00.000Z',
    },
  ];

  private readonly accounts: AccountRecord[] = [
    {
      id: 'acc_linkedin_ceo',
      platform: 'linkedin',
      accountName: 'Ethan | Founder',
      accountAvatar: 'EF',
      authToken: 'token-founder',
      authStatus: 'connected',
      ownerUserId: 'usr_admin_1',
      ownerUserName: 'Maya Lin',
      lastSyncedAt: '2026-03-18T15:45:00.000Z',
      createdAt: '2026-02-12T08:00:00.000Z',
    },
    {
      id: 'acc_linkedin_sales',
      platform: 'linkedin',
      accountName: 'Growth Team',
      accountAvatar: 'GT',
      authToken: 'token-growth',
      authStatus: 'connected',
      ownerUserId: 'usr_agent_1',
      ownerUserName: 'Noah Chen',
      lastSyncedAt: '2026-03-18T15:41:00.000Z',
      createdAt: '2026-02-15T08:00:00.000Z',
    },
    {
      id: 'acc_linkedin_recruiting',
      platform: 'linkedin',
      accountName: 'Talent Desk',
      accountAvatar: 'TD',
      authToken: 'token-talent',
      authStatus: 'reconnect_required',
      ownerUserId: 'usr_agent_1',
      ownerUserName: 'Noah Chen',
      lastSyncedAt: '2026-03-18T12:05:00.000Z',
      createdAt: '2026-02-22T08:00:00.000Z',
    },
  ];

  private readonly conversations: ConversationRecord[] = [
    {
      id: 'conv_001',
      accountId: 'acc_linkedin_ceo',
      platformContactId: 'linkedin_ana_rivera',
      contactName: 'Ana Rivera',
      contactAvatar: 'AR',
      status: 'unread',
      ownerUserId: 'usr_agent_1',
      ownerUserName: 'Noah Chen',
      lastMessageAt: '2026-03-18T15:44:00.000Z',
      lastMessagePreview: 'Could we lock a 15-minute intro for next Tuesday?',
      note: 'Met through founder outreach. Asked about onboarding speed for a 6-seat team.',
      followUpStatus: 'needs_reply',
      createdAt: '2026-03-11T08:00:00.000Z',
    },
    {
      id: 'conv_002',
      accountId: 'acc_linkedin_sales',
      platformContactId: 'linkedin_jordan_kim',
      contactName: 'Jordan Kim',
      contactAvatar: 'JK',
      status: 'pending',
      ownerUserId: 'usr_agent_1',
      ownerUserName: 'Noah Chen',
      lastMessageAt: '2026-03-18T14:18:00.000Z',
      lastMessagePreview:
        'Shared deck. Waiting to hear if procurement can join.',
      note: 'Potential partner. Procurement review expected this week.',
      followUpStatus: 'waiting_contact',
      createdAt: '2026-03-09T11:20:00.000Z',
    },
    {
      id: 'conv_003',
      accountId: 'acc_linkedin_recruiting',
      platformContactId: 'linkedin_mila_tan',
      contactName: 'Mila Tan',
      contactAvatar: 'MT',
      status: 'read',
      ownerUserId: null,
      ownerUserName: null,
      lastMessageAt: '2026-03-18T13:02:00.000Z',
      lastMessagePreview: 'Thanks, I will review the role description tonight.',
      note: 'Candidate asked about timezone flexibility.',
      followUpStatus: 'qualified',
      createdAt: '2026-03-07T07:30:00.000Z',
    },
  ];

  private readonly messages: MessageRecord[] = [
    {
      id: 'msg_001',
      conversationId: 'conv_001',
      platformMessageId: 'ln_001',
      senderType: 'contact',
      content:
        'Hi Ethan, saw your post on consolidating LinkedIn outreach into one queue.',
      messageType: 'text',
      sendStatus: 'sent',
      sentAt: '2026-03-18T15:18:00.000Z',
      errorMessage: null,
      createdAt: '2026-03-18T15:18:00.000Z',
    },
    {
      id: 'msg_002',
      conversationId: 'conv_001',
      platformMessageId: 'ln_002',
      senderType: 'agent',
      content:
        'Happy to share the current workflow. We focus on shared inbox, assignment, and manual replies first.',
      messageType: 'text',
      sendStatus: 'sent',
      sentAt: '2026-03-18T15:22:00.000Z',
      errorMessage: null,
      createdAt: '2026-03-18T15:22:00.000Z',
    },
    {
      id: 'msg_003',
      conversationId: 'conv_001',
      platformMessageId: 'ln_003',
      senderType: 'contact',
      content: 'Could we lock a 15-minute intro for next Tuesday?',
      messageType: 'text',
      sendStatus: 'sent',
      sentAt: '2026-03-18T15:44:00.000Z',
      errorMessage: null,
      createdAt: '2026-03-18T15:44:00.000Z',
    },
    {
      id: 'msg_004',
      conversationId: 'conv_002',
      platformMessageId: 'ln_004',
      senderType: 'contact',
      content: 'Shared deck. Waiting to hear if procurement can join.',
      messageType: 'text',
      sendStatus: 'sent',
      sentAt: '2026-03-18T14:18:00.000Z',
      errorMessage: null,
      createdAt: '2026-03-18T14:18:00.000Z',
    },
    {
      id: 'msg_005',
      conversationId: 'conv_003',
      platformMessageId: 'ln_005',
      senderType: 'contact',
      content: 'Thanks, I will review the role description tonight.',
      messageType: 'text',
      sendStatus: 'sent',
      sentAt: '2026-03-18T13:02:00.000Z',
      errorMessage: null,
      createdAt: '2026-03-18T13:02:00.000Z',
    },
  ];

  private readonly tags: TagRecord[] = [
    { id: 'tag_hot', name: 'Hot Lead', createdAt: '2026-02-01T09:00:00.000Z' },
    { id: 'tag_demo', name: 'Demo', createdAt: '2026-02-01T09:30:00.000Z' },
    {
      id: 'tag_partner',
      name: 'Partner',
      createdAt: '2026-02-01T10:00:00.000Z',
    },
    { id: 'tag_hr', name: 'Hiring', createdAt: '2026-02-01T10:30:00.000Z' },
  ];

  private readonly conversationTags: Array<{
    id: string;
    conversationId: string;
    tagId: string;
    createdAt: string;
  }> = [
    {
      id: 'ct_001',
      conversationId: 'conv_001',
      tagId: 'tag_hot',
      createdAt: '2026-03-11T08:00:00.000Z',
    },
    {
      id: 'ct_002',
      conversationId: 'conv_001',
      tagId: 'tag_demo',
      createdAt: '2026-03-11T08:00:00.000Z',
    },
    {
      id: 'ct_003',
      conversationId: 'conv_002',
      tagId: 'tag_partner',
      createdAt: '2026-03-11T08:00:00.000Z',
    },
    {
      id: 'ct_004',
      conversationId: 'conv_003',
      tagId: 'tag_hr',
      createdAt: '2026-03-11T08:00:00.000Z',
    },
  ];

  private syncFailures: Array<{ at: string; reason: string }> = [];

  getStatusSnapshot() {
    return {
      users: this.users.length,
      accounts: this.accounts.length,
      conversations: this.conversations.length,
      syncFailures: this.syncFailures,
    };
  }

  login(email: string) {
    const user =
      this.users.find((item) => item.email === email) ?? this.users[0];

    return {
      success: true,
      token: `demo-token-${user.id}`,
      user: this.serializeUser(user),
    };
  }

  getCurrentUser() {
    return this.serializeUser(this.users[0]);
  }

  getAccounts() {
    return this.accounts.map((account) => ({
      id: account.id,
      platform: account.platform,
      account_name: account.accountName,
      account_avatar: account.accountAvatar,
      auth_status: account.authStatus,
      owner_user_id: account.ownerUserId,
      owner_user_name: account.ownerUserName,
      last_synced_at: account.lastSyncedAt,
    }));
  }

  connectAccount(accountName: string) {
    const account = {
      id: `acc_${Date.now()}`,
      platform: 'linkedin' as const,
      accountName,
      accountAvatar: accountName.slice(0, 2).toUpperCase(),
      authToken: `token-${Date.now()}`,
      authStatus: 'connected' as const,
      ownerUserId: this.users[0].id,
      ownerUserName: this.users[0].name,
      lastSyncedAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };

    this.accounts.unshift(account);

    return {
      success: true,
      account: {
        id: account.id,
        platform: account.platform,
        account_name: account.accountName,
        auth_status: account.authStatus,
      },
    };
  }

  getConversations(query: {
    keyword?: string;
    account_id?: string;
    status?: string;
    assigned?: string;
    page?: number;
    page_size?: number;
  }) {
    const keyword = query.keyword?.trim().toLowerCase();
    const page = Number.isFinite(query.page) && query.page ? query.page : 1;
    const pageSize =
      Number.isFinite(query.page_size) && query.page_size
        ? query.page_size
        : 20;

    const filtered = this.conversations
      .filter((conversation) => {
        if (query.account_id && conversation.accountId !== query.account_id) {
          return false;
        }

        if (
          query.status &&
          query.status !== 'all' &&
          conversation.status !== query.status
        ) {
          return false;
        }

        if (query.assigned === 'yes' && !conversation.ownerUserId) {
          return false;
        }

        if (query.assigned === 'no' && conversation.ownerUserId) {
          return false;
        }

        if (!keyword) {
          return true;
        }

        return [conversation.contactName, conversation.lastMessagePreview]
          .join(' ')
          .toLowerCase()
          .includes(keyword);
      })
      .sort((left, right) => {
        return (
          new Date(right.lastMessageAt).getTime() -
          new Date(left.lastMessageAt).getTime()
        );
      });

    const start = (page - 1) * pageSize;
    const paginated = filtered.slice(start, start + pageSize);

    return {
      page,
      page_size: pageSize,
      total: filtered.length,
      items: paginated.map((conversation) => {
        const account = this.getAccountOrThrow(conversation.accountId);

        return {
          id: conversation.id,
          contact_name: conversation.contactName,
          contact_avatar: conversation.contactAvatar,
          account_id: conversation.accountId,
          account_name: account.accountName,
          platform: account.platform,
          last_message_preview: conversation.lastMessagePreview,
          last_message_at: conversation.lastMessageAt,
          status: conversation.status,
          assigned: Boolean(conversation.ownerUserId),
        };
      }),
    };
  }

  getConversationDetail(id: string) {
    const conversation = this.getConversationOrThrow(id);
    const account = this.getAccountOrThrow(conversation.accountId);

    return {
      conversation: {
        id: conversation.id,
        account_id: conversation.accountId,
        account_name: account.accountName,
        platform: account.platform,
        contact_name: conversation.contactName,
        contact_avatar: conversation.contactAvatar,
        status: conversation.status,
        owner_user_id: conversation.ownerUserId,
        owner_user_name: conversation.ownerUserName,
      },
      messages: this.messages
        .filter((message) => message.conversationId === id)
        .sort((left, right) => {
          return (
            new Date(left.sentAt).getTime() - new Date(right.sentAt).getTime()
          );
        })
        .map((message) => ({
          id: message.id,
          sender_type: message.senderType,
          content: message.content,
          message_type: message.messageType,
          send_status: message.sendStatus,
          sent_at: message.sentAt,
          error_message: message.errorMessage,
        })),
      tags: this.getTagsForConversation(id).map((tag) => ({
        id: tag.id,
        name: tag.name,
      })),
      contact_meta: {
        platform_contact_id: conversation.platformContactId,
        note: conversation.note,
        follow_up_status: conversation.followUpStatus,
        owner_user_name: conversation.ownerUserName,
      },
    };
  }

  updateConversation(
    id: string,
    payload: {
      status?: ConversationStatus;
      owner_user_id?: string | null;
      note?: string;
      follow_up_status?: FollowUpStatus;
    },
  ) {
    const conversation = this.getConversationOrThrow(id);
    const snapshot = { ...conversation };

    try {
      if (payload.status) {
        conversation.status = payload.status;
      }

      if (payload.note !== undefined) {
        conversation.note = payload.note;
      }

      if (payload.follow_up_status) {
        conversation.followUpStatus = payload.follow_up_status;
      }

      if (payload.owner_user_id !== undefined) {
        conversation.ownerUserId = payload.owner_user_id;
        const owner = payload.owner_user_id
          ? (this.users.find((user) => user.id === payload.owner_user_id) ??
            null)
          : null;
        conversation.ownerUserName = owner?.name ?? null;
      }

      return {
        success: true,
        rollback_required: false,
        conversation: this.getConversationDetail(id),
      };
    } catch (error) {
      Object.assign(conversation, snapshot);

      return {
        success: false,
        rollback_required: true,
        error_message:
          error instanceof Error
            ? error.message
            : 'Failed to update conversation.',
      };
    }
  }

  sendMessage(payload: {
    conversation_id: string;
    account_id: string;
    content: string;
    message_type?: 'text' | 'attachment';
    attachments?: string[];
  }) {
    const conversation = this.getConversationOrThrow(payload.conversation_id);
    const account = this.getAccountOrThrow(payload.account_id);
    const now = new Date().toISOString();
    const messageId = `msg_${Date.now()}`;

    if (account.authStatus === 'reconnect_required') {
      const failedMessage: MessageRecord = {
        id: messageId,
        conversationId: conversation.id,
        platformMessageId: `ln_${Date.now()}`,
        senderType: 'agent',
        content: payload.content,
        messageType: payload.message_type ?? 'text',
        sendStatus: 'failed',
        sentAt: now,
        errorMessage:
          'LinkedIn session expired. Reconnect account before retrying.',
        createdAt: now,
      };

      this.messages.push(failedMessage);

      return {
        success: false,
        message_id: failedMessage.id,
        send_status: failedMessage.sendStatus,
        sent_at: failedMessage.sentAt,
        error_message: failedMessage.errorMessage,
      };
    }

    const sentMessage: MessageRecord = {
      id: messageId,
      conversationId: conversation.id,
      platformMessageId: `ln_${Date.now()}`,
      senderType: 'agent',
      content: payload.content,
      messageType: payload.message_type ?? 'text',
      sendStatus: 'sent',
      sentAt: now,
      errorMessage: null,
      createdAt: now,
    };

    this.messages.push(sentMessage);
    conversation.lastMessageAt = now;
    conversation.lastMessagePreview = payload.content;
    conversation.status = 'read';

    return {
      success: true,
      message_id: sentMessage.id,
      send_status: sentMessage.sendStatus,
      sent_at: sentMessage.sentAt,
      error_message: sentMessage.errorMessage,
    };
  }

  getTags() {
    return this.tags.map((tag) => ({
      id: tag.id,
      name: tag.name,
      created_at: tag.createdAt,
    }));
  }

  recordSyncFailure(reason: string) {
    this.syncFailures.unshift({ at: new Date().toISOString(), reason });

    return {
      success: false,
      message: 'Sync failure recorded.',
      reason,
    };
  }

  getSyncSummary() {
    return {
      scheduled: '*/2 minutes',
      last_failures: this.syncFailures,
      accounts: this.accounts.map((account) => ({
        account_id: account.id,
        auth_status: account.authStatus,
        last_synced_at: account.lastSyncedAt,
      })),
    };
  }

  private serializeUser(user: UserRecord) {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      created_at: user.createdAt,
    };
  }

  private getTagsForConversation(conversationId: string) {
    const tagIds = this.conversationTags
      .filter((relation) => relation.conversationId === conversationId)
      .map((relation) => relation.tagId);

    return this.tags.filter((tag) => tagIds.includes(tag.id));
  }

  private getConversationOrThrow(id: string) {
    const conversation = this.conversations.find((item) => item.id === id);

    if (!conversation) {
      throw new NotFoundException(`Conversation ${id} not found.`);
    }

    return conversation;
  }

  private getAccountOrThrow(id: string) {
    const account = this.accounts.find((item) => item.id === id);

    if (!account) {
      throw new NotFoundException(`Account ${id} not found.`);
    }

    return account;
  }
}
