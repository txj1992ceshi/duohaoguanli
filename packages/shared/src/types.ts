export type Platform = "linkedin";

export type UserRole = "admin" | "agent";

export type ConversationStatus = "unread" | "read" | "pending";

export type AccountAuthStatus =
  | "connected"
  | "reconnect_required"
  | "sync_warning";

export type FollowUpStatus =
  | "needs_reply"
  | "waiting_contact"
  | "qualified";

export type SendStatus = "sending" | "sent" | "failed";

export type MessageType = "text" | "attachment" | "system";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

export interface Account {
  id: string;
  platform: Platform;
  accountName: string;
  accountAvatar: string;
  authStatus: AccountAuthStatus;
  ownerUserId: string;
  ownerUserName: string;
  lastSyncedAt: string;
  unreadCount: number;
}

export interface Tag {
  id: string;
  name: string;
  color: string;
  createdAt: string;
}

export interface Conversation {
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
  unreadCount: number;
  createdAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  platformMessageId: string;
  senderType: "contact" | "agent" | "system";
  content: string;
  messageType: MessageType;
  sendStatus: SendStatus;
  sentAt: string;
  errorMessage: string | null;
  createdAt: string;
}

export interface ContactMeta {
  platformContactId: string;
  note: string;
  followUpStatus: FollowUpStatus;
  ownerUserName: string | null;
}

export interface ConversationRecord {
  conversation: Conversation;
  messages: Message[];
  tags: Tag[];
  contactMeta: ContactMeta;
}

export interface ConversationFilters {
  keyword?: string;
  accountId?: string;
  status?: ConversationStatus | "all";
  assigned?: "all" | "yes" | "no";
}

export interface ConversationListItem {
  id: string;
  contactName: string;
  contactAvatar: string;
  accountId: string;
  accountName: string;
  platform: Platform;
  lastMessagePreview: string;
  lastMessageAt: string;
  status: ConversationStatus;
  ownerUserName: string | null;
  unreadCount: number;
  assigned: boolean;
  tags: Tag[];
}

export interface ConversationDetailResponse {
  conversation: {
    id: string;
    accountId: string;
    accountName: string;
    platform: Platform;
    contactName: string;
    contactAvatar: string;
    status: ConversationStatus;
    ownerUserId: string | null;
    ownerUserName: string | null;
  };
  messages: Message[];
  tags: Tag[];
  contactMeta: ContactMeta;
}

export interface QuickReply {
  id: string;
  title: string;
  content: string;
  usageCount: number;
}

export interface StatusOption {
  id: string;
  label: string;
  description: string;
}

export interface TeamPermission {
  role: UserRole;
  permissions: string[];
}
