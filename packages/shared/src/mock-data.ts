import type {
  Account,
  Conversation,
  ConversationDetailResponse,
  ConversationFilters,
  ConversationListItem,
  ConversationRecord,
  QuickReply,
  StatusOption,
  Tag,
  TeamPermission,
  User,
} from "./types";

export const users: User[] = [
  {
    id: "usr_admin_1",
    name: "Maya Lin",
    email: "maya@signaldesk.io",
    role: "admin",
    createdAt: "2026-01-10T09:00:00.000Z",
  },
  {
    id: "usr_agent_1",
    name: "Noah Chen",
    email: "noah@signaldesk.io",
    role: "agent",
    createdAt: "2026-01-16T09:00:00.000Z",
  },
  {
    id: "usr_agent_2",
    name: "Avery Singh",
    email: "avery@signaldesk.io",
    role: "agent",
    createdAt: "2026-01-18T09:00:00.000Z",
  },
];

export const accounts: Account[] = [
  {
    id: "acc_linkedin_ceo",
    platform: "linkedin",
    accountName: "Ethan | Founder",
    accountAvatar: "EF",
    authStatus: "connected",
    ownerUserId: "usr_admin_1",
    ownerUserName: "Maya Lin",
    lastSyncedAt: "2026-03-18T15:45:00.000Z",
    unreadCount: 5,
  },
  {
    id: "acc_linkedin_sales",
    platform: "linkedin",
    accountName: "Growth Team",
    accountAvatar: "GT",
    authStatus: "connected",
    ownerUserId: "usr_agent_1",
    ownerUserName: "Noah Chen",
    lastSyncedAt: "2026-03-18T15:41:00.000Z",
    unreadCount: 3,
  },
  {
    id: "acc_linkedin_recruiting",
    platform: "linkedin",
    accountName: "Talent Desk",
    accountAvatar: "TD",
    authStatus: "reconnect_required",
    ownerUserId: "usr_agent_2",
    ownerUserName: "Avery Singh",
    lastSyncedAt: "2026-03-18T12:05:00.000Z",
    unreadCount: 0,
  },
];

export const tags: Tag[] = [
  { id: "tag_hot", name: "Hot Lead", color: "amber", createdAt: "2026-02-01T09:00:00.000Z" },
  { id: "tag_demo", name: "Demo", color: "sky", createdAt: "2026-02-01T09:30:00.000Z" },
  { id: "tag_hr", name: "Hiring", color: "emerald", createdAt: "2026-02-01T10:00:00.000Z" },
  { id: "tag_partner", name: "Partner", color: "rose", createdAt: "2026-02-01T10:30:00.000Z" },
];

export const conversations: Conversation[] = [
  {
    id: "conv_001",
    accountId: "acc_linkedin_ceo",
    platformContactId: "linkedin_ana_rivera",
    contactName: "Ana Rivera",
    contactAvatar: "AR",
    status: "unread",
    ownerUserId: "usr_agent_1",
    ownerUserName: "Noah Chen",
    lastMessageAt: "2026-03-18T15:44:00.000Z",
    lastMessagePreview: "Could we lock a 15-minute intro for next Tuesday?",
    unreadCount: 2,
    createdAt: "2026-03-11T08:00:00.000Z",
  },
  {
    id: "conv_002",
    accountId: "acc_linkedin_sales",
    platformContactId: "linkedin_jordan_kim",
    contactName: "Jordan Kim",
    contactAvatar: "JK",
    status: "pending",
    ownerUserId: "usr_agent_1",
    ownerUserName: "Noah Chen",
    lastMessageAt: "2026-03-18T14:18:00.000Z",
    lastMessagePreview: "Shared deck. Waiting to hear if procurement can join.",
    unreadCount: 0,
    createdAt: "2026-03-09T11:20:00.000Z",
  },
  {
    id: "conv_003",
    accountId: "acc_linkedin_recruiting",
    platformContactId: "linkedin_mila_tan",
    contactName: "Mila Tan",
    contactAvatar: "MT",
    status: "read",
    ownerUserId: null,
    ownerUserName: null,
    lastMessageAt: "2026-03-18T13:02:00.000Z",
    lastMessagePreview: "Thanks, I will review the role description tonight.",
    unreadCount: 0,
    createdAt: "2026-03-07T07:30:00.000Z",
  },
  {
    id: "conv_004",
    accountId: "acc_linkedin_ceo",
    platformContactId: "linkedin_leo_wu",
    contactName: "Leo Wu",
    contactAvatar: "LW",
    status: "unread",
    ownerUserId: "usr_admin_1",
    ownerUserName: "Maya Lin",
    lastMessageAt: "2026-03-18T11:12:00.000Z",
    lastMessagePreview: "Can your team support an EU rollout in April?",
    unreadCount: 1,
    createdAt: "2026-03-06T14:45:00.000Z",
  },
];

const conversationTagMap: Record<string, string[]> = {
  conv_001: ["tag_hot", "tag_demo"],
  conv_002: ["tag_partner"],
  conv_003: ["tag_hr"],
  conv_004: ["tag_hot", "tag_partner"],
};

const notesByConversation: Record<string, ConversationRecord["contactMeta"]> = {
  conv_001: {
    platformContactId: "linkedin_ana_rivera",
    note: "Met through founder outreach. Asked specifically about onboarding speed for a 6-seat team.",
    followUpStatus: "needs_reply",
    ownerUserName: "Noah Chen",
  },
  conv_002: {
    platformContactId: "linkedin_jordan_kim",
    note: "Potential channel partner. Waiting for procurement stakeholders to join thread.",
    followUpStatus: "waiting_contact",
    ownerUserName: "Noah Chen",
  },
  conv_003: {
    platformContactId: "linkedin_mila_tan",
    note: "Candidate asked for timezone flexibility and interview loop timing.",
    followUpStatus: "qualified",
    ownerUserName: null,
  },
  conv_004: {
    platformContactId: "linkedin_leo_wu",
    note: "Expansion conversation. Wants proof that support can cover CET mornings.",
    followUpStatus: "needs_reply",
    ownerUserName: "Maya Lin",
  },
};

const messagesByConversation: Record<string, ConversationRecord["messages"]> = {
  conv_001: [
    {
      id: "msg_001",
      conversationId: "conv_001",
      platformMessageId: "ln_001",
      senderType: "contact",
      content: "Hi Ethan, saw your post on consolidating LinkedIn outreach into one queue.",
      messageType: "text",
      sendStatus: "sent",
      sentAt: "2026-03-18T15:18:00.000Z",
      errorMessage: null,
      createdAt: "2026-03-18T15:18:00.000Z",
    },
    {
      id: "msg_002",
      conversationId: "conv_001",
      platformMessageId: "ln_002",
      senderType: "agent",
      content: "Happy to share the current workflow. We focus on shared inbox, assignment, and manual replies first.",
      messageType: "text",
      sendStatus: "sent",
      sentAt: "2026-03-18T15:22:00.000Z",
      errorMessage: null,
      createdAt: "2026-03-18T15:22:00.000Z",
    },
    {
      id: "msg_003",
      conversationId: "conv_001",
      platformMessageId: "ln_003",
      senderType: "contact",
      content: "Could we lock a 15-minute intro for next Tuesday?",
      messageType: "text",
      sendStatus: "sent",
      sentAt: "2026-03-18T15:44:00.000Z",
      errorMessage: null,
      createdAt: "2026-03-18T15:44:00.000Z",
    },
  ],
  conv_002: [
    {
      id: "msg_004",
      conversationId: "conv_002",
      platformMessageId: "ln_004",
      senderType: "agent",
      content: "Sending over the partner one-pager now.",
      messageType: "text",
      sendStatus: "sent",
      sentAt: "2026-03-18T13:55:00.000Z",
      errorMessage: null,
      createdAt: "2026-03-18T13:55:00.000Z",
    },
    {
      id: "msg_005",
      conversationId: "conv_002",
      platformMessageId: "ln_005",
      senderType: "agent",
      content: "Upload queued: partner_overview.pdf",
      messageType: "attachment",
      sendStatus: "sending",
      sentAt: "2026-03-18T14:02:00.000Z",
      errorMessage: null,
      createdAt: "2026-03-18T14:02:00.000Z",
    },
    {
      id: "msg_006",
      conversationId: "conv_002",
      platformMessageId: "ln_006",
      senderType: "contact",
      content: "Shared deck. Waiting to hear if procurement can join.",
      messageType: "text",
      sendStatus: "sent",
      sentAt: "2026-03-18T14:18:00.000Z",
      errorMessage: null,
      createdAt: "2026-03-18T14:18:00.000Z",
    },
  ],
  conv_003: [
    {
      id: "msg_007",
      conversationId: "conv_003",
      platformMessageId: "ln_007",
      senderType: "contact",
      content: "Thanks, I will review the role description tonight.",
      messageType: "text",
      sendStatus: "sent",
      sentAt: "2026-03-18T13:02:00.000Z",
      errorMessage: null,
      createdAt: "2026-03-18T13:02:00.000Z",
    },
  ],
  conv_004: [
    {
      id: "msg_008",
      conversationId: "conv_004",
      platformMessageId: "ln_008",
      senderType: "contact",
      content: "Can your team support an EU rollout in April?",
      messageType: "text",
      sendStatus: "sent",
      sentAt: "2026-03-18T11:12:00.000Z",
      errorMessage: null,
      createdAt: "2026-03-18T11:12:00.000Z",
    },
    {
      id: "msg_009",
      conversationId: "conv_004",
      platformMessageId: "ln_009",
      senderType: "agent",
      content: "We can cover onboarding, but the account reconnect is currently blocking new sends from this inbox.",
      messageType: "text",
      sendStatus: "failed",
      sentAt: "2026-03-18T11:15:00.000Z",
      errorMessage: "LinkedIn session expired. Reconnect account before retrying.",
      createdAt: "2026-03-18T11:15:00.000Z",
    },
  ],
};

export const quickReplies: QuickReply[] = [
  {
    id: "qr_001",
    title: "15-min intro",
    content: "Happy to. I can do Tuesday 10:30 AM PT or Wednesday 2:00 PM PT. Which works better for you?",
    usageCount: 18,
  },
  {
    id: "qr_002",
    title: "Deck follow-up",
    content: "Sharing the latest deck here. If helpful, I can also add a short Loom walkthrough.",
    usageCount: 12,
  },
  {
    id: "qr_003",
    title: "Reconnect notice",
    content: "This account needs to be reconnected before we can send new messages. Historical context is still available.",
    usageCount: 7,
  },
];

export const statusOptions: StatusOption[] = [
  { id: "unread", label: "未读", description: "客户刚发来新消息，还未查看。" },
  { id: "read", label: "已读", description: "已查看，会话不再显示未读提醒。" },
  { id: "pending", label: "待跟进", description: "已看过，但需要后续动作。" },
];

export const permissionMatrix: TeamPermission[] = [
  {
    role: "admin",
    permissions: [
      "查看全部账号和会话",
      "分配负责人",
      "修改状态 / 标签 / 备注",
      "重新连接失效账号",
    ],
  },
  {
    role: "agent",
    permissions: [
      "只查看分配给自己的会话",
      "只回复自己负责的会话",
      "可使用快捷回复",
    ],
  },
];

export function getTagsForConversation(conversationId: string): Tag[] {
  const ids = conversationTagMap[conversationId] ?? [];
  return tags.filter((tag) => ids.includes(tag.id));
}

export function getConversationList(
  filters: ConversationFilters = {},
): ConversationListItem[] {
  const normalizedKeyword = filters.keyword?.trim().toLowerCase();

  return conversations
    .filter((conversation) => {
      if (filters.accountId && filters.accountId !== "all") {
        if (conversation.accountId !== filters.accountId) {
          return false;
        }
      }

      if (filters.status && filters.status !== "all") {
        if (conversation.status !== filters.status) {
          return false;
        }
      }

      if (filters.assigned === "yes" && !conversation.ownerUserId) {
        return false;
      }

      if (filters.assigned === "no" && conversation.ownerUserId) {
        return false;
      }

      if (!normalizedKeyword) {
        return true;
      }

      return [
        conversation.contactName,
        conversation.lastMessagePreview,
        conversation.ownerUserName ?? "",
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedKeyword);
    })
    .map((conversation) => {
      const account = accounts.find((item) => item.id === conversation.accountId);

      return {
        id: conversation.id,
        contactName: conversation.contactName,
        contactAvatar: conversation.contactAvatar,
        accountId: conversation.accountId,
        accountName: account?.accountName ?? "Unknown",
        platform: account?.platform ?? "linkedin",
        lastMessagePreview: conversation.lastMessagePreview,
        lastMessageAt: conversation.lastMessageAt,
        status: conversation.status,
        ownerUserName: conversation.ownerUserName,
        unreadCount: conversation.unreadCount,
        assigned: Boolean(conversation.ownerUserId),
        tags: getTagsForConversation(conversation.id),
      } satisfies ConversationListItem;
    })
    .sort((left, right) => {
      return (
        new Date(right.lastMessageAt).getTime() -
        new Date(left.lastMessageAt).getTime()
      );
    });
}

export function getConversationDetail(
  conversationId: string,
): ConversationDetailResponse | null {
  const conversation = conversations.find((item) => item.id === conversationId);

  if (!conversation) {
    return null;
  }

  const account = accounts.find((item) => item.id === conversation.accountId);

  return {
    conversation: {
      id: conversation.id,
      accountId: conversation.accountId,
      accountName: account?.accountName ?? "Unknown",
      platform: account?.platform ?? "linkedin",
      contactName: conversation.contactName,
      contactAvatar: conversation.contactAvatar,
      status: conversation.status,
      ownerUserId: conversation.ownerUserId,
      ownerUserName: conversation.ownerUserName,
    },
    messages: messagesByConversation[conversationId] ?? [],
    tags: getTagsForConversation(conversationId),
    contactMeta: notesByConversation[conversationId],
  };
}

export function getUnreadCount(): number {
  return conversations.reduce((count, conversation) => {
    return count + conversation.unreadCount;
  }, 0);
}
