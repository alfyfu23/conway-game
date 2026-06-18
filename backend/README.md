# 康威生命游戏 — 后端

基于 Django 的 REST API，提供用户登录（JWT 鉴权）与棋盘的增删改查。

## 技术栈

- Python 3.11+ / Django 5.1
- SQLite（默认；生产环境可替换为 MySQL/PostgreSQL）
- uWSGI（生产部署）

## 目录结构

```
backend/
├── conwaygame/        # 项目包（settings / urls / wsgi / asgi）
├── board/            # 核心应用：models / views / urls / tests
├── utils/            # 工具函数（请求、校验、JWT、时间）
├── manage.py
├── requirements.txt
└── start.sh
```

## 接口列表

| 方法   | 路径               | 说明                          |
|--------|--------------------|-------------------------------|
| GET    | `/startup`         | 健康检查                       |
| POST   | `/login`           | 注册 / 登录，返回 JWT          |
| GET    | `/boards`          | 获取全部棋盘                   |
| POST   | `/boards`          | 新建 / 更新棋盘（需鉴权）       |
| GET    | `/boards/<id>`     | 获取单个棋盘                   |
| DELETE | `/boards/<id>`     | 删除棋盘（仅作者，需鉴权）       |
| GET    | `/user/<userName>` | 获取某用户的棋盘列表            |

每个 JSON 响应都含 `code`（`0` 表示成功）与 `info` 字段；需鉴权的请求须携带 `Authorization: Bearer <token>`。

## 环境配置

```bash
# 1. 创建并激活 conda 环境（Python 3.11）
conda create -n django python=3.11 -y
conda activate django

# 2. 安装依赖
pip install -r requirements.txt

# 3. 初始化数据库
python manage.py makemigrations board
python manage.py migrate
```

## 开发运行

```bash
conda activate django
python manage.py runserver
```

服务监听 http://localhost:8000，访问 http://localhost:8000/startup 确认启动成功。

## 生产部署（uWSGI）

```bash
DEPLOY=1 bash start.sh
```

## 测试

```bash
python manage.py test          # 内置测试
sh test.sh                     # 带覆盖率的测试
```

## 配置项

- `JWT_SECRET` — 覆盖 JWT 签名盐值。
- `DEPLOY` — 设置后关闭 `DEBUG`，进入生产模式。
