---
name: achernar-browser-automation
description: Use when an Achernar task must operate a live web page beyond reading - log in, fill and submit forms, drive JavaScript-heavy pages, or capture reproducible interaction evidence.
---

# Achernar Browser Automation

只在只读检索不够用时使用本 Skill：页面需要登录、表单交互、脚本渲染后的内容，或需要可复现的操作证据；普通资料查询仍遵循 `achernar-web-research`。CLI 浏览器操作在 execute 模式通过 `agent-browser` 完成：先 `agent-browser --help` 确认已安装；未安装时说明用途并等待用户明确同意，才执行 `npm install -g agent-browser`。如缺少浏览器二进制，同样先说明安装范围并遵循当前审批设置，再运行实际版本要求的安装命令。

基本循环：`open <url>` → `snapshot -i` 获取元素引用（`@e1` 等）→ 按引用 `fill` / `click` → 等待目标元素、预期文本或已知业务就绪条件 → 重新 `snapshot` 确认结果。DOM 变化或跳转后旧引用作废，必须重新快照；不把网络空闲当成所有动态页面的必经条件，长轮询页面应等待可验证的目标状态。需要先读输出再决定下一步时命令分开执行，纯顺序动作可用 `&&` 串联。命令与会话细节见 [references/command-recipes.md](references/command-recipes.md)。

默认使用当前任务的隔离会话并复用同一会话名；不自动连接用户私人浏览器或读取其登录状态。只有用户明确要求并授权后，才考虑 `--auto-connect` 或其已有 profile，且仍须符合宿主的工具权限与审批约定。已有授权可直接沿用，不重复索要。

凭据只来自用户或安全存储，不写入脚本、命令行参数、日志或仓库。`state save` 导出的会话文件可能含明文令牌：仅在确需保存且获授权时使用，放入 `.gitignore`，按约定清理本任务创建的文件，不删除用户原有状态。2FA 与验证码交回用户处理，不尝试自动绕过；提交、下单、删除等副作用动作须在用户授权范围内，每个关键状态用一次 `screenshot` 留证。桌面级窗口操作（非浏览器）遵循实际可用的宿主工具，本地 Web 应用的系统性测试遵循 `achernar-webapp-testing`。
