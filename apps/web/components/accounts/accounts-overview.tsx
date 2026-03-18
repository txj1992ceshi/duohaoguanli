import { accounts } from "@signaldesk/shared";
import { Avatar, Badge, Panel, SectionTitle, StatPill } from "@signaldesk/ui";

function formatTime(value: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function tone(status: string) {
  switch (status) {
    case "connected":
      return "success";
    case "reconnect_required":
      return "danger";
    default:
      return "warn";
  }
}

function label(status: string) {
  switch (status) {
    case "connected":
      return "已连接";
    case "reconnect_required":
      return "需重新连接";
    default:
      return "同步异常";
  }
}

export function AccountsOverview() {
  return (
    <div className="space-y-4">
      <Panel className="rounded-[30px]">
        <SectionTitle
          eyebrow="Account Health"
          title="账号管理"
          subtitle="仅保留头像 / 名称、平台、状态、最近同步、负责人、重新连接和解绑。"
        />
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          <StatPill label="账号数" value={accounts.length} />
          <StatPill
            label="已连接"
            value={accounts.filter((account) => account.authStatus === "connected").length}
          />
          <StatPill
            label="风险账号"
            value={
              accounts.filter((account) => account.authStatus !== "connected").length
            }
          />
        </div>
      </Panel>

      <div className="grid gap-4">
        {accounts.map((account) => (
          <Panel key={account.id} className="rounded-[30px]">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-4">
                <Avatar label={account.accountAvatar} className="h-12 w-12 text-base" />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-semibold text-slate-950">
                      {account.accountName}
                    </h3>
                    <Badge tone={tone(account.authStatus)}>{label(account.authStatus)}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">
                    LinkedIn · 负责人 {account.ownerUserName}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 text-sm text-slate-600 md:grid-cols-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    最近同步
                  </p>
                  <p className="mt-2 font-medium text-slate-900">
                    {formatTime(account.lastSyncedAt)}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">未读</p>
                  <p className="mt-2 font-medium text-slate-900">{account.unreadCount}</p>
                </div>
                <div className="flex items-end gap-2">
                  <button className="rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white">
                    重新连接
                  </button>
                  <button className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
                    解绑
                  </button>
                </div>
              </div>
            </div>
          </Panel>
        ))}
      </div>
    </div>
  );
}
