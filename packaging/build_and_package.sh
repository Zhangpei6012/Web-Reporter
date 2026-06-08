#!/bin/bash
set -e

echo "=========================================="
echo "  ZhuanReport Docker Build & Package Script"
echo "  离线部署完整打包"
echo "=========================================="

# Get the project root directory (parent of packaging)
PROJECT_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$PROJECT_ROOT"

echo ""
echo "Step 1: 检查 Docker 环境..."
if ! command -v docker >/dev/null 2>&1; then
    echo "错误: Docker 未安装。请先安装 Docker。"
    exit 1
fi

# Check if docker daemon is running
if ! docker info >/dev/null 2>&1; then
    echo "错误: Docker 守护进程未运行。请启动 Docker Desktop。"
    exit 1
fi

echo "✓ Docker 环境检查通过"

echo ""
echo "Step 2: 构建 Docker 镜像..."
docker build -f packaging/Dockerfile -t zhuanreport:offline .

if [ $? -eq 0 ]; then
    echo "✓ 镜像构建成功"
else
    echo "✗ 镜像构建失败"
    exit 1
fi

echo ""
echo "Step 3: 导出镜像为 tar 文件..."
docker save zhuanreport:offline -o packaging/zhuanreport_image.tar

echo "✓ 镜像已导出到 packaging/zhuanreport_image.tar"

echo ""
echo "Step 4: 压缩镜像文件（便于传输）..."
cd packaging
tar -czvf zhuanreport_image.tar.gz zhuanreport_image.tar
rm zhuanreport_image.tar  # 删除未压缩版本
cd ..

echo "✓ 镜像已压缩为 packaging/zhuanreport_image.tar.gz"

echo ""
echo "=========================================="
echo "  打包完成！"
echo "=========================================="
echo ""
echo "生成的文件:"
echo "  - packaging/zhuanreport_image.tar.gz  (Docker镜像包)"
echo "  - packaging/docker-compose.yml         (编排文件)"
echo "  - packaging/README.md                  (部署文档)"
echo ""
echo "离线部署步骤:"
echo "  1. 将 packaging 目录复制到目标机器"
echo "  2. 在目标机器上加载镜像:"
echo "     tar -xzvf zhuanreport_image.tar.gz"
echo "     docker load -i zhuanreport_image.tar.gz"
echo "  3. 启动服务:"
echo "     cd packaging && docker-compose up -d"
echo ""
echo "或直接使用 Docker 命令运行:"
echo "  docker run -d --name zhuanreport -p 3001:3001 zhuanreport:offline"
echo ""
