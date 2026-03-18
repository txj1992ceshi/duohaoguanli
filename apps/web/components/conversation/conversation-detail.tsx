import { accounts, type AccountAuthStatus, type ConversationDetailResponse } from "@signaldesk/shared";
import {
  ActionButton,
  Avatar,
  Badge,
  EmptyState,
  Panel,
  SectionTitle,
  StatPill,
  TextArea,
} from "@signaldesk/ui";

function formatTime(value: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function statusTone(status: string) {
  switch (status) {
    case "unread":
      return "warn";
    case "pending":
      return "accent";
    case "failed":
      return "danger";
    case "sent":
      return "success";
    default:
      return "neutral";
  }
}

function statusLabel(status: string) {
  switch (status) {
    case "unread":
      return "未读";
    case "pending":
      return "待跟进";
    case "read":
      return "已读";
    case "sending":
      return "sending";
    case "sent":
      return "sent";
    case "failed":
      return "failed";
    default:
      return status;
  }
}

function authLabel(status: AccountAuthStatus) {
  switch (status) {
    case "reconnect_required":
      return "需重新连接";
    case "sync_warning":
      return "同步异常";
    default:
      return "已连接";
  }
}

export function ConversationDetail({
  detail,
  standalone = false,
}: {
  detail: ConversationDetailResponse | null;
  standalone?: boolean;
}) {
  if (!detail) {
    return (
      <EmptyState
        title="没有匹配到会话"
        description="调整搜索词或筛选条件后，收件箱会自动回到当前结果里的第一条会话。"
      />
    );
  }

  const account = accounts.find((item) => item.id === detail.conversation.accountId);
  const authStatus = account?.authStatus ?? "connected";
  const sendingDisabled = authStatus === "reconnect_required";

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
      <div className="space-y-4">
        <Panel className="rounded-[30px]">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-4">
              <Avatar label={detail.conversation.contactAvatar} className="h-12 w-12 text-base" />
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-2xl font-semibold text-slate-950">
                    {detail.conversation.contactName}
                  </h2>
                  <Badge tone={statusTone(detail.conversation.status)}>
                    {statusLabel(detail.conversation.status)}
                  </Badge>
                  <Badge tone={authStatus === "connected" ? "success" : "danger"}>
                    {authLabel(authStatus)}
                  </Badge>
                </div>
                <div className="flex flex-wrap gap-3 text-sm text-slate-500">
                  <span>平台: LinkedIn</span>
                  <span>账号: {detail.conversation.accountName}</span>
                  <span>负责人: {detail.conversation.ownerUserName ?? "未分配"}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <ActionButton tone="ghost">标记已读</ActionButton>
              <ActionButton tone="secondary">更多操作</ActionButton>
            </div>
          </div>
        </Panel>

        {authStatus === "reconnect_required" ? (
          <Panel className="rounded-[30px] border-rose-200 bg-rose-50/90">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-semibold text-rose-700">账号失效风险提示</p>
                <p className="mt-1 text-sm leading-6 text-rose-600">
                  当前账号需要重新连接。历史消息仍可查看，但发送功能暂时禁用。
                </p>
              </div>
              <ActionButton tone="danger">重新连接账号</ActionButton>
            </div>
          </Panel>
        ) : null}

        <div className={`${standalone ? "" : ""} grid gap-4`}>
          <Panel className="min-h-[480px] rounded-[30px]">
            <SectionTitle
              eyebrow="Message Timeline"
              title="聊天记录区"
              subtitle="打开会话后会主动刷新一次，并让列表按最新消息重新排序。"
            />
            <div className="mt-6 space-y-4">
              {detail.messages.map((message) => {
                const mine = message.senderType !== "contact";

                return (
                  <div
                    key={message.id}
                    className={`flex ${mine ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[82%] rounded-[28px] px-4 py-3 ${
                        mine
                          ? "bg-slate-950 text-white"
                          : "border border-slate-200 bg-slate-50 text-slate-900"
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.18em] opacity-75">
                        <span>{message.senderType}</span>
                        <span>{message.messageType}</span>
                        <Badge tone={statusTone(message.sendStatus)}>
                          {statusLabel(message.sendStatus)}
                        </Badge>
                      </div>
                      <p className="mt-3 whitespace-pre-wrap text-sm leading-7">
                        {message.content}
                      </p>
                      <p className="mt-3 text-xs opacity-70">{formatTime(message.sentAt)}</p>
                      {message.errorMessage ? (
                        <div className="mt-3 rounded-2xl bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
                          {message.errorMessage}
                        </div>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </Panel>

          <Panel className="rounded-[30px]">
            <SectionTitle
              eyebrow="Manual Reply"
              title="人工回复输入区"
              subtitle={
                sendingDisabled
                  ? "账号需重新连接，发送按钮已禁用。"
                  : "消息先插入聊天区，状态从 sending 过渡到 sent 或 failed。"
              }
            />
            <div className="mt-6 space-y-4">
              <TextArea
                rows={5}
                defaultValue={
                  sendingDisabled
                    ? "当前账号已失效，需重新连接后才能继续发送。"
                    : "Hi Ana, Tuesday 10:30 AM PT works on our end. I can send over a short agenda as well."
                }
                disabled={sendingDisabled}
              />
              <div className="flex flex-wrap gap-2">
                <ActionButton tone="secondary" className={sendingDisabled ? "opacity-50" : ""}>
                  {sendingDisabled ? "发送已禁用" : "发送"}
                </ActionButton>
                <ActionButton tone="ghost">附件上传</ActionButton>
                <ActionButton tone="ghost">快捷回复</ActionButton>
                <Badge tone={sendingDisabled ? "danger" : "accent"}>
                  {sendingDisabled ? "输入已锁定" : "Typing..."}
                </Badge>
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                <StatPill label="快捷回复" value={`${detail.tags.length + 1} 条`} />
                <StatPill label="最近同步" value={account ? formatTime(account.lastSyncedAt) : "-"} />
                <StatPill label="附件状态" value={sendingDisabled ? "blocked" : "ready"} />
              </div>
            </div>
          </Panel>
        </div>
      </div>

      <div className="space-y-4">
        <Panel className="rounded-[30px]">
          <SectionTitle
            eyebrow="Contact Meta"
            title="联系人 / 跟进信息"
            subtitle="备注、标签和负责人修改后应同步回列表，并在失败时回滚。"
          />
          <div className="mt-6 space-y-5 text-sm text-slate-600">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">平台身份</p>
              <p className="mt-2 font-medium text-slate-950">
                {detail.contactMeta.platformContactId}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">标签</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {detail.tags.map((tag) => (
                  <Badge key={tag.id} tone="accent">
                    {tag.name}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">备注</p>
              <p className="mt-2 leading-7 text-slate-600">{detail.contactMeta.note}</p>
            </div>
            <div className="grid gap-3">
              <StatPill label="当前负责人" value={detail.contactMeta.ownerUserName ?? "未分配"} />
              <StatPill
                label="跟进状态"
                value={detail.contactMeta.followUpStatus.replaceAll("_", " ")}
              />
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}
