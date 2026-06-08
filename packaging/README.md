# ZhuanReport 离线部署指南

## 目录结构

```
packaging/
├── Dockerfile          # Docker镜像构建文件
├── docker-compose.yml  # Docker Compose编排文件
├── build.sh            # 构建脚本
├── .dockerignore       # Docker构建排除文件
└── README.md           # 本文档
```

---

## 方式一：使用 docker-compose 启动（推荐）

### 1. 构建镜像

```bash
cd packaging
./build.sh
```

或手动执行：

```bash
docker build -f packaging/Dockerfile -t zhuanreport:offline ..
```

### 2. 启动服务

```bash
cd packaging
docker-compose up -d
```

### 3. 查看服务状态

```bash
docker-compose ps
docker-compose logs -f
```

### 4. 停止服务

```bash
cd packaging
docker-compose down
```

---

## 方式二：直接使用 Docker 命令

### 1. 构建镜像

```bash
docker build -f packaging/Dockerfile -t zhuanreport:offline ..
```

### 2. 运行容器

```bash
docker run -d \
  --name zhuanreport \
  -p 3001:3001 \
  -v zhuanreport-data:/app/data \
  -e NODE_ENV=production \
  zhuanreport:offline
```

### 3. 管理容器

```bash
# 查看状态
docker ps -a | grep zhuanreport

# 查看日志
docker logs -f zhuanreport

# 停止
docker stop zhuanreport

# 删除
docker rm zhuanreport
```

---

## 离线迁移

### 导出镜像

在有网络环境的机器上构建后，导出镜像：

```bash
docker save zhuanreport:offline -o zhuanreport_image.tar
```

### 导入镜像

在离线机器上导入镜像：

```bash
docker load -i zhuanreport_image.tar
```

### 传输文件

```bash
# 压缩镜像文件（推荐）
tar -czvf zhuanreport_image.tar.gz zhuanreport_image.tar

# 传输到目标机器后解压
tar -xzvf zhuanreport_image.tar.gz
```

---

## 访问服务

构建并启动成功后，访问：

```
http://localhost:3001
```

或通过 IP 访问：

```
http://<服务器IP>:3001
```

---

## 健康检查

服务健康状态可通过以下方式验证：

```bash
# API健康检查
curl http://localhost:3001/api/health

# Docker健康检查状态
docker inspect --format='{{.State.Health.Status}}' zhuanreport
```

---

## 数据持久化

数据库数据存储在 Docker volume 中：

```bash
# 查看volume
docker volume ls | grep zhuanreport

# 备份数据
docker run --rm -v zhuanreport-data:/data -v $(pwd):/backup alpine tar czf /backup/backup.tar.gz -C /data .

# 恢复数据
docker run --rm -v zhuanreport-data:/data -v $(pwd):/backup alpine tar xzf /backup/backup.tar.gz -C /data
```

---

## 环境变量

| 变量 | 默认值 | 说明 |
|------|--------|------|
| `NODE_ENV` | production | 运行环境 |
| `PORT` | 3001 | 服务端口 |
| `HOST` | 0.0.0.0 | 服务地址 |

---

## 故障排查

### 容器无法启动

```bash
docker logs zhuanreport
```

### 端口被占用

修改 `docker-compose.yml` 中的端口映射：

```yaml
ports:
  - "3002:3001"  # 将宿主机3002映射到容器3001
```

### 数据库初始化失败

检查 volume 权限：

```bash
docker exec -it zhuanreport ls -la /app/data
```

---

## 快速命令汇总

```bash
# 构建
./build.sh

# 启动
docker-compose up -d

# 停止
docker-compose down

# 查看日志
docker-compose logs -f

# 重启
docker-compose restart

# 导出镜像
docker save zhuanreport:offline -o zhuanreport_image.tar
```
