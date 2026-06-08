# 前端项目 Notion Pre-AI 风格重构文档

## 概述

本文档记录了将专报管理与展示系统前端从 Raycast 风格重构为 Notion Pre-AI 风格的完整过程。重构保持了原有的业务逻辑不变，仅对视觉样式进行了全面升级。

## 设计规范参考

参照 Notion Pre-AI 设计风格，核心特点：

| 特性 | 说明 |
|------|------|
| **配色方案** | 白色/浅灰色背景 (#f7f6f3)，中性灰度调色板，蓝色主色调 (#2383e2) |
| **圆角** | 微妙的 4-6px 圆角 |
| **阴影** | 最小化阴影（shadow-sm），边框主导层次 |
| **字体** | Inter 字体，清晰可读 |
| **间距** | 紧凑但可读，紧密的垂直节奏 |
| **布局** | 边框主导的视觉层次，内容宽度限制 |

## 重构内容

### 1. Tailwind 配置更新 (`tailwind.config.js`)

**新增 Notion 主题色板：**
- `notion.white`: #ffffff - 白色背景
- `notion.gray`: 完整灰度调色板 (50-900)
- `notion.text.primary`: #37352f - 主文字
- `notion.text.secondary`: #787670 - 次要文字
- `notion.text.tertiary`: #9b9996 - 第三级文字
- `notion.text.placeholder`: #c7c6c4 - 占位符文字
- `notion.border`: 边框颜色 (light/medium/strong)
- `notion.accent`: 强调色 (blue/green/red/yellow/purple/pink/orange/brown)

**优化阴影配置：**
- `notion`: 0 1px 3px rgba(0, 0, 0, 0.08)
- `notionHover`: 0 1px 6px rgba(0, 0, 0, 0.12)
- `notionModal`: 0 4px 16px rgba(0, 0, 0, 0.12)

### 2. 全局样式更新 (`src/index.css`)

- 设置 Inter 字体为默认字体
- 优化滚动条样式（Notion 风格）
- 设置基础背景色为 #f7f6f3
- 优化文字选中样式（蓝色高亮）

### 3. UI 组件重构

#### Button 组件 (`src/components/ui/Button.tsx`)
- 使用 Notion 配色方案
- 调整圆角为 4px
- 优化悬停/点击动效
- 添加 focus-visible 状态（符合可访问性规范）

#### Card 组件 (`src/components/ui/Card.tsx`)
- 使用 Notion 白色背景和边框颜色
- 调整圆角为 4px
- 优化悬停阴影效果
- 微妙的悬停动画（y轴 -1px）

#### Input 组件 (`src/components/ui/Input.tsx`)
- 使用 Notion 配色方案
- 调整圆角为 4px
- 优化 focus 状态样式（蓝色边框）

#### Tabs 组件 (`src/components/ui/Tabs.tsx`)
- 使用 Notion 配色方案
- 调整圆角为 4px
- 优化激活状态样式（白色背景 + 阴影）

#### Modal 组件 (`src/components/ui/Modal.tsx`)
- 使用 Notion 配色方案
- 调整圆角为 6px
- 优化阴影效果（notionModal）
- 添加 `aria-label` 提高可访问性

### 4. 页面组件重构

#### Home 页面 (`src/pages/Home.tsx`)
- 更新为 Notion 风格布局
- 使用浅灰色背景 (#f7f6f3)
- 简洁的标题设计
- 优化的标签页样式
- 视频悬浮按钮（Notion 风格）

#### AdminLogin 页面 (`src/pages/AdminLogin.tsx`)
- 简洁的登录卡片设计
- 优化表单布局
- Notion 风格的错误提示

#### AdminConsole 页面 (`src/pages/AdminConsole.tsx`)
- Notion 风格的整体布局
- 优化的卡片网格布局
- 统一的操作按钮样式

## 设计对比

### 颜色方案对比

| 特性 | Raycast 风格 | Notion 风格 |
|------|-------------|-------------|
| 背景 | 深色 (#0d0d0d) | 浅色 (#f7f6f3) |
| 主色调 | 蓝色 (#61afef) | 蓝色 (#2383e2) |
| 文字 | 白色 (#ffffff) | 近黑 (#37352f) |
| 边框 | 深色边框 | 浅色边框 |
| 阴影 | 明显阴影 | 微弱阴影 |

### 圆角对比

| 组件 | Raycast 风格 | Notion 风格 |
|------|-------------|-------------|
| 按钮 | 8px | 4px |
| 卡片 | 12px | 4px |
| 模态框 | 12px | 6px |
| 输入框 | 8px | 4px |

## 技术改进

### 可访问性提升
- 所有图标按钮添加 `aria-label`
- 按钮添加 `focus-visible` 状态
- 使用语义化 HTML

### 性能优化
- 动画仅使用 `transform` 和 `opacity`（合成器友好）
- 缩短动画时间（150ms）
- 移除不必要的样式计算

### 代码质量
- 移除未使用的变量和导入
- 统一样式类命名规范
- 优化组件结构

## 文件变更清单

| 文件路径 | 变更类型 | 说明 |
|----------|----------|------|
| `tailwind.config.js` | 修改 | 新增 Notion 主题配置 |
| `src/index.css` | 修改 | 更新全局样式 |
| `src/components/ui/Button.tsx` | 修改 | Notion 风格按钮 |
| `src/components/ui/Card.tsx` | 修改 | Notion 风格卡片 |
| `src/components/ui/Input.tsx` | 修改 | Notion 风格输入框 |
| `src/components/ui/Tabs.tsx` | 修改 | Notion 风格标签页 |
| `src/components/ui/Modal.tsx` | 修改 | Notion 风格弹窗 |
| `src/pages/Home.tsx` | 修改 | 首页 Notion 风格重构 |
| `src/pages/AdminLogin.tsx` | 修改 | 登录页 Notion 风格重构 |
| `src/pages/AdminConsole.tsx` | 修改 | 控制台 Notion 风格重构 |

## 保留的业务逻辑

重构过程中，以下业务逻辑保持不变：

1. **用户端功能**
   - 专报列表展示
   - 期次标签切换
   - HTML 内容渲染（保留原有样式）
   - 视频链接跳转

2. **管理端功能**
   - 管理员登录认证
   - 专报 CRUD 操作
   - HTML 文件上传
   - 视频链接配置

3. **数据存储**
   - SQLite 数据库操作
   - JWT 认证机制
   - 文件存储机制

## 运行验证

开发服务器地址：`http://localhost:5174/`

### 测试步骤

1. 访问首页 (`/`) - 验证专报展示和导航
2. 访问管理后台 (`/admin`) - 验证登录页面
3. 登录系统（admin/admin123）- 验证管理控制台
4. 测试新增/编辑/删除专报功能

## 总结

本次重构成功将前端界面从 Raycast 风格转换为 Notion Pre-AI 风格，主要变化包括：

- **配色方案**：从深色背景转为浅色背景（白色/浅灰）
- **视觉层次**：从阴影主导转为边框主导
- **圆角设计**：从较大圆角 (8-12px) 转为微妙圆角 (4-6px)
- **阴影效果**：从明显阴影转为微弱阴影
- **交互体验**：保持快速流畅的过渡动画
- **可访问性**：添加 focus-visible 和 aria-label

所有业务逻辑保持完整，后端 API 接口无需修改。
