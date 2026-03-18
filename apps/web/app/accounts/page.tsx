import { AccountsOverview } from "@/components/accounts/accounts-overview";
import { AppShell } from "@/components/layout/app-shell";

export default function AccountsPage() {
  return (
    <AppShell
      currentPath="/accounts"
      title="账号管理"
      description="账号失效时展示“需重新连接”，保留历史消息查看，并在会话中阻止继续发送。"
    >
      <AccountsOverview />
    </AppShell>
  );
}
