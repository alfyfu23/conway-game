# conway-game

**康威生命游戏（Conway's Game of Life）** 的全栈实现：Django REST 后端 + Next.js 前端。

用户可在 50×50 棋盘上绘制图案，单步或自动演化，并支持注册登录、保存 / 浏览 / 删除棋盘。

## 目录结构

```
conway-game/
├── backend/    # Django 后端（JWT 鉴权 + 棋盘 CRUD，SQLite）
│   ├── conwaygame/   # 项目包（settings / urls / wsgi / asgi）
│   ├── board/        # 核心应用：models / views / urls / tests
│   └── utils/        # 工具函数（请求、校验、JWT、时间）
├── frontend/   # Next.js + React + Redux Toolkit 前端
│   └── src/{pages,components,redux,utils,constants}
└── dev.sh      # 一键启动脚本
```

## 前后端通信

前端请求相对路径 `/api/*`，由 `next.config.js` 的 rewrite 去掉 `/api` 前缀后代理到后端：

| 前端请求                   | → 后端路由             |
|----------------------------|------------------------|
| `POST /api/login`          | `POST /login`          |
| `GET  /api/boards`         | `GET  /boards`         |
| `POST /api/boards`         | `POST /boards`（需鉴权）|
| `GET  /api/boards/<id>`    | `GET  /boards/<id>`    |
| `DELETE /api/boards/<id>`  | `DELETE /boards/<id>`  |
| `GET  /api/user/<name>`    | `GET  /user/<name>`    |

代理在服务端进行，浏览器视为同源，无需配置 CORS。

## 环境要求

- [Miniconda](https://docs.conda.io/projects/miniconda/) / Anaconda（后端）
- Node.js 20+ 与 [pnpm](https://pnpm.io)（前端）

## 快速开始

```bash
bash dev.sh
```

该脚本会：创建/复用 conda 环境 `django`（python=3.11）并安装后端依赖 → 执行数据库迁移 → 启动后端 `http://localhost:8000` → 安装前端依赖 → 启动前端 `http://localhost:3000`。

打开 http://localhost:3000 即可使用，`Ctrl+C` 停止全部。

## 手动启动

### 后端

```bash
cd backend
conda create -n django python=3.11 -y
conda activate django
pip install -r requirements.txt
python manage.py makemigrations board
python manage.py migrate
python manage.py runserver        # http://localhost:8000
```

### 前端

```bash
cd frontend
pnpm install
pnpm dev                           # http://localhost:3000
```

## 测试

```bash
# 后端
cd backend && python manage.py test

# 前端
cd frontend && pnpm test
```

## 配置项

| 变量           | 默认值                  | 说明                                       |
|----------------|-------------------------|--------------------------------------------|
| `BACKEND_URL`  | `http://localhost:8000` | 前端 `/api/*` 代理目标                      |
| `JWT_SECRET`   | 内置开发盐值            | JWT 签名盐值                                |
| `DEPLOY`       | 未设置                  | 设置后关闭 Django `DEBUG`（生产环境）        |

## License

MIT
