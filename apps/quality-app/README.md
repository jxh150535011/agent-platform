# Quality Monitoring Micro Application

## 项目简介

质量监控微应用，用于监控系统的质量指标，包括数据大盘、错误治理、自动化测试等功能。

## 启动模式

本项目支持两种启动模式：

### 1. dev 模式（默认）

```bash
pnpm dev
```

- **用途**：作为微前端子应用被主应用加载
- **特性**：
  - `eager` 设置为 `false`，表示按需加载
  - 作为远程模块暴露给主应用
  - 运行在 `http://localhost:8001`

### 2. start 模式

```bash
pnpm start
```

- **用途**：单独运行子应用，用于开发和测试
- **特性**：
  - `eager` 设置为 `true`，表示直接加载所有依赖
  - 可以独立访问，不需要主应用
  - 运行在 `http://localhost:8001`

## 项目结构

```
├── src/
│   ├── pages/              # 页面组件
│   │   ├── automated-tests/  # 自动化测试页面
│   │   ├── dashboard/        # 仪表板页面
│   │   ├── data-dashboard/   # 数据大盘页面
│   │   ├── error-management/ # 错误治理页面
│   │   └── js-errors/        # JS 错误监控页面
│   ├── app.tsx             # 应用入口组件
│   └── main.tsx            # 应用启动文件
├── index.html              # HTML 模板
├── package.json            # 项目配置
├── rsbuild.config.ts       # 构建配置
└── README.md               # 项目说明
```

## 路由配置

应用支持以下路由：

- `/quality` - 质量监控模块根路径
- `/quality/dashboard` - 质量监控仪表板
- `/quality/data-dashboard` - 数据大盘
- `/quality/error-management` - 错误治理
- `/quality/automated-tests` - 自动化测试
- `/quality/js-errors` - JS 错误监控

## 模块联邦配置

本项目使用 Module Federation 2.0 实现微前端架构：

- **名称**：qualityApp
- **暴露模块**：
  - `./data-dashboard` - 数据大盘页面
  - `./error-management` - 错误治理页面
  - `./automated-tests` - 自动化测试页面
- **共享依赖**：
  - react
  - react-dom

## 构建和部署

### 构建

```bash
pnpm build
```

构建产物将生成在 `dist` 目录中。

### 预览

```bash
pnpm preview
```

启动预览服务器，访问构建后的应用。
