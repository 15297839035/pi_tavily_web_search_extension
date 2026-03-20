# pi Tavily 网页搜索扩展

一个 [pi](https://github.com/mariozechner/pi-coding-agent) 编码代理扩展，通过 [Tavily](https://tavily.com/) API 为 pi 添加**网页搜索**功能。

## 功能特性

- 🔍 通过 Tavily 强大的搜索引擎进行全网搜索
- 📰 支持 `general`（通用）和 `news`（新闻）主题
- 🎯 域名过滤（`includeDomains` / `excludeDomains`）
- 📄 可选获取原始网页内容
- ⚡ 可配置搜索深度（`basic` / `advanced`）

## 前置要求

- [Node.js](https://nodejs.org/) >= 18
- 一个 [Tavily API 密钥](https://tavily.com/) — 在 [app.tavily.com](https://app.tavily.com/) 免费注册获取

## 安装

### 1. 复制扩展文件

将 `tavily-web-search.ts` 复制到 pi 的扩展目录：

```bash
cp tavily-web-search.ts ~/.pi/agent/extensions/
```

### 2. 安装依赖

该扩展需要 `@tavily/core` 和 `@sinclair/typebox`。在 pi 解析扩展的目录中安装：

```bash
cd ~/.pi/agent/extensions
npm install @tavily/core @sinclair/typebox
```

### 3. 设置 Tavily API 密钥

```bash
export TAVILY_API_KEY="tvly-your-api-key-here"
```

> 💡 将此命令添加到你的 Shell 配置文件（`.zshrc`、`.bashrc` 等）中，这样每次会话都会自动生效。

### 4. 重启 pi

扩展将在下次启动时自动加载。

## 使用方法

安装后，`web_search` 工具即可在 pi 中使用。示例提示词：

- "搜索 TypeScript 5.0 的最新特性"
- "查找关于 React Server Components 的最新新闻"
- "只在 docs.python.org 上搜索 asyncio 的用法"

## 参数说明

| 参数                | 类型       | 默认值     | 说明                                       |
| ------------------- | ---------- | ---------- | ------------------------------------------ |
| `query`             | `string`   | *(必填)*   | 搜索关键词                                 |
| `maxResults`        | `integer`  | `5`        | 最大返回结果数（1–10）                     |
| `searchDepth`       | `string`   | `"basic"`  | 搜索深度：`"basic"` 或 `"advanced"`（深度研究） |
| `topic`             | `string`   | `"general"`| 搜索主题：`"general"`（通用）或 `"news"`（新闻） |
| `includeRawContent` | `boolean`  | `false`    | 是否在结果中包含原始网页内容               |
| `includeDomains`    | `string[]` | —          | 仅包含指定域名的结果                       |
| `excludeDomains`    | `string[]` | —          | 排除指定域名的结果                         |

## 许可证

MIT
