import Link from "next/link";
import { Panel, SectionTitle, TextInput } from "@signaldesk/ui";

export default function LoginPage() {
  return (
    <main className="signal-grid flex min-h-screen items-center justify-center px-4 py-10">
      <div className="grid w-full max-w-5xl gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <Panel className="rounded-[36px] bg-slate-950 text-white">
          <p className="text-[11px] uppercase tracking-[0.28em] text-white/50">
            LinkedIn First
          </p>
          <h1 className="mt-4 max-w-xl text-5xl font-semibold tracking-tight">
            在一个界面里管理多个 LinkedIn 账号的私信。
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/70">
            这个 MVP 只做统一收件箱、会话查看、人工回复、状态管理和搜索筛选。不做 AI 自动回复，也不扩成大而全的运营平台。
          </p>
          <div className="mt-10 grid gap-3 md:grid-cols-3">
            <div className="rounded-[28px] bg-white/10 p-5">
              <p className="text-sm text-white/60">统一视图</p>
              <p className="mt-2 text-2xl font-semibold">多账号会话</p>
            </div>
            <div className="rounded-[28px] bg-white/10 p-5">
              <p className="text-sm text-white/60">人工处理</p>
              <p className="mt-2 text-2xl font-semibold">发送与跟进</p>
            </div>
            <div className="rounded-[28px] bg-white/10 p-5">
              <p className="text-sm text-white/60">低复杂度</p>
              <p className="mt-2 text-2xl font-semibold">最小后端</p>
            </div>
          </div>
        </Panel>

        <Panel className="rounded-[36px]">
          <SectionTitle
            eyebrow="Sign In"
            title="登录后默认进入收件箱"
            subtitle="原型阶段先保留最小登录表单和直接进入收件箱的操作。"
          />
          <form className="mt-8 space-y-4">
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.2em] text-slate-500">邮箱</p>
              <TextInput defaultValue="maya@signaldesk.io" />
            </div>
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.2em] text-slate-500">密码</p>
              <TextInput type="password" defaultValue="password-demo" />
            </div>
            <Link
              href="/inbox"
              className="inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-4 py-3 text-sm font-medium text-white"
            >
              进入收件箱
            </Link>
          </form>
        </Panel>
      </div>
    </main>
  );
}
