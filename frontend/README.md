# 康威生命游戏 — 前端

基于 Next.js 的 Web 客户端。用户可在 50×50 棋盘上绘制图案、单步 / 自动演化，并支持注册登录与棋盘的保存 / 浏览 / 删除。

## 技术栈

- Next.js 15 + React 19 + TypeScript
- Redux Toolkit（状态管理）
- pnpm（包管理）
- Jest（单元测试）+ ESLint（代码检查）

## 目录结构

```
frontend/
├── src/
│   ├── components/   # BoardUI, Square
│   ├── pages/        # index（棋盘）/ login / list
│   ├── redux/        # auth、board slice 与 store
│   ├── utils/        # 游戏逻辑、网络请求封装、类型
│   └── constants/    # 常量与字符串
├── next.config.js
├── package.json
└── tsconfig.json
```

## 环境配置

```bash
pnpm install
```

## 开发运行

```bash
pnpm dev
```

打开 http://localhost:3000。前端通过 `next.config.js` 将 `/api/*` 代理到后端，可用 `BACKEND_URL` 指定后端地址（默认 `http://localhost:8000`）：

```bash
BACKEND_URL=http://localhost:8000 pnpm dev
```

## 构建

```bash
pnpm build
pnpm start
```

## 测试与检查

```bash
pnpm test
pnpm lint
```
