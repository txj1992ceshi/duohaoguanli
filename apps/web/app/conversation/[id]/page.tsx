import { ConversationDetail } from "@/components/conversation/conversation-detail";
import { AppShell } from "@/components/layout/app-shell";
import { getConversationDetail } from "@signaldesk/shared";
import { notFound } from "next/navigation";

export default async function ConversationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const detail = getConversationDetail(id);

  if (!detail) {
    notFound();
  }

  return (
    <AppShell
      currentPath="/inbox"
      title={`会话详情 · ${detail.conversation.contactName}`}
      description="移动端或深链接可以直接打开独立会话页，布局仍然保持会话信息、消息、右侧跟进和底部回复区四个区域。"
    >
      <ConversationDetail detail={detail} standalone />
    </AppShell>
  );
}
