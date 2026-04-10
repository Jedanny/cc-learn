# 导读

<div class="hero-panel">
  <p class="hero-kicker">Claude Code Sourcebook</p>
  <p class="hero-intro">这不是 API 手册，而是一张 Claude Code 的系统地图。45 章，12 个部分，围绕三件事展开：请求如何推进，状态如何收束，能力如何被约束。</p>
</div>

<div class="overview-panel">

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

</div>

<div class="chapter-summary">
  <p><strong>阅读定位</strong></p>
  <p>第一次读，先用这一页建立全书地图，再去 <a href="./reading-guide.html">阅读指南</a> 选路径。带着具体问题来，也可以直接跳到对应部分。</p>
</div>

## 这本书适合怎样阅读

- 想先看全局：从 [第 1 章](chapters/ch01.md) 开始，再回到 [阅读指南](reading-guide.md) 规划路径。
- 想抓核心机制：重点读第 5 到 20 章，依次看循环、上下文、工具和权限。
- 想吸收工程经验：从第 24 章之后进入多 Agent、状态、UI、扩展、韧性和生命周期。

## 你会在这里看到什么

- 以真实源码结构为锚点，而不是只讲抽象概念。
- 每章先用一段“章节导览”建立坐标，再进入设计问题与实现路径。
- 全书既能线性阅读，也支持按主题跳读：循环、上下文、工具、安全、多 Agent、UI、扩展、韧性。

<div class="case-study">
  <p><strong>建议的问题意识</strong></p>
  <p>阅读时反复追问四件事：它解决什么问题，它在链路里的位置在哪里，它和相邻模块交换什么状态，它的代价是什么。这样更容易把 45 章收束成同一套系统模型。</p>
</div>

## 推荐阅读路径

<div class="feature-grid">
  <a class="feature-card" href="chapters/ch01.md">
    <span class="feature-label">首次阅读</span>
    <strong>从全景到主循环</strong>
    <span>先建立系统地图，再进入请求推进、循环和运行时主线。</span>
  </a>
  <a class="feature-card" href="chapters/ch10.md">
    <span class="feature-label">工程核心</span>
    <strong>上下文、工具与权限</strong>
    <span>把记忆、工具系统和权限模型串起来，抓住核心工程约束。</span>
  </a>
  <a class="feature-card" href="chapters/ch24.md">
    <span class="feature-label">高阶专题</span>
    <strong>多 Agent、状态、UI 与扩展</strong>
    <span>从协作、状态到 UI 和扩展，理解系统如何继续长大而不失控。</span>
  </a>
</div>

## 按部分进入

<ul class="entry-grid">
  <li><a href="chapters/ch01.md"><strong>第一部分：全景视角</strong><span>先建立系统地图与设计原则。</span><em>起始：第 1 章</em></a></li>
  <li><a href="chapters/ch05.md"><strong>第二部分：Agent 引擎——核心循环</strong><span>理解循环、流式响应和中断恢复。</span><em>起始：第 5 章</em></a></li>
  <li><a href="chapters/ch10.md"><strong>第三部分：上下文管理——Agent 的记忆</strong><span>看上下文压缩、记忆和恢复如何协同。</span><em>起始：第 10 章</em></a></li>
  <li><a href="chapters/ch14.md"><strong>第四部分：工具系统——Agent 的双手</strong><span>理解统一工具接口、调度和执行策略。</span><em>起始：第 14 章</em></a></li>
  <li><a href="chapters/ch20.md"><strong>第五部分：权限与安全——Agent 的缰绳</strong><span>掌握权限模式、审批与安全边界。</span><em>起始：第 20 章</em></a></li>
  <li><a href="chapters/ch24.md"><strong>第六部分：多 Agent 协作</strong><span>从协调者模式进入 Swarm 和团队执行。</span><em>起始：第 24 章</em></a></li>
  <li><a href="chapters/ch28.md"><strong>第七部分：状态管理</strong><span>看运行时状态如何组织、持久化和恢复。</span><em>起始：第 28 章</em></a></li>
  <li><a href="chapters/ch31.md"><strong>第八部分：终端 UI 架构</strong><span>理解 REPL、渲染与交互反馈的设计。</span><em>起始：第 31 章</em></a></li>
  <li><a href="chapters/ch35.md"><strong>第九部分：可扩展性架构</strong><span>看插件、技能和开放能力如何被治理。</span><em>起始：第 35 章</em></a></li>
  <li><a href="chapters/ch39.md"><strong>第十部分：系统韧性</strong><span>关注错误处理、成本控制与可观测性。</span><em>起始：第 39 章</em></a></li>
  <li><a href="chapters/ch43.md"><strong>第十一部分：启动与生命周期</strong><span>理解启动编排、状态机与系统生命周期。</span><em>起始：第 43 章</em></a></li>
  <li><a href="chapters/ch45.md"><strong>第十二部分：总结</strong><span>把全书设计模式重新收束成方法论。</span><em>起始：第 45 章</em></a></li>
</ul>
