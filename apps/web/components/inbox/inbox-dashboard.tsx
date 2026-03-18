import Link from "next/link";
import {
  accounts,
  getConversationDetail,
  getConversationList,
  type ConversationFilters,
} from "@signaldesk/shared";
import {
  Avatar,
  Badge,
  EmptyState,
  Panel,
  SectionTitle,
  Select,
  StatPill,
  TextInput,
} from "@signaldesk/ui";
import { ConversationDetail } from "../conversation/conversation-detail";

type SearchValue = string | string[] | undefined;

function readValue(value: SearchValue) {
  return Array.isArray(value) ? value[0] : value ?? "";
}

function formatTime(value: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function statusLabel(status: string) {
  switch (status) {
    case "unread":
      return "未读";
    case "pending":
      return "待跟进";
    case "read":
      return "已读";
    default:
      return status;
  }
}

function statusTone(status: string) {
  switch (status) {
    case "unread":
      return "warn";
    case "pending":
      return "accent";
    case "read":
      return "success";
    default:
      return "neutral";
  }
}

export function InboxDashboard({
  searchParams,
}: {
  searchParams: Record<string, SearchValue>;
}) {
  const filters: ConversationFilters = {
    keyword: readValue(searchParams.keyword),
    accountId: readValue(searchParams.accountId) || "all",
    status: (readValue(searchParams.status) as ConversationFilters["status"]) || "all",
    assigned:
      (readValue(searchParams.assigned) as ConversationFilters["assigned"]) || "all",
  };

  const list = getConversationList(filters);
  const requestedConversationId = readValue(searchParams.conversation);
  const selectedConversation =
    list.find((item) => item.id === requestedConversationId) ?? list[0] ?? null;
  const detail = selectedConversation
    ? getConversationDetail(selectedConversation.id)
    : null;
  const totalAssigned = list.filter((item) => item.assigned).length;
  const totalUnread = list.reduce((sum, item) => sum + item.unreadCount, 0);

  return (
    <div className="grid gap-4 xl:grid-cols-[420px_minmax(0,1fr)]">
      <div className="space-y-4">
        <Panel className="rounded-[30px]">
          <SectionTitle
            eyebrow="Inbox Filters"
            title="搜索与筛选"
            subtitle="新查询默认回到当前结果的第一条会话，无结果时展示空状态。"
          />
          <form action="/inbox" className="mt-6 grid gap-3">
            <TextInput
              name="keyword"
              placeholder="搜索联系人、摘要或负责人"
              defaultValue={filters.keyword}
            />
            <div className="grid gap-3 md:grid-cols-2">
              <Select name="accountId" defaultValue={filters.accountId}>
                <option value="all">全部账号</option>
                {accounts.map((account) => (
                  <option key={account.id} value={account.id}>
                    {account.accountName}
                  </option>
                ))}
              </Select>
              <Select name="status" defaultValue={filters.status}>
                <option value="all">全部状态</option>
                <option value="unread">未读</option>
                <option value="read">已读</option>
                <option value="pending">待跟进</option>
              </Select>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <Select name="assigned" defaultValue={filters.assigned}>
                <option value="all">全部分配状态</option>
                <option value="yes">已分配</option>
                <option value="no">未分配</option>
              </Select>
              <button
                type="submit"
                className="rounded-2xl bg-slate-950 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                搜索 / 刷新
              </button>
            </div>
          </form>

          <div className="mt-6 grid gap-3 md:grid-cols-3">
            <StatPill label="结果数" value={list.length} />
            <StatPill label="未读数" value={totalUnread} />
            <StatPill label="已分配" value={totalAssigned} />
          </div>
        </Panel>

        <Panel className="rounded-[30px]">
          <SectionTitle
            eyebrow="All Conversations"
            title="会话列表"
            subtitle="默认按最后消息时间倒序，首条自动高亮并在右侧展示详情。"
          />
          <div className="mt-6 space-y-3">
            {list.length === 0 ? (
              <EmptyState
                title="没有匹配结果"
                description="当前筛选条件下没有会话，调整关键词、状态或账号后再试。"
              />
            ) : (
              list.map((item) => {
                const params = new URLSearchParams();

                if (filters.keyword) params.set("keyword", filters.keyword);
                if (filters.accountId && filters.accountId !== "all") {
                  params.set("accountId", filters.accountId);
                }
                if (filters.status && filters.status !== "all") {
                  params.set("status", filters.status);
                }
                if (filters.assigned && filters.assigned !== "all") {
                  params.set("assigned", filters.assigned);
                }
                params.set("conversation", item.id);

                const active = selectedConversation?.id === item.id;

                return (
                  <Link
                    key={item.id}
                    href={`/inbox?${params.toString()}`}
                    className={`block rounded-[26px] border p-4 transition ${
                      active
                        ? "border-teal-200 bg-teal-50/80 shadow-[0_10px_35px_rgba(15,118,110,0.12)]"
                        : "border-slate-200 bg-white/70 hover:border-slate-300 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <Avatar label={item.contactAvatar} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="truncate font-semibold text-slate-950">
                                {item.contactName}
                              </p>
                              <Badge tone={statusTone(item.status)}>
                                {statusLabel(item.status)}
                              </Badge>
                            </div>
                            <p className="mt-1 text-sm text-slate-500">
                              {item.accountName} · LinkedIn
                            </p>
                          </div>
                          <div className="text-right text-xs text-slate-400">
                            <p>{formatTime(item.lastMessageAt)}</p>
                            <p className="mt-1">
                              {item.assigned ? item.ownerUserName : "未分配"}
                            </p>
                          </div>
                        </div>
                        <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
                          {item.lastMessagePreview}
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          {item.tags.slice(0, 2).map((tag) => (
                            <Badge key={tag.id} tone="accent">
                              {tag.name}
                            </Badge>
                          ))}
                          {item.unreadCount > 0 ? (
                            <Badge tone="warn">{item.unreadCount} unread</Badge>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })
            )}
          </div>
        </Panel>
      </div>

      <ConversationDetail detail={detail} />
    </div>
  );
}
