# 专报管理与展示系统 - 技术架构文档

## 1. 系统架构设计

```mermaid
graph TB
    subgraph 客户端层
        A[用户端浏览器]
        B[管理端浏览器]
    end

    subgraph 前端层
        C[React SPA<br/>用户端]
        D[React SPA<br/>管理端]
    end

    subgraph 后端层
        E[Express API Server]
        F[文件存储服务]
    end

    subgraph 数据层
        G[(SQLite 数据库)]
        H[(本地文件存储<br/>HTML文件)]
    end

    A --> C
    B --> D
    C --> E
    D --> E
    E --> G
    E --> H
```

## 2. 技术选型

### 前端
| 技术 | 版本 | 用途 |
|------|------|------|
| React | 18.x | UI框架 |
| TypeScript | 5.x | 类型安全 |
| Vite | 5.x | 构建工具 |
| TailwindCSS | 3.x | 样式框架 |
| Zustand | 4.x | 状态管理 |
| React Router DOM | 6.x | 路由管理 |
| Lucide React | - | 图标库 |
| Framer Motion | 10.x | 动画库 |
| Plus Jakarta Sans | - | 标题字体 |
| Noto Sans SC | - | 正文字体 |

### 后端
| 技术 | 版本 | 用途 |
|------|------|------|
| Express | 4.x | Web框架 |
| TypeScript | 5.x | 类型安全 |
| sql.js | - | SQLite数据库（纯JS实现） |
| bcryptjs | - | 密码加密（纯JS实现） |
| jsonwebtoken | - | JWT认证 |
| Multer | - | 文件上传 |

## 3. 路由定义

### 前端路由

| 路由 | 页面 | 说明 |
|------|------|------|
| `/` | HomePage | 用户端首页，展示专报内容 |
| `/admin` | AdminLogin | 管理员登录页 |
| `/admin/console` | AdminConsole | 管理控制台（需认证） |
| `*` | NotFound | 404页面 |

### 后端API

| 方法 | 路由 | 说明 | 认证 |
|------|------|------|------|
| POST | `/api/auth/login` | 管理员登录 | 否 |
| POST | `/api/auth/logout` | 管理员登出 | 是 |
| GET | `/api/auth/check` | 检查登录状态 | 是 |
| GET | `/api/reports` | 获取所有专报列表 | 否 |
| GET | `/api/reports/:id` | 获取单个专报详情 | 否 |
| GET | `/api/reports/:id/content` | 获取专报HTML内容 | 否 |
| POST | `/api/reports` | 创建新专报 | 是 |
| PUT | `/api/reports/:id` | 更新专报信息 | 是 |
| DELETE | `/api/reports/:id` | 删除专报 | 是 |

## 4. API 数据结构

### 4.1 专报数据模型

```typescript
interface Report {
  id: number;              // 专报ID
  title: string;           // 专报名称（如"第一期"）
  htmlPath: string;        // HTML文件路径
  videoUrl: string | null; // 视频链接（可为空）
  createdAt: string;       // 创建时间 ISO 8601
  updatedAt: string;       // 更新时间 ISO 8601
}

interface ReportCreate {
  title: string;
  videoUrl?: string;
  htmlContent: string;     // HTML文件内容
}

interface ReportUpdate {
  title?: string;
  videoUrl?: string;
  htmlContent?: string;
}
```

### 4.2 认证数据模型

```typescript
interface LoginRequest {
  username: string;
  password: string;
}

interface LoginResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: {
    id: number;
    username: string;
  };
}

interface AuthUser {
  id: number;
  username: string;
}
```

### 4.3 通用响应格式

```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
```

## 5. 数据库设计

### 5.1 ER图

```mermaid
erDiagram
    REPORTS {
        int id PK
        string title
        string htmlPath
        string videoUrl
        datetime createdAt
        datetime updatedAt
    }
    ADMIN_USERS {
        int id PK
        string username
        string password
        datetime createdAt
    }
```

### 5.2 表结构

#### reports 表

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | INTEGER | PRIMARY KEY, AUTOINCREMENT | 专报ID |
| title | TEXT | NOT NULL | 专报名称 |
| html_path | TEXT | NOT NULL | HTML文件路径 |
| video_url | TEXT | NULLABLE | 视频链接 |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP | 创建时间 |
| updated_at | DATETIME | DEFAULT CURRENT_TIMESTAMP | 更新时间 |

#### admin_users 表

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | INTEGER | PRIMARY KEY, AUTOINCREMENT | 用户ID |
| username | TEXT | NOT NULL, UNIQUE | 用户名 |
| password | TEXT | NOT NULL | 密码（bcryptjs加密） |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP | 创建时间 |

### 5.3 DDL语句

```sql
CREATE TABLE IF NOT EXISTS reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    html_path TEXT NOT NULL,
    video_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS admin_users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## 6. 项目结构

```
ZhuanReport/
├── src/                    # 前端源码
│   ├── components/        # 公共组件
│   │   ├── ui/           # 基础UI组件
│   │   │   ├── Button.tsx      # 渐变按钮
│   │   │   ├── Card.tsx        # 玻璃拟态卡片
│   │   │   ├── Input.tsx       # 深色输入框
│   │   │   ├── Modal.tsx       # 弹窗组件
│   │   │   ├── Tabs.tsx        # 标签切换
│   │   │   └── Badge.tsx       # 渐变标签
│   │   ├── layout/       # 布局组件
│   │   │   ├── GradientBackground.tsx  # 渐变背景
│   │   │   └── Header.tsx              # 顶部导航
│   │   └── report/       # 专报相关组件
│   │       ├── ReportViewer.tsx   # 专报查看器
│   │       └── ReportCard.tsx     # 专报卡片
│   ├── pages/             # 页面组件
│   │   ├── Home.tsx            # 用户端首页
│   │   ├── AdminLogin.tsx      # 管理员登录
│   │   └── AdminConsole.tsx     # 管理控制台
│   ├── hooks/             # 自定义Hooks
│   │   └── useAuth.ts          # 认证Hook
│   ├── stores/            # Zustand状态管理
│   │   ├── authStore.ts        # 认证状态
│   │   └── reportStore.ts      # 专报状态
│   ├── styles/            # 全局样式
│   │   └── globals.css         # 全局CSS
│   ├── lib/               # 工具函数
│   │   ├── api.ts              # API请求封装
│   │   └── utils.ts            # 工具函数
│   ├── App.tsx            # 根组件
│   └── main.tsx           # 入口文件
├── api/                    # 后端源码
│   ├── routes/            # 路由处理
│   │   ├── auth.ts        # 认证路由
│   │   └── reports.ts     # 专报路由
│   ├── db/                # 数据库操作
│   │   └── index.ts       # SQLite初始化
│   ├── middleware/        # 中间件
│   │   └── auth.ts        # JWT认证中间件
│   └── index.ts           # 后端入口
├── public/                # 静态资源
│   └── reports/           # 上传的HTML文件
├── shared/                # 前后端共享类型
│   └── types.ts          # TypeScript类型定义
├── .trae/documents/       # 项目文档
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## 7. 认证与权限

### 7.1 JWT认证流程

```mermaid
sequenceDiagram
    participant C as 客户端
    participant S as 服务端
    participant D as 数据库

    C->>S: POST /api/auth/login {username, password}
    S->>D: 查询用户
    D-->>S: 用户数据
    S->>S: bcryptjs验证密码
    S->>S: 生成JWT Token
    S-->>C: {success: true, token: "xxx"}
    C->>C: 存储Token到localStorage

    Note over C,S: 后续请求携带Token
    C->>S: GET /api/reports (Header: Authorization: Bearer xxx)
    S->>S: 验证Token
    S->>D: 查询数据
    D-->>S: 数据
    S-->>C: 返回数据
```

### 7.2 权限控制
- 用户端路由：无需认证，公开访问
- 管理端路由：需要JWT Token认证
- API拦截器：自动携带Token发送请求

## 8. 文件存储

### 8.1 存储策略
- HTML文件存储在 `public/reports/` 目录
- 文件命名格式：`report_{id}_{timestamp}.html`
- 上传时验证文件类型（仅允许.html）
- 文件大小限制：10MB

### 8.2 文件上传流程

```mermaid
sequenceDiagram
    participant C as 客户端
    participant S as 服务端
    participant F as 文件系统

    C->>S: POST /api/reports (FormData: htmlContent, title, videoUrl)
    S->>S: 验证Token
    S->>S: 验证文件类型和大小
    S->>F: 保存HTML文件
    F-->>S: 文件路径
    S->>S: 写入数据库
    S-->>C: {success: true, data: Report}
```

## 9. UI组件设计

### 9.1 基础组件

#### Button 组件
```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
  onClick?: () => void;
}
```

**样式规范**：
- primary：渐变背景 `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`
- secondary：透明背景 + 白色边框
- ghost：透明背景 + 无边框
- hover：发光效果 `box-shadow: 0 0 20px rgba(102, 126, 234, 0.5)`

#### Card 组件
```typescript
interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;  // 是否启用悬停效果
}
```

**样式规范**：
- 背景：`rgba(255, 255, 255, 0.05)`
- 边框：`1px solid rgba(255, 255, 255, 0.1)`
- 模糊：`backdrop-filter: blur(12px)`
- 圆角：`16px`
- hover：`transform: translateY(-4px)` + 边框发光

#### Input 组件
```typescript
interface InputProps {
  type?: 'text' | 'password' | 'email';
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  icon?: React.ReactNode;
}
```

**样式规范**：
- 背景：`rgba(255, 255, 255, 0.05)`
- 边框：`1px solid rgba(255, 255, 255, 0.1)`
- focus：边框变为渐变色
- error：边框变为红色

#### Modal 组件
```typescript
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}
```

**样式规范**：
- 遮罩：`rgba(0, 0, 0, 0.7)`
- 内容：玻璃拟态卡片
- 动画：`scale(0.95→1)` + `fade-in`

#### Tabs 组件
```typescript
interface TabsProps {
  tabs: { id: string; label: string }[];
  activeTab: string;
  onChange: (id: string) => void;
}
```

**样式规范**：
- 未选中：透明背景 + 白色边框
- 选中：渐变背景
- 动画：下划线滑动

### 9.2 布局组件

#### GradientBackground 组件
```typescript
interface GradientBackgroundProps {
  children: React.ReactNode;
}
```

**样式规范**：
- 背景：`linear-gradient(135deg, #0f0a1f 0%, #0a1628 100%)`
- 最小高度：`min-height: 100vh`

#### Header 组件
```typescript
interface HeaderProps {
  title: string;
  showLogout?: boolean;
  onLogout?: () => void;
}
```

**样式规范**：
- 背景：`rgba(255, 255, 255, 0.05)`
- 边框底部：`1px solid rgba(255, 255, 255, 0.1)`
- 高度：`64px`

## 10. 样式规范

### 10.1 Tailwind配置

```javascript
// tailwind.config.js
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#0f0a1f',
          'bg-secondary': '#0a1628',
          card: 'rgba(255, 255, 255, 0.05)',
          border: 'rgba(255, 255, 255, 0.1)',
        },
        text: {
          primary: '#ffffff',
          secondary: '#a0aec0',
          muted: '#e2e8f0',
        },
        gradient: {
          primary: {
            from: '#667eea',
            to: '#764ba2',
          },
          secondary: {
            from: '#00d4ff',
            to: '#7c3aed',
          },
          accent: {
            from: '#f093fb',
            to: '#f5576c',
          },
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Noto Sans SC', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'sans-serif'],
        body: ['Noto Sans SC', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #00d4ff 0%, #7c3aed 100%)',
        'gradient-accent': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'gradient-dark': 'linear-gradient(135deg, #0f0a1f 0%, #0a1628 100%)',
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(102, 126, 234, 0.5)',
        'glow-lg': '0 0 40px rgba(102, 126, 234, 0.4)',
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(102, 126, 234, 0.3)' },
          '100%': { boxShadow: '0 0 30px rgba(102, 126, 234, 0.6)' },
        },
      },
    },
  },
  plugins: [],
}
```

### 10.2 全局CSS

```css
/* src/styles/globals.css */

/* 字体导入 */
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;700&display=swap');

/* 基础样式 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Noto Sans SC', 'Plus Jakarta Sans', sans-serif;
  background: linear-gradient(135deg, #0f0a1f 0%, #0a1628 100%);
  color: #e2e8f0;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* 滚动条样式 */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
}

::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.3);
}

/* 选择文本样式 */
::selection {
  background: rgba(102, 126, 234, 0.3);
  color: #ffffff;
}

/* 玻璃拟态卡片 */
.glass-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 16px;
}

/* 渐变文字 */
.gradient-text {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* 渐变按钮 */
.gradient-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 12px;
  padding: 12px 24px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.gradient-btn:hover {
  box-shadow: 0 0 20px rgba(102, 126, 234, 0.5);
  transform: translateY(-2px);
}

/* 发光效果 */
.glow {
  box-shadow: 0 0 20px rgba(102, 126, 234, 0.5);
}

.glow-hover:hover {
  box-shadow: 0 0 30px rgba(102, 126, 234, 0.6);
}
```

### 10.3 CSS变量

```css
:root {
  /* 背景色 */
  --bg-dark: #0f0a1f;
  --bg-dark-secondary: #0a1628;
  --bg-card: rgba(255, 255, 255, 0.05);
  
  /* 边框色 */
  --border-color: rgba(255, 255, 255, 0.1);
  --border-hover: rgba(255, 255, 255, 0.2);
  
  /* 文字色 */
  --text-primary: #ffffff;
  --text-secondary: #a0aec0;
  --text-muted: #e2e8f0;
  
  /* 渐变色 */
  --gradient-primary: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --gradient-secondary: linear-gradient(135deg, #00d4ff 0%, #7c3aed 100%);
  --gradient-accent: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  --gradient-dark: linear-gradient(135deg, #0f0a1f 0%, #0a1628 100%);
  
  /* 阴影 */
  --shadow-glow: 0 0 20px rgba(102, 126, 234, 0.5);
  --shadow-card: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  
  /* 圆角 */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  
  /* 过渡 */
  --transition-fast: 150ms ease;
  --transition-normal: 200ms ease;
  --transition-slow: 300ms ease;
}
```

## 11. 动画规范

### 11.1 页面过渡动画

```typescript
// 使用 Framer Motion
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
};

const pageTransition = {
  duration: 0.3,
  ease: 'easeOut'
};
```

### 11.2 卡片动画

```typescript
const cardVariants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  hover: { 
    y: -4, 
    boxShadow: '0 0 30px rgba(102, 126, 234, 0.4)',
    borderColor: 'rgba(102, 126, 234, 0.5)'
  }
};
```

### 11.3 按钮动画

```typescript
const buttonVariants = {
  hover: { 
    scale: 1.02,
    boxShadow: '0 0 25px rgba(102, 126, 234, 0.6)'
  },
  tap: { scale: 0.98 }
};
```

## 12. 性能优化

### 12.1 前端优化
- 使用 React.lazy 进行路由级代码分割
- 图片使用懒加载
- 使用 useMemo/useCallback 优化渲染
- 使用虚拟列表处理大量数据

### 12.2 后端优化
- 静态资源缓存
- API 响应压缩
- 数据库查询优化

## 13. 安全措施

### 13.1 前端安全
- XSS 防护：使用 React 自动转义
- CSRF 防护：Token 验证
- 敏感信息不存储在 localStorage

### 13.2 后端安全
- 密码使用 bcryptjs 加密
- JWT Token 设置过期时间
- 文件上传类型验证
- SQL 注入防护：使用参数化查询