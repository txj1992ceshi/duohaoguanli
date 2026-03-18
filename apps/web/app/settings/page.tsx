import { AppShell } from "@/components/layout/app-shell";
import { SettingsOverview } from "@/components/settings/settings-overview";

export default function SettingsPage() {
  return (
    <AppShell
      currentPath="/settings"
      title="设置"
      description="状态、标签、快捷回复和成员权限是 MVP 唯一保留的四个配置块。"
    >
      <SettingsOverview />
    </AppShell>
  );
}
