import Link from "next/link";
import { getUnreadCount } from "@signaldesk/shared";
import { Avatar, Badge, Panel } from "@signaldesk/ui";
import type { ReactNode } from "react";

const navItems = [
  { href: "/inbox", label: "收件箱" },
  { href: "/accounts", label: "账号管理" },
  { href: "/settings", label: "设置" },
];

function isCurrent(pathname: string, href: string) {
  if (href === "/inbox" && pathname.startsWith("/conversation")) {
    return true;
  }

  return pathname === href;
}

export function AppShell({
  currentPath,
  title,
  description,
  actions,
  children,
}: {
  currentPath: string;
  title: string;
  description: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const unread = getUnreadCount();

  return (
    <div className="signal-grid min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-[1600px] flex-col gap-4 px-4 py-4 lg:px-6 lg:py-6">
        <div className="grid flex-1 gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
          <Panel className="flex h-full flex-col justify-between rounded-[32px] bg-slate-950 text-white">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Avatar label="SD" className="bg-white text-slate-950" />
                  <div>
                    <p className="text-sm text-white/60">SignalDesk</p>
                    <p className="text-xl font-semibold">LinkedIn Unified Inbox</p>
                  </div>
                </div>
                <div className="rounded-[24px] bg-white/10 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-white/50">
                    Total unread
                  </p>
                  <p className="mt-2 text-4xl font-semibold">{unread}</p>
                  <p className="mt-2 text-sm leading-6 text-white/70">
                    默认按最新消息排序，并将未读会话保持在团队视野内。
                  </p>
                </div>
              </div>

              <nav className="space-y-2">
                {navItems.map((item) => {
                  const active = isCurrent(currentPath, item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm transition ${
                        active
                          ? "bg-white text-slate-950"
                          : "bg-transparent text-white/72 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      {item.href === "/inbox" ? (
                        <Badge tone={active ? "accent" : "neutral"}>{unread}</Badge>
                      ) : null}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-3 rounded-[24px] border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-3">
                <Avatar label="ML" className="bg-teal-600" />
                <div>
                  <p className="font-medium">Maya Lin</p>
                  <p className="text-sm text-white/60">Admin</p>
                </div>
              </div>
              <p className="text-sm leading-6 text-white/65">
                Admin 可以查看全部账号和会话，并处理分配、状态、标签与备注。
              </p>
            </div>
          </Panel>

          <div className="flex min-h-0 flex-col gap-4">
            <Panel className="rounded-[32px] bg-[var(--panel)]">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-teal-700">
                    MVP Console
                  </p>
                  <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
                    {title}
                  </h1>
                  <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">
                    {description}
                  </p>
                </div>
                {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
              </div>
            </Panel>
            <div className="flex-1">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
