# agent-browser 命令速查

按“快照 → 引用 → 操作 → 再快照”的循环使用；参数以 `agent-browser --help` 与实际版本输出为准。以下通用示例省略会话参数，执行时每条命令都应复用当前任务的 `--session <名称>`，或在本任务命令环境设置 `AGENT_BROWSER_SESSION`。不要接管其他任务的默认会话。

## 导航与快照

```bash
agent-browser open <url>              # 打开页面（别名 goto / navigate）
agent-browser close                   # 仅关闭当前任务拥有的隔离会话
agent-browser snapshot -i             # 交互元素 + 引用（@e1、@e2 …）
agent-browser snapshot -s "#selector" # 限定 CSS 范围内快照
```

## 交互与等待

```bash
agent-browser click @e1
agent-browser fill @e1 "文本"
agent-browser select @e1 "选项值"
agent-browser press Enter
agent-browser hover @e1
agent-browser wait --text "Ready"     # 等待当前流程预期的文本
agent-browser wait ".result"          # 直接传选择器，无 --selector 标志
```

选择实际页面的目标元素或业务状态；网络空闲不是页面已可用的通用判据。串联示例（无需读取中间输出时）：

```bash
agent-browser open https://example.com && agent-browser wait "h1" && agent-browser snapshot -i
```

## 证据采集

```bash
agent-browser screenshot page.png           # 当前视口
agent-browser screenshot --annotate out.png  # 带元素标注
agent-browser errors                        # 页面 JS 错误
agent-browser console                       # 控制台输出
agent-browser record start repro.webm        # 录制复现视频
agent-browser record stop
```

## 会话与登录状态

```bash
agent-browser --session <名称> open <url>       # 隔离会话，不保证重启后保留登录态
agent-browser --session-name <名称> open <url>  # 按名称自动保存/恢复 cookies 与 localStorage
agent-browser --profile <目录> open <url>       # 本任务持久配置目录，适合反复任务
agent-browser state save ./auth.json           # 显式导出状态；文件可能含明文令牌
agent-browser state load ./auth.json
```

默认使用任务隔离会话。需要持久化时选择本任务的 `--session-name`、独立 `--profile` 目录或授权的 `state save/load`；只有用户明确授权复用其已登录浏览器时，才可使用 `agent-browser --auto-connect state save ./auth.json`。该命令必须提供输出路径，不能把省略路径的片段当成可执行命令。凭据与令牌文件的处理遵循 SKILL.md；不运行会关闭其他任务会话的 `close --all`。
