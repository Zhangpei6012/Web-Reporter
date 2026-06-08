# ZhuanReport Docker Image - Offline Deployment
# Node.js 20 Alpine for smaller image size

FROM node:20-alpine AS base

# Install dependencies for native modules
RUN apk add --no-cache \
    python3 \
    make \
    g++ \
    sqlite

WORKDIR /app

# ==================== Builder Stage ====================
FROM base AS builder

# Copy package files
COPY package*.json ./
COPY tsconfig.json ./
COPY vite.config.ts ./
COPY tailwind.config.js ./
COPY postcss.config.js ./
COPY eslint.config.js ./
COPY index.html ./
COPY nodemon.json ./

# Copy source code
COPY src/ ./src/
COPY api/ ./api/
COPY shared/ ./shared/
COPY public/ ./public/

# Install all dependencies (including devDependencies for build)
RUN npm ci

# Build frontend
RUN npm run build

# ==================== Production Stage ====================
FROM base AS production

# Install production dependencies only
COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force

# Copy built frontend
COPY --from=builder /app/dist ./dist

# Copy source code and public files for backend
COPY api/ ./api/
COPY public/ ./public/
COPY shared/ ./shared/

# Copy database file if exists
COPY data/ ./data/

# Create non-root user for security
RUN addgroup -g 1001 -S appgroup && \
    adduser -S appuser -u 1001 -G appgroup

# Change ownership
RUN chown -R appuser:appgroup /app

USER appuser

# Expose port
EXPOSE 3001

# Environment variables
ENV NODE_ENV=production
ENV PORT=3001
ENV HOST=0.0.0.0

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost:3001/api/health || exit 1

# Start server
CMD ["node", "api/server.ts"]
