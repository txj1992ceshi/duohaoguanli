# SignalDesk MVP

SignalDesk 是一个以 LinkedIn 为主的统一私信后台 MVP。

当前仓库包含：

- `apps/web`: Next.js 16 前端原型，按规格落了 `/login`、`/inbox`、`/accounts`、`/settings`、`/conversation/[id]`
- `apps/api`: NestJS 11 API 骨架，提供登录、账号、会话、消息、标签等最小接口
- `packages/ui`: 前端共享 UI 原子组件
- `packages/shared`: 共享类型与演示数据

## 运行

```bash
pnpm install
pnpm dev:web
pnpm dev:api
```

默认端口：

- `web`: `http://localhost:3000`
- `api`: `http://localhost:3001`

## 当前范围

- 前端页面与信息架构已按 MVP 规格搭好
- API 已按接口合同提供内存版占位实现
- 数据库结构定义在 `apps/api/database/schema.sql`
- PostgreSQL / Redis 还未接入真实运行链路
