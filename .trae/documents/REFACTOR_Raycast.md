# 前端项目 Raycast 风格重构文档

## 概述

本文档记录了将专报管理与展示系统前端从原有风格重构为 Raycast 风格的完整过程。重构保持了原有的业务逻辑不变，仅对视觉样式进行了全面升级。

## 设计规范参考

参照 Raycast（Modern Tool / Builder SaaS）设计风格，核心特点：

| 特性 | 说明 |
|------|------|
| **配色方案** | 深色背景 (#0d0d0d)，中性灰色层次，蓝色主色调 (#61afef) |
| **圆角** | 小到中等圆角 (8px-12px) |
| **阴影** | 柔和的深色阴影，营造层次感 |
| **字体** | SF Pro 系列字体，清晰可读 |
| **间距** | 紧凑的间距设计 |
| **动效** | 快速、流畅的过渡动画 (150-200ms) |

## 重构内容

### 1. Tailwind 配置更新 (`tailwind.config.js`)

**新增 Raycast 主题色板：**
- `raycast.bg`: #0d0d0d - 主背景色
- `raycast.surface`: #1a1a1a - 卡片/表面背景
- `raycast.surfaceHover`: #252525 - 悬停状态
- `raycast.border`: #2a2a2a - 边框颜色
- `raycast.borderHover`: #3a3a3a - 边框悬停
- `raycast.text`: #ffffff - 主文字
- `raycast.textSecondary`: #888888 - 次要文字
- `raycast.textMuted`: #666666 - 禁用/占位文字
- `raycast.accent`: #61afef - 主强调色（蓝色）
- `raycast.accentHover`: #7ab8f5 - 强调色悬停
- `raycast.success`: #98c379 - 成功状态
- `raycast.warning`: #e5c07b - 警告状态
- `raycast.danger`: #e06c75 - 危险状态
- `raycast.purple`: #c678dd - 紫色强调

**更新动画配置：**
- 缩短过渡时间至 150-200ms
- 新增 `slide-down`, `slide-left`, `scale-in` 动画

### 2. 全局样式更新 (`src/index.css`)

- 设置默认字体为 SF Pro 系列
- 优化滚动条样式（深色主题适配）
- 设置基础背景色为 `#0d0d0d`
- 优化文字选中样式

### 3. UI 组件重构

#### Button 组件 (`src/components/ui/Button.tsx`)
- 使用 Raycast 配色方案
- 调整圆角为 8px
- 优化悬停/点击动效
- 添加 focus 状态（符合可访问性规范）

#### Card 组件 (`src/components/ui/Card.tsx`)
- 使用 Raycast 背景和边框颜色
- 调整圆角为 12px
- 优化阴影效果（柔和深色阴影）
- 悬停状态微动画（y轴 -1px）

#### Input 组件 (`src/components/ui/Input.tsx`)
- 使用 Raycast 配色方案
- 调整圆角为 8px
- 优化 focus 状态样式

#### Tabs 组件 (`src/components/ui/Tabs.tsx`)
- 使用 Raycast 配色方案
- 调整圆角为 8px
- 优化间距和尺寸

#### Modal 组件 (`src/components/ui/Modal.tsx`)
- 使用 Raycast 配色方案
- 调整圆角为 12px
- 优化阴影效果
- 添加 `aria-label` 提高可访问性

### 4. 页面组件重构

#### Home 页面 (`src/pages/Home.tsx`)
- 更新整体布局为 Raycast 风格
- 导航栏改为固定定位，带毛玻璃效果
- 添加搜索框
- 优化视频悬浮按钮样式
- 调整间距和尺寸

#### AdminLogin 页面 (`src/pages/AdminLogin.tsx`)
- 更新登录卡片样式
- 优化表单布局
- 添加加载动画

#### AdminConsole 页面 (`src/pages/AdminConsole.tsx`)
- 更新整体布局
- 优化卡片网格布局
- 调整按钮和表单样式

## 技术改进

### 可访问性提升
- 所有图标按钮添加 `aria-label`
- 按钮添加 `focus` 状态
- 使用语义化 HTML

### 性能优化
- 动画仅使用 `transform` 和 `opacity`（合成器友好）
- 缩短动画时间（150-200ms）
- 移除不必要的样式计算

### 代码质量
- 移除未使用的变量和导入
- 统一样式类命名规范
- 优化组件结构

## 文件变更清单

| 文件路径 | 变更类型 | 说明 |
|----------|----------|------|
| `tailwind.config.js` | 修改 | 新增 Raycast 主题配置 |
| `src/index.css` | 修改 | 更新全局样式 |
| `src/components/ui/Button.tsx` | 修改 | Raycast 风格按钮 |
| `src/components/ui/Card.tsx` | 修改 | Raycast 风格卡片 |
| `src/components/ui/Input.tsx` | 修改 | Raycast 风格输入框 |
| `src/components/ui/Tabs.tsx` | 修改 | Raycast 风格标签页 |
| `src/components/ui/Modal.tsx` | 修改 | Raycast 风格弹窗 |
| `src/pages/Home.tsx` | 修改 | 首页 Raycast 风格重构 |
| `src/pages/AdminLogin.tsx` | 修改 | 登录页 Raycast 风格重构 |
| `src/pages/AdminConsole.tsx` | 修改 | 控制台 Raycast 风格重构 |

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

本次重构成功将前端界面从原有风格转换为 Raycast 风格，主要变化包括：

- 配色方案：从紫色渐变主题转为蓝色主调的深色主题
- 视觉层次：通过阴影和边框营造清晰的层级关系
- 交互体验：更快的过渡动画，更细腻的悬停反馈
- 可访问性：添加 aria-label 和 focus 状态

所有业务逻辑保持完整，后端 API 接口无需修改。
