# 发布到私有 npm 仓库指南

## 前置准备

1. **安装依赖**

   ```bash
   npm install
   ```

2. **配置私有 npm 仓库**

   编辑 `.npmrc` 文件，配置您的私有 npm 仓库地址：

   ```ini
   # 示例：使用 scope 配置
   @your-scope:registry=https://npm.your-company.com/
   //npm.your-company.com/:_authToken=${NPM_TOKEN}

   # 或者：配置全局 registry
   registry=https://npm.your-company.com/
   //npm.your-company.com/:_authToken=${NPM_TOKEN}
   ```

3. **设置认证令牌（如果需要）**

   - 方式一：使用环境变量

     ```bash
     export NPM_TOKEN=your-auth-token
     ```

   - 方式二：直接在 `.npmrc` 中配置（不推荐，安全性较低）
     ```ini
     //npm.your-company.com/:_authToken=your-auth-token
     ```

4. **更新 package.json**

   - 修改 `name` 字段为您的 scope 包名（例如：`@your-scope/tab-components`）
   - 确保 `version` 字段正确
   - 检查 `files` 字段包含需要发布的文件

## 构建组件库

```bash
npm run build:lib
```

这将使用 tsup 构建组件库，生成的文件位于 `dist/` 目录：

- `dist/index.js` - CommonJS 格式
- `dist/index.js` - ESM 格式（tsup 配置了双格式输出）
- `dist/index.d.ts` - TypeScript 类型定义

## 发布步骤

1. **登录到私有 npm 仓库**

   ```bash
   npm login --registry=https://npm.your-company.com/
   ```

2. **检查发布内容**

   ```bash
   npm pack --dry-run
   ```

   这将显示将要发布的文件列表

3. **发布包**

   ```bash
   npm publish
   ```

   或者指定 registry：

   ```bash
   npm publish --registry=https://npm.your-company.com/
   ```

4. **发布新版本**

   更新版本号：

   ```bash
   npm version patch  # 0.1.0 -> 0.1.1
   npm version minor  # 0.1.0 -> 0.2.0
   npm version major  # 0.1.0 -> 1.0.0
   ```

   然后发布：

   ```bash
   npm publish
   ```

## 在其他项目中使用

安装包：

```bash
npm install @your-scope/tab-components --registry=https://npm.your-company.com/
```

使用组件：

```tsx
import { TabA, TabB } from "@your-scope/tab-components";

function App() {
  return (
    <div>
      <TabA />
      <TabB />
    </div>
  );
}
```

## 常见问题

1. **发布失败：需要认证**

   - 检查 `.npmrc` 文件中的认证配置
   - 确保环境变量 `NPM_TOKEN` 已设置

2. **找不到包**

   - 确认私有仓库地址正确
   - 检查 scope 配置是否正确

3. **构建错误**
   - 确保已安装所有依赖：`npm install`
   - 检查 TypeScript 配置是否正确

## 注意事项

- 发布前确保 `dist/` 目录已生成
- `package.json` 中的 `files` 字段控制哪些文件会被发布
- 使用 `prepublishOnly` 脚本确保发布前自动构建
- 建议使用语义化版本控制（Semantic Versioning）
