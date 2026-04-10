# 阅读指南

45 章并不要求从头到尾一次读完。本页把全书整理成几条更适合实际使用的阅读路径，帮助你按问题而不是按页数推进。

```mermaid
flowchart TD
    A[开始] --> B{你当前最想解决什么问题?}
    B -->|先建立整体地图| C[全景路径]
    B -->|理解核心循环| D[执行路径]
    B -->|理解长会话与记忆| E[上下文路径]
    B -->|理解工具与安全| F[能力边界路径]
    B -->|理解协作与产品化| G[工程扩展路径]
    C --> D
    D --> E
    E --> F
    F --> G
```

## 路径一：先建立系统主干

- 从 [第 1 章](chapters/ch01.md) 开始，建立一次请求如何推进的主图。
- 接着读 [第 2 章](chapters/ch02.md)、[第 3 章](chapters/ch03.md)、[第 4 章](chapters/ch04.md)，把分层、原则和技术选型补齐。
- 再进入 [第 5 章](chapters/ch05.md) 到 [第 9 章](chapters/ch09.md)，把 Agent 主循环、流式响应、工具调度和 Plan Mode 串起来。

<div class="chapter-summary">
  <p><strong>适合人群</strong></p>
  <p>第一次系统阅读 Claude Code，或者需要在较短时间内建立一张足够完整的架构地图。</p>
</div>

## 路径二：围绕长会话与上下文治理阅读

- 先读 [第 10 章](chapters/ch10.md) 到 [第 13 章](chapters/ch13.md)，理解上下文窗口、压缩、记忆与跨会话保留。
- 再回看 [第 6 章](chapters/ch06.md) 和 [第 9 章](chapters/ch09.md)，理解这些策略如何回到实时查询循环里发挥作用。
- 最后看 [第 40 章](chapters/ch40.md) 和 [第 42 章](chapters/ch42.md)，把成本控制与诊断视角补齐。

<div class="case-study">
  <p><strong>案例视角</strong></p>
  <p>如果你正在追问“为什么长对话还能持续工作”“为什么 compact 会触发”“为什么成本会突然上升”，优先走这条路径。</p>
</div>

## 路径三：围绕工具能力与安全边界阅读

- 先读 [第 14 章](chapters/ch14.md) 到 [第 19 章](chapters/ch19.md)，理解工具接口、文件操作、Shell、搜索、子 Agent 与 MCP。
- 再读 [第 20 章](chapters/ch20.md) 到 [第 23 章](chapters/ch23.md)，理解权限、运行时执行、沙箱和纵深防御。
- 最后回看 [第 1 章](chapters/ch01.md) 和 [第 7 章](chapters/ch07.md)，观察能力暴露如何嵌入主循环。

## 路径四：围绕协作、状态与界面阅读

- 从 [第 24 章](chapters/ch24.md) 到 [第 30 章](chapters/ch30.md) 阅读多 Agent 协作、Worktree、后台任务与状态管理。
- 再读 [第 31 章](chapters/ch31.md) 到 [第 34 章](chapters/ch34.md)，理解终端 UI、输入系统和性能优化。
- 如果你关心产品化边界，再继续看 [第 35 章](chapters/ch35.md) 到 [第 38 章](chapters/ch38.md) 的扩展性架构。

## 路径五：围绕韧性与生命周期阅读

- 先读 [第 39 章](chapters/ch39.md) 到 [第 42 章](chapters/ch42.md)，聚焦错误处理、成本、认证与可观测性。
- 再读 [第 43 章](chapters/ch43.md) 与 [第 44 章](chapters/ch44.md)，理解启动流程和应用状态机。
- 最后用 [第 45 章](chapters/ch45.md) 收束全书的模式总结。

<div class="exercise">
  <p><strong>练习建议</strong></p>
  <p>无论走哪条路径，读完后都试着回答同一组问题：这条链路里的状态在哪里产生、在哪里被压缩、在哪里被限制、又在哪里被观测？如果你能把这四个问题答清楚，这轮阅读就已经真正形成了系统心智模型。</p>
</div>
