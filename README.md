# Agent Platform

## 项目概述

这是一个完全由AI编写的agent平台，采用pnpm monorepo架构，包含以下组件：

- **Web BFF服务**：使用Bun + Elysia构建
- **Web应用**：使用Umi + Antd5构建，支持多微应用架构
- **共享工具包**：提供跨项目的通用工具函数

## 技术栈

- **包管理**：pnpm
- **BFF服务**：Bun + Elysia
- **Web框架**：React
- **UI组件**：Antd5
- **构建工具**：rsbuild
- **微前端架构**：Module Federation

## 技术文档

- **Module Federation 文档**：[https://rspack.rs/zh/guide/features/module-federation](https://rspack.rs/zh/guide/features/module-federation)

## 项目结构

```
agent-platform/
├── .npmrc                  # npm配置文件
├── .gitignore              # git忽略文件
├── .trae/                  # AI规范文件目录
│   ├── rules/              # 规则文件目录
│   │   ├── business_logic_rules.md    # 业务逻辑管理规则
│   │   ├── module_dependencies_rules.md # 模块依赖规则
│   │   └── project_rules.md           # 项目总体规则
│   └── config.json         # 默认规则配置
├── apps/
│   ├── bff/                # BFF服务
│   │   ├── package.json    # BFF依赖配置
│   │   └── src/
│   │       └── index.ts    # BFF服务入口
│   ├── web/                # Web主应用
│   │   ├── .umirc.ts       # Umi配置
│   │   ├── package.json    # Web依赖配置
│   │   └── src/
│   │       ├── app.tsx     # 应用入口
│   │       └── pages/
│   │           ├── index.tsx # 首页
│   │           └── quality/  # 质量监控微应用容器
│   │               └── index.tsx # 微应用容器页面
│   └── quality/            # 质量监控微应用
│       ├── .umirc.ts       # Umi配置
│       ├── package.json    # 质量微应用依赖配置
│       └── src/
│           ├── app.tsx     # 微应用入口
│           └── pages/
│               ├── index.tsx         # 微应用首页
│               ├── monitoring.tsx    # 系统监控页面
│               ├── js-errors.tsx     # JS错误监控页面
│               └── business-logic.tsx # 业务逻辑管理页面
├── packages/
│   └── shared/             # 共享工具包
│       ├── package.json    # 共享包依赖配置
│       ├── tsconfig.json   # TypeScript配置
│       └── src/
│           ├── index.ts    # 共享工具代码
│           ├── business-logic.ts # 业务逻辑存储模块
│           └── types.d.ts  # 类型定义文件
├── package.json            # 根项目配置
├── pnpm-lock.yaml          # 依赖锁文件
└── pnpm-workspace.yaml     # 工作空间配置
```

## 安装步骤

1. **确保已安装pnpm**
   ```bash
   npm install -g pnpm
   ```

2. **安装项目依赖**
   ```bash
   pnpm install
   ```

## 启动步骤

### 1. 启动BFF服务

```bash
pnpm dev:bff
```

BFF服务将运行在 `http://localhost:3000`

### 2. 启动质量监控微应用

```bash
pnpm --filter quality-app dev
```

质量监控微应用将运行在 `http://localhost:8001`

### 3. 启动Web主应用

```bash
pnpm dev:web
```

Web主应用将运行在 `http://localhost:8000`

## 微前端架构说明

本项目采用Umi的微前端方案（基于qiankun），将质量监控模块抽离为独立的微应用：

1. **Web主应用**：作为微前端宿主应用，负责加载和管理各个微应用
2. **质量监控微应用**：作为独立的微应用，包含系统监控、JS错误监控和业务逻辑管理功能

### 微应用通信

- 主应用通过路由变化通知微应用
- 微应用通过localStorage共享业务逻辑数据
- 微应用间通过shared-utils包共享工具函数

### 微应用配置

- 主应用在 `.umirc.ts` 中配置qiankun master
- 微应用在 `app.tsx` 中导出qiankun生命周期函数
- 微应用在 `.umirc.ts` 中配置mf（Module Federation）

## 构建步骤

### 构建所有项目

```bash
pnpm build
```

### 单独构建BFF服务

```bash
pnpm build:bff
```

### 单独构建Web应用

```bash
pnpm build:web
```

### 单独构建共享工具包

```bash
pnpm build:shared
```

## 接口配置

Web应用通过Umi的代理配置连接到BFF服务：

```typescript
// .umirc.ts
proxy: {
  '/api': {
    target: 'http://localhost:3000',
    changeOrigin: true,
  },
},
```

## AI规范

项目包含 `.trae/config.json` 文件，定义了AI编写代码的默认规则，包括：

- 代码质量规则
- 安全规则
- AI指南规则

## 质量监控子应用

Web应用包含一个质量监控子应用，提供以下功能：

1. **系统监控**：监控各个服务的运行状态、响应时间和错误率
2. **JS Errors**：监控和管理线上脚本错误
3. **业务逻辑管理**：管理和维护系统的业务逻辑

### 业务逻辑管理

系统会在首次运行时自动初始化默认的业务逻辑（组织结构）。业务逻辑存储在浏览器的localStorage中，每次应用启动时都会加载。

当业务逻辑发生变化时，需要在"业务逻辑管理"页面中进行更新和保存。

## 注意事项

- 确保BFF服务先于Web应用启动
- 如需修改API接口地址，可在 `packages/shared/src/index.ts` 中修改 `API_HOST` 常量
- 开发环境下，Web应用通过代理访问BFF服务；生产环境下，需根据实际部署情况配置接口地址
- 业务逻辑存储在浏览器localStorage中，仅适用于开发和测试环境；生产环境建议使用服务器端存储