export const site = {
  name: "lament-studio",
  title: "lament-studio | AI 工作流落地与 MVP 交付",
  description:
    "用 AI 工作流帮助团队完成存量系统 AI 化改造，帮助非技术创始人把想法做成可用的 MVP。",
  email: "lament.wy@gmail.com",
  github: "https://github.com/LamentWy",
  blog: "https://blog.lament-z.com/blog/",
  blogOrigin: "https://blog.lament-z.com",
  spot: "https://spot.lament-z.com",
};

export interface Capability {
  title: string;
  body: string;
  fit: string;
}

export const capabilities: Capability[] = [
  {
    title: "存量系统 AI 化改造",
    body: "不推翻现有系统，先找适合 AI 的环节：接口接入、评测集、灰度上线。把 AI 做成可回滚的增量。",
    fit: "适合：已有系统、想先做增量验证的团队",
  },
  {
    title: "MVP 快速实现",
    body: "从需求澄清、交互原型到可上线版本，按周交付。先验证核心假设，再决定是否扩张。",
    fit: "适合：有想法、需要先验证的创始人",
  },
  {
    title: "AI 工作流搭建",
    body: "把 agent 接入仓库、看板和部署流程，定义人工介入点、验收标准和回滚方式，让团队能自己继续跑。",
    fit: "适合：想引入 agent 的研发团队",
  },
];

export interface WorkflowStep {
  step: string;
  title: string;
  output: string;
  who: string;
  gate: string;
}

export const workflow: WorkflowStep[] = [
  {
    step: "01",
    title: "场景诊断",
    output: "目标、约束、成功标准，以及这件事是否值得做。",
    who: "你 + 我",
    gate: "你确认目标与预算",
  },
  {
    step: "02",
    title: "任务拆解",
    output: "计划、验收标准、风险清单，拆到可以独立验证的粒度。",
    who: "agent + 我",
    gate: "你确认范围与优先级",
  },
  {
    step: "03",
    title: "自动实现",
    output: "代码、测试、预览环境、提交记录，持续集成持续验证。",
    who: "agent",
    gate: "你在关键分支和上线前验收",
  },
  {
    step: "04",
    title: "交付与交接",
    output: "可运行版本、文档、后续维护方式，团队可以自己继续跑。",
    who: "我 + 你",
    gate: "你确认验收并接手",
  },
];

export interface EvidenceLink {
  label: string;
  href: string;
}

export interface EvidenceItem {
  label: string;
  status: string;
  tone: "ok" | "muted" | "warn";
  body: string;
  links: EvidenceLink[];
}

export const evidence: EvidenceItem[] = [
  {
    label: "本站构建记录",
    status: "可查",
    tone: "ok",
    body: "从空仓库到上线：计划、提交、Actions 部署记录都保留。",
    links: [
      {
        label: "执行计划",
        href: "https://github.com/LamentWy/lament-z/blob/main/docs/execution-plan.md",
      },
      {
        label: "提交历史",
        href: "https://github.com/LamentWy/lament-z/commits/main",
      },
      {
        label: "部署记录",
        href: "https://github.com/LamentWy/lament-z/actions",
      },
    ],
  },
  {
    label: "技术博客",
    status: "可读",
    tone: "ok",
    body: "1BRC 系列、书评与调试记录，长期技术写作与表达能力。",
    links: [{ label: "阅读博客", href: site.blog }],
  },
  {
    label: "OmniHotSpot",
    status: "建设中",
    tone: "warn",
    body: "定时抓取、构建与静态部署的链路，完成后替换为线上链接。",
    links: [],
  },
  {
    label: "开源仓库",
    status: "可查",
    tone: "muted",
    body: "工程习惯与长期维护记录，按项目类型挑选后展示。",
    links: [{ label: "GitHub", href: site.github }],
  },
];

export interface LogRow {
  date: string;
  phase: string;
  text: string;
  ref: string;
}

export const deliveryLog: LogRow[] = [
  { date: "2026-12-09", phase: "P0", text: "定位与内容大纲", ref: "266d3d4" },
  { date: "2026-12-09", phase: "P1", text: "仓库 / Pages / DNS", ref: "1187864" },
  { date: "2026-12-10", phase: "P2", text: "站点实现与部署", ref: "this build" },
];
