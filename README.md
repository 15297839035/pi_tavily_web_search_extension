# pi Tavily Web Search Extension

A [pi](https://github.com/mariozechner/pi-coding-agent) coding agent extension that adds **web search** capability using the [Tavily](https://tavily.com/) API.

## Features

- 🔍 Full web search via Tavily's powerful search engine
- 📰 Support for `general` and `news` topics
- 🎯 Domain filtering (`includeDomains` / `excludeDomains`)
- 📄 Optional raw content retrieval
- ⚡ Configurable search depth (`basic` / `advanced`)

## Prerequisites

- [Node.js](https://nodejs.org/) >= 18
- A [Tavily API key](https://tavily.com/) — sign up for free at [app.tavily.com](https://app.tavily.com/)

## Installation

### 1. Copy the extension file

Copy `tavily-web-search.ts` to your pi extensions directory:

```bash
cp tavily-web-search.ts ~/.pi/agent/extensions/
```

### 2. Install dependencies

The extension requires `@tavily/core` and `@sinclair/typebox`. Install them in the directory where pi resolves extensions:

```bash
cd ~/.pi/agent/extensions
npm install @tavily/core @sinclair/typebox
```

### 3. Set your Tavily API key

```bash
export TAVILY_API_KEY="tvly-your-api-key-here"
```

> 💡 Add this to your shell profile (`.zshrc`, `.bashrc`, etc.) so it's available every session.

### 4. Restart pi

The extension will be automatically loaded on next start.

## Usage

Once installed, the `web_search` tool is available to pi. Example prompts:

- "Search the web for the latest TypeScript 5.0 features"
- "Find recent news about React Server Components"
- "Search only on docs.python.org for how to use asyncio"

## Parameters

| Parameter          | Type       | Default   | Description                                      |
| ------------------ | ---------- | --------- | ------------------------------------------------ |
| `query`            | `string`   | *(required)* | The web search query.                         |
| `maxResults`       | `integer`  | `5`       | Max results (1–10).                              |
| `searchDepth`      | `string`   | `"basic"` | `"basic"` or `"advanced"` for deeper research.   |
| `topic`            | `string`   | `"general"` | `"general"` or `"news"` for current events.   |
| `includeRawContent`| `boolean`  | `false`   | Include raw page content in results.             |
| `includeDomains`   | `string[]` | —         | Only include results from these domains.         |
| `excludeDomains`   | `string[]` | —         | Exclude results from these domains.              |

## License

MIT
