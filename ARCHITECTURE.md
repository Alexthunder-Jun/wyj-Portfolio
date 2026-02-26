# 项目架构文档

个人作品集网站 — 基于 Next.js 16 (App Router) + TypeScript + Tailwind CSS v4，静态导出部署到 GitHub Pages。

## 技术栈

| 类别 | 技术 | 版本 |
|------|------|------|
| 框架 | Next.js (App Router) | 16.1.6 |
| 语言 | TypeScript | ^5 |
| UI 样式 | Tailwind CSS | v4 (通过 `@import "tailwindcss"` 在 CSS 中配置，无 tailwind.config 文件) |
| 图标 | lucide-react | ^0.575.0 |
| 部署 | GitHub Pages | 静态导出 (`output: "export"`) |

## 目录结构

```
pro225/
├── data/                          # 【数据层】JSON 配置文件，修改内容只需编辑这里
│   ├── profile.json               #   个人信息：姓名、简介、头像、社交链接、自我介绍
│   ├── projects.json              #   作品集列表：标题、描述、图标(emoji)、star数、链接、标签
│   └── videos.json                #   视频列表：标题、描述、缩略图路径、外链、平台
├── public/images/                 # 静态资源：头像(avatar.jpg)、视频缩略图等
├── src/
│   ├── types/index.ts             # 【类型定义】Profile, SocialLink, Project, Video
│   ├── components/                # 【组件层】所有 UI 组件
│   │   ├── Sidebar.tsx            #   侧栏容器（client），含桌面固定侧栏 + 移动端汉堡菜单
│   │   ├── ProfileCard.tsx        #   头像 + 姓名 + 简介（client，处理图片 fallback）
│   │   ├── SocialLinks.tsx        #   社交媒体图标行（server）
│   │   ├── NavMenu.tsx            #   导航菜单（client，usePathname 高亮当前页）
│   │   ├── IntroSection.tsx       #   个人介绍列表（server，支持 **粗体** 语法）
│   │   ├── ProjectCard.tsx        #   项目卡片（server）
│   │   └── VideoCard.tsx          #   视频卡片（client，处理图片 fallback）
│   └── app/                       # 【页面层】Next.js App Router 路由
│       ├── layout.tsx             #   根布局：Sidebar + <main> 内容区
│       ├── globals.css            #   全局样式 + Tailwind v4 @theme 配置
│       ├── page.tsx               #   / 主页：IntroSection + ProjectCard 网格 + VideoCard 网格
│       ├── projects/page.tsx      #   /projects 项目页：横向列表，含标签和描述
│       ├── videos/page.tsx        #   /videos 视频页：VideoCard 网格
│       └── guestbook/page.tsx     #   /guestbook 留言页：Giscus 评论（client，需配置 GitHub repo）
├── .github/workflows/deploy.yml   # GitHub Actions 自动部署
├── next.config.ts                 # 静态导出配置 (output: "export", images.unoptimized: true)
└── tsconfig.json                  # paths: { "@/*": ["./src/*"] }
```

## 页面布局

```
┌─────────────────────────────────────────────────┐
│  桌面端 (lg+)                                    │
│  ┌──────────┐  ┌─────────────────────────────┐  │
│  │ Sidebar   │  │ <main> 内容区                │  │
│  │ (fixed)   │  │  max-w-4xl, 居中             │  │
│  │ w-72      │  │  children 由路由决定          │  │
│  │           │  │                              │  │
│  └──────────┘  └─────────────────────────────┘  │
│                                                  │
│  移动端 (<lg)                                    │
│  ┌──────────────────────────────────────────┐   │
│  │ 顶部栏 h-14 (名字 + 汉堡按钮)             │   │
│  ├──────────────────────────────────────────┤   │
│  │ 内容区 (pt-14 为顶部栏留空间)              │   │
│  └──────────────────────────────────────────┘   │
│  侧栏点击汉堡按钮后从左侧滑入 (w-72, z-40)      │
└─────────────────────────────────────────────────┘
```

layout.tsx 中的关键布局代码: `<main className="pt-14 lg:pt-0 lg:pl-72">`

## TypeScript 类型接口

```typescript
// src/types/index.ts

interface Profile {
  name: string;          // 显示姓名
  title: string;         // 副标题/简介
  avatar: string;        // 头像路径 (public/ 下)
  intro: string[];       // 自我介绍条目, 支持 **粗体** 标记
  social: SocialLink[];  // 社交媒体链接列表
}

interface SocialLink {
  platform: "linkedin" | "scholar" | "github" | "twitter";
  url: string;
  label: string;         // 无障碍标签
}

interface Project {
  id: string;            // 唯一标识
  title: string;
  description: string;
  icon: string;          // emoji 字符
  stars: number;         // >=1000 自动格式化为 X.Xk
  link: string;          // 外链
  tags: string[];        // 技术标签
}

interface Video {
  id: string;
  title: string;
  description: string;
  thumbnail: string;     // 缩略图路径 (public/ 下)
  url: string;           // 外链
  platform: string;      // youtube / bilibili 等
}
```

## 组件依赖关系

```
layout.tsx
├── Sidebar (client, props: Profile)
│   ├── ProfileCard (client, props: name, title, avatar)
│   ├── SocialLinks (server, props: SocialLink[])
│   └── NavMenu (client, props: onItemClick?)
└── <main>{children}</main>

page.tsx (主页)
├── IntroSection (server, props: string[])
├── ProjectCard (server, props: Project)  ×N
└── VideoCard (client, props: Video)  ×N
```

## 路由表

| 路径 | 文件 | 渲染模式 | 说明 |
|------|------|----------|------|
| `/` | `src/app/page.tsx` | Static (server) | 个人介绍 + 作品集 + 视频 |
| `/projects` | `src/app/projects/page.tsx` | Static (server) | 项目详细列表 |
| `/videos` | `src/app/videos/page.tsx` | Static (server) | 视频网格 |
| `/guestbook` | `src/app/guestbook/page.tsx` | Client | Giscus 评论系统 |

## 数据流

所有页面数据从 `data/*.json` 在构建时静态导入，无运行时 API 调用:

```
data/*.json → import in page/layout (server component) → 作为 props 传递给组件 → 静态 HTML 输出到 out/
```

JSON 文件通过 `import xxxData from "../../data/xxx.json"` 导入，再用 `as Type` 断言类型。

## 常用命令

```bash
npm run dev     # 启动开发服务器 http://localhost:3000
npm run build   # 构建静态站点，输出到 out/
npm run lint    # ESLint 检查
```

## 施工注意事项

1. **添加新页面**: 在 `src/app/<route>/page.tsx` 创建文件，并在 `src/components/NavMenu.tsx` 的 `navItems` 数组中注册路由
2. **修改内容数据**: 只需编辑 `data/*.json`，类型定义在 `src/types/index.ts`，两边需保持一致
3. **添加新组件**: 放在 `src/components/`，需要浏览器交互的组件必须加 `"use client"` 指令
4. **图片资源**: 放在 `public/images/` 下，代码中用 `/images/filename` 引用
5. **样式**: 使用 Tailwind CSS v4 utility classes，全局主题变量在 `src/app/globals.css` 的 `@theme inline` 中定义
6. **部署 basePath**: 若 GitHub Pages 仓库名非根域名，需在 `next.config.ts` 中取消注释并设置 `basePath`
7. **留言功能**: `guestbook/page.tsx` 中的 Giscus 配置项 (data-repo, data-repo-id 等) 需替换为实际值，可到 https://giscus.app/zh-CN 生成
