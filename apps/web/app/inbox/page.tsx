import { AppShell } from "@/components/layout/app-shell";
import { InboxDashboard } from "@/components/inbox/inbox-dashboard";

type SearchValue = string | string[] | undefined;

export default async function InboxPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, SearchValue>>;
}) {
  const resolvedSearchParams = await searchParams;

  return (
    <AppShell
      currentPath="/inbox"
      title="收件箱"
      description="默认加载全部会话，按最后消息时间倒序，并在桌面端自动高亮第一条会话。"
    >
      <InboxDashboard searchParams={resolvedSearchParams} />
    </AppShell>
  );
}
