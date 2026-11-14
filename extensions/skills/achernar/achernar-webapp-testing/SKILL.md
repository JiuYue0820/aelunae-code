---
name: achernar-webapp-testing
description: Use when verifying a local web application's frontend with scripted browser checks, or running an exploratory QA pass that records issues with reproduction evidence.
---

# Achernar Webapp Testing

先分静态与动态：静态 HTML 直接读文件确定选择器；动态应用先确认服务在运行，未运行时从 package.json 查启动命令，遵循当前命令审批后拉起并等待端口就绪。测试结束只停止本任务启动的进程，不猜命令、不关闭用户原有服务、不留后台进程。

动态验证使用项目已有 Playwright 运行时和 API：JavaScript 使用 async API，Python 可使用 sync API，避免混用方法名。先检查实际依赖（例如 `npm ls playwright playwright-core @playwright/test` 或 `pip show playwright`）及浏览器可执行文件；缺依赖或浏览器时说明后按已有授权与审批设置安装。默认无头 Chromium、隔离 context 和测试账号，不自动复用私人浏览器 profile。

读取或断言页面前，等待本次操作的目标 locator、预期文本或明确业务状态，使用 Playwright 的自动等待与 web-first assertions。不要强制等待 networkidle：长轮询或持续网络请求可能永不空闲，空闲本身也不证明应用已就绪。选择器优先 role、label、text 与稳定 test id；关键状态各留一张截图。测试开始就收集 console/pageerror，结束后报告相关错误并关闭本任务创建的 context 与浏览器。

探索式 QA（“测一下 / 找问题 / dogfood”）按导航逐区遍历：交互元素、空态、错误路径与端到端流程都要覆盖；创建、提交、编辑和删除仅在用户授权的测试范围内进行。发现问题立即按“复现优先”记录逐步截图、必要且工具支持时录屏、可重放步骤、预期与实际，然后继续。报告区分已证实与疑似问题，核心功能深入、外围页面点到为止；流程与分级见 [references/qa-workflow.md](references/qa-workflow.md)。浏览器命令速查在 `achernar-browser-automation`；视觉与版式验收另读 `achernar-ui-design`。
