import { permissionMatrix, quickReplies, statusOptions, tags } from "@signaldesk/shared";
import { Badge, Panel, SectionTitle } from "@signaldesk/ui";

const blocks = [
  {
    id: "status",
    title: "状态配置",
    items: statusOptions.map((item) => `${item.label} · ${item.description}`),
  },
  {
    id: "tags",
    title: "标签配置",
    items: tags.map((tag) => tag.name),
  },
  {
    id: "quick-replies",
    title: "快捷回复配置",
    items: quickReplies.map((reply) => `${reply.title} · 最近使用优先`),
  },
  {
    id: "permissions",
    title: "成员权限配置",
    items: permissionMatrix.map(
      (item) => `${item.role}: ${item.permissions.join(" / ")}`,
    ),
  },
];

export function SettingsOverview() {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      {blocks.map((block) => (
        <Panel key={block.id} className="rounded-[30px]">
          <SectionTitle
            eyebrow="Configuration"
            title={block.title}
            subtitle="MVP 只保留最小配置块，不引入复杂自动化。"
          />
          <div className="mt-6 flex flex-wrap gap-2">
            {block.items.map((item) => (
              <Badge key={item} tone="accent">
                {item}
              </Badge>
            ))}
          </div>
        </Panel>
      ))}
    </div>
  );
}
