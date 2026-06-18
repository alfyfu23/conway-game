#!/usr/bin/env bash
#
# 一键启动前后端本地开发环境：
#   - 后端：http://localhost:8000
#   - 前端：http://localhost:3000
#
# 需要已安装 conda，后端使用名为 "django" 的共享 conda 环境。
#
set -e

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKEND_DIR="$ROOT_DIR/backend"
FRONTEND_DIR="$ROOT_DIR/frontend"
ENV_NAME="django"

BACKEND_PID=""

cleanup() {
    echo
    echo "==> 正在停止服务..."
    if [ -n "$BACKEND_PID" ]; then
        kill "$BACKEND_PID" 2>/dev/null || true
    fi
}
trap cleanup EXIT INT TERM

# 在脚本内启用 conda
if ! command -v conda &>/dev/null; then
    echo "ERROR: 未找到 conda，请先安装 Miniconda/Anaconda。" >&2
    exit 1
fi
eval "$(conda shell.bash hook)"

# ---------------------------------------------------------------------------
# 后端
# ---------------------------------------------------------------------------
if ! conda env list | grep -q "^${ENV_NAME} "; then
    echo "==> 正在创建 conda 环境 '${ENV_NAME}' (python=3.11)"
    conda create -n "$ENV_NAME" python=3.11 -y
fi
conda activate "$ENV_NAME"

echo "==> 在 conda 环境 '${ENV_NAME}' 中配置后端 (Django)"
pip install -q -r "$BACKEND_DIR/requirements.txt"

echo "==> 执行数据库迁移"
(cd "$BACKEND_DIR" && python manage.py makemigrations board >/dev/null && python manage.py migrate >/dev/null)

echo "==> 启动后端：http://localhost:8000"
(cd "$BACKEND_DIR" && python manage.py runserver 0.0.0.0:8000) &
BACKEND_PID=$!

# 等待后端启动完成，避免前端过早发起请求
sleep 2

# ---------------------------------------------------------------------------
# 前端
# ---------------------------------------------------------------------------
echo "==> 配置前端 (Next.js)"
(cd "$FRONTEND_DIR" && pnpm install --silent)

echo "==> 启动前端：http://localhost:3000"
echo "==> 按 Ctrl+C 停止全部服务。"
cd "$FRONTEND_DIR" && pnpm dev
