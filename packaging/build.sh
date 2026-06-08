#!/bin/bash
set -e

echo "=========================================="
echo "  ZhuanReport Docker Build Script"
echo "=========================================="

# Get the project root directory (parent of packaging)
PROJECT_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$PROJECT_ROOT"

echo ""
echo "Step 1: Checking prerequisites..."
command -v docker >/dev/null 2>&1 || { echo "Docker is required but not installed. Aborting." >&2; exit 1; }

echo ""
echo "Step 2: Building Docker image..."
docker build -f packaging/Dockerfile -t zhuanreport:latest .

echo ""
echo "Step 3: Tagging image for export..."
docker tag zhuanreport:latest zhuanreport:offline

echo ""
echo "=========================================="
echo "  Build completed successfully!"
echo "=========================================="
echo ""
echo "Image: zhuanreport:offline"
echo ""
echo "To save the image for offline transfer:"
echo "  docker save zhuanreport:offline -o zhuanreport_image.tar"
echo ""
echo "To load the image on another machine:"
echo "  docker load -i zhuanreport_image.tar"
echo ""
echo "To run with docker-compose:"
echo "  cd packaging && docker-compose up -d"
echo ""
