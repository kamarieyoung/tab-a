# 使用示例

本文档提供了在不同项目中使用 `@fengziqiao/tab-components` 的详细示例。

## 目录

- [基本安装](#基本安装)
- [React 项目](#react-项目)
- [Next.js 项目](#nextjs-项目)
- [TypeScript 项目](#typescript-项目)
- [样式定制](#样式定制)

## 基本安装

```bash
npm install @fengziqiao/tab-components
```

## React 项目

### Create React App

```tsx
// src/App.tsx
import React from "react";
import { TabA, TabB } from "@fengziqiao/tab-components";
import "./App.css";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>使用 Tab Components</h1>
        <TabA />
        <TabB />
      </header>
    </div>
  );
}

export default App;
```

### Vite + React

```tsx
// src/App.tsx
import { TabA, TabB } from "@fengziqiao/tab-components";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>我的应用</h1>
      <div style={{ marginTop: "20px" }}>
        <TabA />
      </div>
      <div style={{ marginTop: "20px" }}>
        <TabB />
      </div>
    </div>
  );
}

export default App;
```

## Next.js 项目

### App Router (推荐)

由于 TabA 和 TabB 使用了 React Hooks（`useState`），它们需要在客户端组件中使用。

```tsx
// app/page.tsx
"use client";

import { TabA, TabB } from "@fengziqiao/tab-components";

export default function HomePage() {
  return (
    <main style={{ padding: "2rem" }}>
      <h1>欢迎使用 Tab Components</h1>
      <section style={{ marginTop: "2rem" }}>
        <h2>TabA 组件</h2>
        <TabA />
      </section>
      <section style={{ marginTop: "2rem" }}>
        <h2>TabB 组件</h2>
        <TabB />
      </section>
    </main>
  );
}
```

### Pages Router

```tsx
// pages/index.tsx
import type { NextPage } from "next";
import { TabA, TabB } from "@fengziqiao/tab-components";

const Home: NextPage = () => {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>Next.js 页面</h1>
      <TabA />
      <TabB />
    </div>
  );
};

export default Home;
```

## TypeScript 项目

组件库已包含完整的 TypeScript 类型定义，无需额外配置。

```tsx
// components/MyTabs.tsx
import React from "react";
import { TabA, TabB } from "@fengziqiao/tab-components";

interface MyTabsProps {
  showTabA?: boolean;
  showTabB?: boolean;
}

export const MyTabs: React.FC<MyTabsProps> = ({
  showTabA = true,
  showTabB = true,
}) => {
  return (
    <div>
      {showTabA && <TabA />}
      {showTabB && <TabB />}
    </div>
  );
};
```

## 样式定制

组件使用内联样式，您可以通过 CSS 类名或全局样式来自定义外观。

### 使用 CSS Modules

```tsx
// components/TabWrapper.tsx
import { TabA, TabB } from "@fengziqiao/tab-components";
import styles from "./TabWrapper.module.css";

export function TabWrapper() {
  return (
    <div className={styles.container}>
      <div className={styles.tab}>
        <TabA />
      </div>
      <div className={styles.tab}>
        <TabB />
      </div>
    </div>
  );
}
```

```css
/* components/TabWrapper.module.css */
.container {
  display: flex;
  gap: 20px;
  padding: 20px;
}

.tab {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 16px;
}
```

### 使用 Tailwind CSS

```tsx
import { TabA, TabB } from "@fengziqiao/tab-components";

export function TabContainer() {
  return (
    <div className="flex flex-col gap-4 p-6">
      <div className="border rounded-lg p-4">
        <TabA />
      </div>
      <div className="border rounded-lg p-4">
        <TabB />
      </div>
    </div>
  );
}
```

## 完整示例

### 示例 1: 简单的标签页布局

```tsx
import { useState } from "react";
import { TabA, TabB } from "@fengziqiao/tab-components";

function TabLayout() {
  const [activeTab, setActiveTab] = useState<"a" | "b">("a");

  return (
    <div>
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <button
          onClick={() => setActiveTab("a")}
          style={{
            padding: "10px 20px",
            backgroundColor: activeTab === "a" ? "#0070f3" : "#f0f0f0",
            color: activeTab === "a" ? "white" : "black",
            border: "none",
            cursor: "pointer",
          }}
        >
          Tab A
        </button>
        <button
          onClick={() => setActiveTab("b")}
          style={{
            padding: "10px 20px",
            backgroundColor: activeTab === "b" ? "#0070f3" : "#f0f0f0",
            color: activeTab === "b" ? "white" : "black",
            border: "none",
            cursor: "pointer",
          }}
        >
          Tab B
        </button>
      </div>
      <div>
        {activeTab === "a" && <TabA />}
        {activeTab === "b" && <TabB />}
      </div>
    </div>
  );
}

export default TabLayout;
```

### 示例 2: 在表单中使用

```tsx
import { TabA, TabB } from "@fengziqiao/tab-components";

function MyForm() {
  return (
    <form>
      <h2>表单标题</h2>
      <div>
        <label>TabA 组件：</label>
        <TabA />
      </div>
      <div>
        <label>TabB 组件：</label>
        <TabB />
      </div>
      <button type="submit">提交</button>
    </form>
  );
}
```

## 常见问题

### Q: 组件在 Next.js 中不显示？

A: 确保在使用组件的文件中添加 `'use client'` 指令，因为组件使用了 React Hooks。

### Q: TypeScript 类型错误？

A: 确保已安装 `@types/react` 和 `@types/react-dom`。

### Q: 如何自定义组件样式？

A: 组件使用内联样式，您可以通过包装 div 和 CSS 类来控制布局和外观。

## 更多信息

- [npm 包页面](https://www.npmjs.com/package/@fengziqiao/tab-components)
- [GitHub 仓库](https://github.com/your-username/tab-a) (如果有)
