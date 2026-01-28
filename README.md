# Chrome 扩展程序启动模板

一个使用现代技术栈构建的 Chrome 扩展程序模板，基于 **Manifest V3**，使用 **pnpm** 作为包管理工具。

## 🚀 技术栈

- **Vite 5** - 快速的构建工具
- **Vue 3** - 渐进式 JavaScript 框架
- **TypeScript 5** - 类型安全
- **pnpm** - 快速、节省磁盘空间的包管理器

## 📁 项目结构

```
web-agent/
├── public/
│   ├── manifest.json          # Chrome 扩展配置文件 (Manifest V3)
│   └── icons/                 # 扩展图标目录
├── src/
│   ├── popup/                 # 弹出窗口
│   │   ├── index.html
│   │   ├── App.vue           # Vue 3 组件
│   │   ├── main.ts           # Vue 入口文件
│   │   └── popup.css
│   ├── background/            # 后台服务
│   │   └── background.ts
│   ├── content/               # 内容脚本
│   │   └── content.ts
│   └── vite-env.d.ts         # TypeScript 类型声明
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── .npmrc                     # pnpm 配置
```

## 🛠️ 开发指南

### 1. 安装依赖

```bash
pnpm install
```

### 2. 构建扩展

```bash
pnpm build
```

构建完成后，`dist` 目录将包含所有扩展文件。

### 3. 加载到 Chrome

1. 打开 Chrome 浏览器
2. 访问 `chrome://extensions/`
3. 开启右上角的"开发者模式"
4. 点击"加载已解压的扩展程序"
5. 选择项目的 `dist` 目录

### 4. 开发模式（推荐）

```bash
pnpm dev:watch
```

此命令会自动监听文件变化并重新构建到 `dist` 目录。

开发时的工作流程：

1. 运行 `pnpm dev:watch` 启动监听模式
2. 修改代码并保存，构建会自动完成
3. 在 `chrome://extensions/` 页面点击扩展的刷新按钮 🔄

> **提示**：虽然构建是自动的，但 Chrome 扩展仍需手动刷新才能看到更改

## ✨ 功能特性

### Popup（弹出窗口）

- 使用 Vue 3 Composition API 构建
- 显示当前页面 URL
- 计数器功能（使用 Chrome Storage API）
- 向内容脚本发送消息
- 现代化的渐变 UI 设计

### Background Service Worker（后台服务）

- 监听扩展安装事件
- 处理消息通信
- 监听标签页更新

### Content Script（内容脚本）

- 注入到所有网页
- 接收来自 popup 的消息
- 在页面上显示通知动画

## 📝 主要 API 使用

### Chrome Storage API

```typescript
// 保存数据
chrome.storage.local.set({ key: value });

// 读取数据
chrome.storage.local.get(["key"], (result) => {
  console.log(result.key);
});
```

### Chrome Tabs API

```typescript
// 获取当前标签页
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  console.log(tabs[0]);
});
```

### 消息传递

```typescript
// 发送消息
chrome.tabs.sendMessage(tabId, { type: "MESSAGE", data: {} });

// 接收消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log(request);
  sendResponse({ status: "success" });
  return true;
});
```

## 🎨 自定义

### 修改扩展名称和描述

编辑 `public/manifest.json`：

```json
{
  "name": "你的扩展名称",
  "description": "你的扩展描述"
}
```

### 添加图标

在 `public/icons/` 目录下添加以下尺寸的图标：

- `icon16.png` (16x16)
- `icon48.png` (48x48)
- `icon128.png` (128x128)

### 修改权限

在 `public/manifest.json` 中的 `permissions` 数组添加所需权限：

```json
{
  "permissions": ["storage", "activeTab", "tabs", "notifications"]
}
```

## 📚 常用权限说明

- `storage` - 使用 Chrome Storage API
- `activeTab` - 访问当前活动标签页
- `tabs` - 访问标签页信息
- `notifications` - 显示系统通知
- `contextMenus` - 创建右键菜单
- `cookies` - 访问和修改 cookies

## 🔧 脚本命令

- `pnpm dev:watch` - 开发模式（自动监听文件变化并重新构建）⭐️ 推荐
- `pnpm build` - 构建生产版本
- `pnpm dev` - 启动 Vite 开发服务器（用于调试配置）
- `pnpm preview` - 预览构建结果
- `pnpm type-check` - TypeScript 类型检查

## 💡 为什么使用 pnpm？

- **快速** - 比 npm 和 yarn 快 2 倍
- **节省空间** - 使用硬链接和符号链接节省磁盘空间
- **严格** - 默认创建非扁平的 node_modules 目录
- **可靠** - 确保依赖版本一致性

## 📖 参考资源

- [Chrome Extension 官方文档](https://developer.chrome.com/docs/extensions/)
- [Manifest V3 迁移指南](https://developer.chrome.com/docs/extensions/mv3/intro/)
- [Chrome Extension API 参考](https://developer.chrome.com/docs/extensions/reference/)
- [Vite 文档](https://vitejs.dev/)
- [Vue 3 文档](https://cn.vuejs.org/)
- [pnpm 文档](https://pnpm.io/)

## 📄 许可证

MIT
