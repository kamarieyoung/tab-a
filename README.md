# Tab Components 组件库

包含 TabA 和 TabB 两个 React 组件的组件库。

## 组件说明

- **TabA**: 一个带有计数功能的按钮组件
- **TabB**: 一个简单的展示组件

## 本地开发

运行开发服务器：

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看效果。

## 构建组件库

构建用于发布的组件库：

```bash
npm run build:lib
```

构建输出位于 `dist/` 目录。

## 发布到私有 npm 仓库

详细的发布指南请参考 [PUBLISH.md](./PUBLISH.md) 文件。

快速发布步骤：

1. 配置 `.npmrc` 文件，设置私有仓库地址
2. 构建组件库：`npm run build:lib`
3. 发布：`npm publish`

## 在其他项目中使用

### 安装

```bash
npm install @fengziqiao/tab-components
```

或者使用 yarn：

```bash
yarn add @fengziqiao/tab-components
```

或者使用 pnpm：

```bash
pnpm add @fengziqiao/tab-components
```

### 基本使用

#### 在 React 项目中使用

```tsx
import React from "react";
import { TabA, TabB } from "@fengziqiao/tab-components";

function App() {
  return (
    <div>
      <h1>我的应用</h1>
      <TabA />
      <TabB />
    </div>
  );
}

export default App;
```

#### 在 Next.js 项目中使用

**App Router (app 目录)**：

```tsx
// app/page.tsx
"use client"; // TabA 和 TabB 是客户端组件

import { TabA, TabB } from "@fengziqiao/tab-components";

export default function Home() {
  return (
    <div>
      <TabA />
      <TabB />
    </div>
  );
}
```

**Pages Router (pages 目录)**：

```tsx
// pages/index.tsx
import { TabA, TabB } from "@fengziqiao/tab-components";

export default function Home() {
  return (
    <div>
      <TabA />
      <TabB />
    </div>
  );
}
```

### 单独使用组件

```tsx
import { TabA } from "@fengziqiao/tab-components";

function MyComponent() {
  return (
    <div>
      <TabA />
    </div>
  );
}
```

### 组件说明

#### TabA

一个带有计数功能的交互式按钮组件。每次点击按钮，计数会增加。

```tsx
import { TabA } from "@fengziqiao/tab-components";

<TabA />;
```

#### TabB

一个简单的展示组件。

```tsx
import { TabB } from "@fengziqiao/tab-components";

<TabB />;
```

### 依赖要求

- React >= 18.0.0 或 >= 19.0.0
- React DOM >= 18.0.0 或 >= 19.0.0

这些依赖会自动作为 peerDependencies 安装。
