# dsh-bowmark

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

> [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 社区插件，由 Bowmark 维护。非 DeepSeek 官方产品。MIT 许可。

[English](README.md) | 中文

接入 [Bowmark 托管的 MCP 服务器](https://bowmark.ai/docs)，并注册该服务器公布的工具，显示为 `mcp__bowmark__*`。智能体可以用它在 Bowmark 的类型化网站函数库中搜索（`get_library`），并在一小段脚本中调用这些函数（`run`）。

## What it does

无需本地 `npx` 进程。插件从 DSH 凭据存储读取 API Key，并把 Streamable HTTP 连接交给内置的 `@deepseek-ai/dsh-mcp-client`。Key 不写入 `cordis.patch.yml`。

凭据为空时插件保持加载，但不注册任何 Bowmark 工具。保存凭据后自动重连。

## How it works

1. 通过 `ctx.credentials` 解析 `apiKeyEnv`（默认 `BOWMARK_API_KEY`）。
2. 以 `Authorization: Bearer` 携带该 Key 连接 `https://api.bowmark.ai/mcp`，Key 不会出现在 URL 中。
3. 挂载一个 `@deepseek-ai/dsh-mcp-client` 子插件，工具名称、schema 和结果均来自服务器。
4. 同名凭据触发 `credentials/reference-updated` 时，释放该子插件并重新连接。

每次工具调用 3 分钟超时。

## Install

```bash
dsh plugin --profile web add github:bowmark-ai/dsh-bowmark
```

如果当前会话中没有出现工具，请重启 DeepSeek Harness。

在 [bowmark.ai](https://bowmark.ai/sign-up) 免费注册（附送 300 次免费运行），在 [bowmark.ai/dashboard/keys](https://bowmark.ai/dashboard/keys) 创建 Key，然后在插件设置中填写 `BOWMARK_API_KEY` 凭据，或在启动 DeepSeek Harness 的环境中导出同名变量。

## Configuration

| 字段 | 默认值 | 含义 |
|---|---|---|
| `apiKeyEnv` | `BOWMARK_API_KEY` | 凭据引用，值不保存在配置中。 |
| `url` | `https://api.bowmark.ai/mcp` | 远程 MCP 地址，仅限 `http`/`https`，不含用户信息。 |
| `serverName` | `bowmark` | 工具名命名空间：`mcp__<serverName>__<tool>`，须匹配 `[A-Za-z0-9_-]{1,32}`。 |

## Security

见 [SECURITY.md](SECURITY.md)。Key 只以 bearer 头发送到配置的地址。

## Compatibility

DeepSeek Harness `>=0.2.1-rc.2 <0.3.0-0`，Node `>=22.19.0`。

## Uninstall

```bash
dsh plugin --profile <name> remove dsh-bowmark
```

## Troubleshooting

- 没有 `mcp__bowmark__*` 工具：`BOWMARK_API_KEY` 凭据为空，或需要重启会话。
- 日志出现 `401`：Key 已撤销或填写错误，请在 Key 页面重新创建。

## Development

```bash
npm test
npm run check
npm run check:pack
```

改编自 [dsh-tavily-mcp](https://github.com/NingYuanLee/dsh-tavily-mcp)（MIT）。
