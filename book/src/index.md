# 导读

这本书不是 Claude Code 的 API 手册，而是一次面向 Agent 工程实践的架构拆解。全书把 Claude Code 拆成 12 个部分、45 章，目标是回答三个问题：请求如何推进、状态如何收束、能力如何被约束。

```mermaid
flowchart LR
    A[导读] --> B[阅读指南]
    B --> C[全景视角<br/>第 1-4 章]
    B --> D[核心循环<br/>第 5-9 章]
    B --> E[上下文与记忆<br/>第 10-13 章]
    B --> F[工具与权限<br/>第 14-23 章]
    B --> G[协作、状态、UI<br/>第 24-34 章]
    B --> H[扩展、韧性、生命周期<br/>第 35-45 章]
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
```

<div class="chapter-summary">
  <p><strong>阅读定位</strong></p>
  <p>如果你第一次系统阅读 Claude Code，先看本页建立全书地图，再去 <a href="./reading-guide.html">阅读指南</a> 选择路径；如果你已经带着具体问题而来，可以直接跳到相关部分或章节。</p>
</div>

## 这本书适合怎样阅读

- 想快速建立整体认知：从 [第 1 章](chapters/ch01.md) 开始，先串起一次请求的完整旅程，再回看 [阅读指南](reading-guide.md) 规划后续路径。
- 想集中理解 Agent 核心工作方式：把重心放在第 5 到 20 章，依次读循环、上下文、工具和权限。
- 想从工程实践角度吸收经验：重点看第 24 章之后的多 Agent、状态、UI、扩展、韧性和生命周期部分。

## 你会在这里看到什么

- 以真实源码结构为锚点，而不是只讲抽象概念。
- 每章先给导读、摘要、学习目标，再进入设计问题与实现路径。
- 全书既能线性阅读，也支持按主题跳读：循环、上下文、工具、安全、多 Agent、UI、扩展、韧性。

<div class="case-study">
  <p><strong>建议的问题意识</strong></p>
  <p>阅读时持续追问四个问题：这章要解决什么工程问题？它在整条调用链中的位置在哪里？它和相邻模块交换什么状态？它的代价和约束是什么？这样更容易把 45 章收束成同一套系统心智模型。</p>
</div>

## 全书入口

- [第一部分：全景视角](chapters/ch01.md)
- [第二部分：Agent 引擎——核心循环](chapters/ch05.md)
- [第三部分：上下文管理——Agent 的记忆](chapters/ch10.md)
- [第四部分：工具系统——Agent 的双手](chapters/ch14.md)
- [第五部分：权限与安全——Agent 的缰绳](chapters/ch20.md)
- [第六部分：多 Agent 协作](chapters/ch24.md)
- [第七部分：状态管理](chapters/ch28.md)
- [第八部分：终端 UI 架构](chapters/ch31.md)
- [第九部分：可扩展性架构](chapters/ch35.md)
- [第十部分：系统韧性](chapters/ch39.md)
- [第十一部分：启动与生命周期](chapters/ch43.md)
- [第十二部分：总结](chapters/ch45.md)
