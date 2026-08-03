import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { ArrowDownRight, ArrowUpRight, X, Volume2, VolumeX } from 'lucide-react';
import './styles.css';
import felixDogAvatar from './assets/optimized/felix-dog-avatar.jpg';
import nulaVideo from './assets/nula.mp4';
import productAgentEco from './assets/optimized/product-agenteco.jpg';
import productAgentSim from './assets/optimized/product-agentsim.jpg';
import productFaceMoji from './assets/optimized/product-facemoji.jpg';
import productLlmBattle from './assets/optimized/product-llm-battle.jpg';
import productNula from './assets/optimized/product-nula.jpg';
import productOpsWorkflow from './assets/optimized/product-ops-workflow.jpg';
import productPromptKey from './assets/optimized/product-promptkey.jpg';
import productTradingAgent from './assets/optimized/product-tradingagent.jpg';

const assetMap = {
  'felix-dog-avatar.png': felixDogAvatar,
  'nula.mp4': nulaVideo,
  'product-agenteco.png': productAgentEco,
  'product-agentsim.png': productAgentSim,
  'product-facemoji.png': productFaceMoji,
  'product-llm-battle.png': productLlmBattle,
  'product-nula.png': productNula,
  'product-ops-workflow.png': productOpsWorkflow,
  'product-promptkey.png': productPromptKey,
  'product-tradingagent.png': productTradingAgent,
};

const asset = (path) => assetMap[path];

const workCards = [
  {
    className: 'docs-card',
    image: asset('product-nula.png'),
    company: '原创项目 · TopKlout 一等奖',
    title: 'NULA 数字人 IP',
    text: '基于 Higgsfield、Suno、ComfyUI、Heygen 搭建虚拟数字人工作流，从形象、音乐、视频到 IP 叙事完整生产。',
    result: 'TopKlout 一等奖 · 天下秀签约 IP',
  },
  {
    className: 'canvas-card',
    image: asset('product-promptkey.png'),
    company: '百度 · 海外创作者工具',
    title: 'PromptKey 提示词 Agent',
    text: '参与 Sora/Veo3 提示词 Agent 0-1 构建，设计人工规则与半自动评分链路，服务海外短视频创作者。',
    result: 'App Store 4.8 · 下载 12w+ · 3k+ 好评',
  },
  {
    className: 'rl-card',
    image: asset('product-agentsim.png'),
    company: '个人项目 · 多智能体系统',
    title: 'AgentSim / TradingAgent',
    text: '用 LangGraph、Neo4j、GraphRAG 与 CoT/ToT 搭建虚拟市场调研、舆情模拟和七角色交易决策系统。',
    result: 'GraphRAG 调研平台 · 七角色交易 Agent',
  },
  {
    className: 'word-card',
    image: asset('product-ops-workflow.png'),
    company: '小米 · 北美 TikTok Shop',
    title: 'RAG 与 RPA 增长系统',
    text: '构建竞品分析、用户画像、评论分析 Agent，并用影刀 RPA 自动化达人建联和催评，服务北美清洁家电增长。',
    result: 'GMV 180w+ · 5w+ 红人库 · ROI 12-17',
  },
];

const heroHighlights = [
  {
    title: 'PromptKey',
    meta: '百度 · Sora / Veo3 提示词 Agent',
    image: asset('product-promptkey.png'),
    description: '面向海外创作者的爆款视频提示词 Agent，覆盖提示词框架、N8N 工作流、人工规则和半自动化评分。',
    details: ['从 Sora / Veo3 创作者需求出发，拆解人物一致性、废片率、镜头语言等核心评估维度。', '搭建 N8N 自动化工作流与人工规则 + 半自动化评分链路，沉淀可复用提示词库。', '结合海外 TT 内容增长反馈，把工具从提示词生成推进到爆款复刻和创意迭代。'],
    stack: ['Sora', 'Veo3', 'N8N', '多模态评分'],
    result: 'App Store 4.8 分 · 海外下载 12w+',
  },
  {
    title: 'FaceMoji',
    meta: '百度 · AI Coding 协同落地',
    image: asset('product-facemoji.png'),
    description: '用 Cursor + Flutter 和 Figma Make + Spec 方法论快速完成产品 Demo、上线和迭代。',
    details: ['围绕传统产品协作中需求偏差和交付周期长的问题，构建 AI Native 原型到 Demo 的落地流程。', '用 Cursor、Flutter、Figma Make 与 Spec 文档打通产品、设计、研发协同链路。', '先后支持 FaceMoji 等 3 个产品上线迭代，把想法验证周期明显压缩。'],
    stack: ['Cursor', 'Flutter', 'Figma Make', 'Vibe Coding'],
    result: '3 个产品上线迭代 · 效率提升 100%',
  },
  {
    title: 'AgentSim',
    meta: '个人项目 · LangGraph / GraphRAG',
    image: asset('product-agentsim.png'),
    description: '零真实用户的虚拟市场调研与舆情模拟 SaaS 平台，用多智能体模拟用户、议题和市场反馈。',
    details: ['用 LangGraph 组织多角色智能体，让虚拟用户围绕产品、价格、场景和舆情议题产生反馈。', '结合 Neo4j 与 GraphRAG 建立用户画像、观点关系和话题传播结构。', '目标是用模拟样本辅助早期市场调研，降低真实用户招募和访谈成本。'],
    stack: ['LangGraph', 'Neo4j', 'GraphRAG', 'SaaS'],
    result: '多智能体调研平台原型',
  },
  {
    title: 'TradingAgent',
    meta: '个人项目 · 七角色交易智能体',
    image: asset('product-tradingagent.png'),
    description: '搭建七角色多智能体协作的 AI 交易决策与风控系统，覆盖信息分析、策略判断和风险校验。',
    details: ['把交易决策拆成新闻、基本面、技术面、情绪、交易、风控和复核七个角色。', '用 CoT / ToT 与 Skill 组织推理过程，让每个角色先独立判断再汇总决策。', '最终输出交易建议、风险解释和复核结论，强调可追踪而不是黑盒预测。'],
    stack: ['Codex', 'CoT/ToT', 'Skill', 'Multi-Agent'],
    result: '全流程 AI 交易决策链路',
  },
  {
    title: 'AgentEco',
    meta: '个人项目 · Agent 生态交易平台',
    image: asset('product-agenteco.png'),
    description: '支持多介质流通与 Agent 服务交易的平台设计，包含数据库结构、交易关系和基础 SQL 存储。',
    details: ['围绕 Agent、数据集、提示词、积分等多介质交易对象设计平台结构。', '用 EER 和 MySQL 拆解用户、商品、订单、钱包、评价和交易流水关系。', '重点验证 Agent 生态中服务上架、购买、履约和结算的基础闭环。'],
    stack: ['MySQL', 'EER', 'SQL', 'Agent Market'],
    result: '生态交易平台数据库设计',
  },
  {
    title: 'LLM Battle',
    meta: '课程项目 · 3 万条对战数据分析',
    image: asset('product-llm-battle.png'),
    description: '基于 3 万条 Chatbot 对战数据做特征工程与模型分析，识别影响大模型偏好的关键因素。',
    details: ['基于 3 万条模型对战记录整理特征，覆盖文本长度、复杂度、历史胜率和响应质量信号。', '使用 SVD、K-means、GBM 和逻辑回归分析哪些因素影响用户偏好。', '项目重点是把大模型效果差异转成可解释的数据特征，而不是只看胜负结果。'],
    stack: ['SAS', 'SVD', 'K-means', 'GBM'],
    result: '大模型对战关键特征分析',
  },
  {
    title: 'Ops Workflow',
    meta: '产品运营 · 自动化工作流集合',
    image: asset('product-ops-workflow.png'),
    description: '沉淀机评链路看板、提示词批测看板、OpenClaw 竞品监控和 AI 用户增长分群系统。',
    details: ['把机评取数、提示词批测、竞品动态监控和用户分群沉淀成可复用运营工作流。', '结合 OpenClaw、Dashboard 和自动化任务减少重复监控、整理和复盘成本。', '服务产品运营、内容增长和竞品分析，让 AI 能力进入日常业务节奏。'],
    stack: ['OpenClaw', 'Prompt Batch', 'Dashboard', 'Workflow'],
    result: '产品运营提效 Agent 集合',
  },
];

const capabilityProjects = [
  {
    name: 'Agent 产品化交付',
    metric: 'Docs AI 92.3% · Manus L2 · PromptKey 12w+',
    stack: ['Agent Flow', 'Jira PRD', 'N8N', 'OOXML'],
    signal: '从场景拆解到真实上线',
    cases: [
      ['字节跳动', 'Docs AI / Word Agent', '把伴写伴读、文档编辑和本地打开拆成触发、上下文、工具执行与复验链路，覆盖 50+ Word 真实编辑 Case。'],
      ['美团', '红人营销 Agent / Lillian', '负责主站和工具全生命周期需求管理，完成 Manus L2 定制化交付和跨产品功能验证。'],
      ['百度', 'PromptKey / FaceMoji', '参与 Sora 提示词 Agent 0-1 构建，用 AI Coding 协同完成 3 个产品上线迭代。'],
    ],
  },
  {
    name: '模型评测与训练对齐',
    metric: 'Seed 效果 +37% · 路径红线 -100% · GRPO 跑通',
    stack: ['LLM-as-Judge', 'VLM 可见性', 'LoRA', 'GRPO'],
    signal: '从评测口径到训练反馈',
    cases: [
      ['字节跳动', 'Seed 画板 AI 生成与二次编辑', '搭建 NL2SVG、SVG/DSL、Mermaid、PlantUML、思维导图等评测链路，支撑 Seed 和豆包 MOA 准出。'],
      ['方舟 Ark', 'SVG 生成模型 LoRA 微调', '跑通 SFT、DPO、GRPO，围绕 SVG 完整性、可解析性和内容匹配拆奖励规则。'],
      ['课程项目', '大模型对战分析', '基于 3 万条 Chatbot 对战数据做 NLP 特征工程、聚类和 GBM/逻辑回归分析。'],
    ],
  },
  {
    name: '增长自动化与数据智能',
    metric: 'GMV 180w+ · 5w+ 红人库 · ROI 12-17',
    stack: ['RAG', 'AI 打标', '影刀 RPA', 'SEO/GEO'],
    signal: '从数据洞察到增长动作',
    cases: [
      ['小米', 'RAG Workflow / RPA 达人建联', '构建竞品分析、用户画像、评论分析 Agent，每周建联 6500+，沉淀 5w+ 红人数据库。'],
      ['百度', 'PromptKey 海外内容增长', '设计爆款复刻、创意迭代和精准投放链路，运营海外 TT 账号 23 条视频破百万播放。'],
      ['美团', 'Lillian SEO/GEO 流量运营', '围绕 E-E-A-T、垂直博客和 Reddit 场景化内容，推动 Gemini 搜索推荐率提升 2 倍。'],
    ],
  },
];

const evidenceModules = [
  {
    label: 'DEFINE',
    title: '从业务问题切入，而不是先堆模型能力',
    company: '字节跳动 / 美团 / 小米',
    text: '在 Docs 伴写伴读、红人营销 Agent、北美清洁家电增长中，先拆用户场景、业务目标和异常边界，再决定 Agent、RAG、RPA 或评测链路该怎么落。',
    result: ['需求拆解', 'PRD 交付', 'Edge Case', '业务指标'],
  },
  {
    label: 'BUILD',
    title: '用 AI Coding 和工作流快速做出可验证原型',
    company: '百度 / 个人项目 / 小米',
    text: '用 Cursor、Flutter、Figma Make、N8N、LangGraph 和 RAG 工作流，把 PromptKey、FaceMoji、AgentSim、TradingAgent 与运营分析工具快速做成可演示版本。',
    result: ['Cursor + Flutter', 'N8N Workflow', 'LangGraph', 'GraphRAG'],
  },
  {
    label: 'VERIFY',
    title: '用数据和评测判断 AI 输出是否真的可用',
    company: '字节跳动 / 方舟 Ark / 课程项目',
    text: '围绕 Docs AI、Seed 画板、SVG 模型微调和大模型对战分析，建立人工打标、机评、GSB、VLM 可见性、训练曲线和统计建模的验证方法。',
    result: ['Query 92.3%', 'Seed +37%', 'GRPO 观测', '3 万条对战数据'],
  },
  {
    label: 'SCALE',
    title: '把验证过的能力接到增长和交付场景',
    company: '美团 / 百度 / 小米',
    text: '在 Manus 定制交付、PromptKey 海外内容增长、TikTok Shop 运营和达人建联中，把 AI 能力接到客户交付、下载、播放、GMV、ROI 和转化指标。',
    result: ['Manus L2', '下载 12w+', 'GMV 180w+', 'SEO 推荐 2 倍'],
  },
];

const timeline = [
  {
    date: '2026.03 - 2026.08',
    company: '字节跳动',
    role: '豆包 × 飞书 · AI 大模型产品经理',
    text: 'Docs AI、飞书画板、Word Agent 与 SVG 模型对齐训练。',
    tags: ['Agent 评测', 'SFT / DPO / GRPO', 'Seed 画板'],
  },
  {
    date: '2025.10 - 2026.01',
    company: '百度',
    role: 'FaceMoji · AI Agent 产品经理',
    text: 'AI Native 协同、PromptKey / Sora Agent 与海外内容增长。',
    tags: ['AI Coding', 'PromptKey', '12w+ 下载'],
  },
  {
    date: '2025.06 - 2025.09',
    company: '美团',
    role: '点评事业部 · AI 产品经理',
    text: 'AI 红人营销 Agent、Lillian 与 Manus L2 定制交付。',
    tags: ['Jira PRD', '定制交付', 'ROI +18%'],
  },
  {
    date: '2025.02 - 2025.06',
    company: '小米',
    role: '北美挂烫机 · AI 产品经理 & 增长',
    text: 'RAG 工作流、TikTok Shop 增长和 RPA 达人建联。',
    tags: ['RAG Workflow', 'RPA', 'GMV 180w+'],
  },
];

const experienceFocus = [
  {
    index: '01',
    label: '大模型办公产品',
    company: '字节跳动 · 豆包 × 飞书',
    title: 'Agent 评测、模型对齐与文档编辑',
    detail: '负责 Docs AI 伴写伴读、Seed 画板生成与二次编辑、SVG LoRA 微调、Word Agent 评测体系，把生成能力推进到可评测、可准出、可迭代。',
    result: 'Query 可用率 92.3% · Seed 整体效果 +37% · 50+ Word Case',
    stack: ['LLM-as-Judge', 'VLM', 'SFT/DPO/GRPO', 'OOXML'],
  },
  {
    index: '02',
    label: 'AI Native 原型',
    company: '百度 · FaceMoji',
    title: 'AI Coding 协同与 PromptKey 增长',
    detail: '用 Cursor、Flutter、Figma Make 快速落地产品 Demo，参与 PromptKey Agent 0-1 构建，覆盖 Sora/Veo3 提示词框架与半自动化评分。',
    result: '3 个产品上线迭代 · PromptKey 海外下载 12w+',
    stack: ['Cursor', 'Flutter', 'Figma Make', 'N8N'],
  },
  {
    index: '03',
    label: '商业化 Agent 交付',
    company: '美团 · 点评事业部',
    title: '红人营销 Agent 与 Manus 定制交付',
    detail: '负责 AI 红人营销 Agent 主站和 Lillian 工具需求管理，完成大客户 Manus L2 定制化交付，并推动跨产品功能测试与 SEO/GEO 流量增长。',
    result: '15+ 核心需求 · ROI +18% · 搜索推荐率 2 倍',
    stack: ['Jira', 'PRD', 'Prompt 调优', 'SEO/GEO'],
  },
  {
    index: '04',
    label: '增长自动化',
    company: '小米 · 北美增长',
    title: 'RAG Workflow 与 RPA 达人建联',
    detail: '构建竞品分析、用户画像与评论分析 Agent，用 RAG 整合行业报告、评论库和竞品动态，并用 RPA 自动化达人建联与催评。',
    result: '单 SKU GMV 180w+ · 5w+ 红人库 · ROI 12-17',
    stack: ['RAG', 'AI 打标', '影刀 RPA', 'TikTok Shop'],
  },
];

const strengths = [
  ['01', '产品判断与结构化表达', '能把复杂业务拆成场景、角色、链路、边界和验收标准，形成研发可执行的 PRD。', ['Jira', 'Axure / Figma', '需求评审']],
  ['02', '数据敏感与评测意识', '有经济学、统计和机器学习背景，能用指标、样本、打标和模型分析验证产品判断。', ['Python', 'SAS', 'GBM']],
  ['03', 'AI 工具实操密度', '不是只写概念，能实际使用 Cursor、Codex、Figma Make、N8N、ComfyUI 等工具推进产出。', ['Codex', 'Cursor', 'ComfyUI']],
  ['04', '跨团队推进与交付', '覆盖产品、设计、研发、测试、运营和客户侧沟通，能把不确定需求推进到上线交付。', ['跨团队评审', '客户定制', '准出标准']],
  ['05', '海外市场与内容理解', '做过海外创作者工具、TikTok Shop、SEO/GEO 和内容增长，理解 AI 产品如何进入真实市场。', ['IELTS 7.0', 'TikTok', 'SEO/GEO']],
];

function Nav() {
  const goToSection = (event, id) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.pushState(null, '', `#${id}`);
  };

  return (
    <header className="nav">
      <a href="#home" className="logo" onClick={(event) => goToSection(event, 'home')}><i /> FELIX / AI PM</a>
      <nav>
        <a href="#experience" onClick={(event) => goToSection(event, 'experience')}>工作经历</a>
        <a href="#works" onClick={(event) => goToSection(event, 'works')}>精选作品</a>
        <a href="#strengths" onClick={(event) => goToSection(event, 'strengths')}>个人优势</a>
      </nav>
      <a href="#contact" className="contact-pill" onClick={(event) => goToSection(event, 'contact')}>联系我</a>
    </header>
  );
}

function Hero() {
  const heroRef = useRef(null);
  const video = useRef(null);
  const fillVideo = useRef(null);
  const edgeVideo = useRef(null);
  const [sound, setSound] = useState(false);
  const [activeWork, setActiveWork] = useState(null);
  useEffect(() => {
    document.body.classList.toggle('modal-open', Boolean(activeWork));
    return () => document.body.classList.remove('modal-open');
  }, [activeWork]);

  useEffect(() => {
    let timer = 0;
    const syncVideos = () => {
      const master = video.current;
      const followers = [fillVideo.current, edgeVideo.current].filter(Boolean);
      if (master) {
        followers.forEach((item) => {
          item.playbackRate = master.playbackRate;
          item.muted = true;
          if (Number.isFinite(master.currentTime) && Math.abs(item.currentTime - master.currentTime) > 0.18) {
            item.currentTime = master.currentTime;
          }
          if (!master.paused && item.paused) {
            item.play().catch(() => {});
          }
          if (master.paused && !item.paused) {
            item.pause();
          }
        });
      }
    };

    const master = video.current;
    const heroNode = heroRef.current;
    syncVideos();
    timer = window.setInterval(syncVideos, 700);
    master?.addEventListener('play', syncVideos);
    master?.addEventListener('pause', syncVideos);
    master?.addEventListener('seeking', syncVideos);
    master?.addEventListener('ratechange', syncVideos);

    const viewportObserver = new IntersectionObserver(([entry]) => {
      const allVideos = [master, fillVideo.current, edgeVideo.current].filter(Boolean);
      if (entry.isIntersecting) {
        allVideos.forEach((item) => item.play().catch(() => {}));
        syncVideos();
      } else {
        allVideos.forEach((item) => item.pause());
      }
    }, { threshold: 0.08 });
    if (heroNode) viewportObserver.observe(heroNode);

    return () => {
      window.clearInterval(timer);
      viewportObserver.disconnect();
      master?.removeEventListener('play', syncVideos);
      master?.removeEventListener('pause', syncVideos);
      master?.removeEventListener('seeking', syncVideos);
      master?.removeEventListener('ratechange', syncVideos);
    };
  }, []);

  const toggleSound = async () => {
    if (!video.current) return;
    const next = !sound;
    video.current.muted = !next;
    video.current.volume = next ? 0.72 : 0;
    try {
      await video.current.play();
      setSound(next);
    } catch {
      video.current.muted = true;
      setSound(false);
    }
  };

  const workModal = activeWork ? createPortal(
    <div className="work-modal" role="dialog" aria-modal="true" aria-label={`${activeWork.title} 项目展示`}>
      <article>
        <button type="button" className="modal-close" onClick={() => setActiveWork(null)} aria-label="关闭项目展示"><X size={20} /></button>
        <div className="modal-topline">
          <span>SELECTED WORK</span>
          <b>{activeWork.meta}</b>
        </div>
        <div className="modal-visual" style={{ '--modal-image': `url(${activeWork.image})` }}>
          <span>PROJECT PREVIEW</span>
          <h3>{activeWork.title}</h3>
        </div>
        <div className="modal-copy">
          <small>PRODUCT CASE / 2026</small>
          <h2>{activeWork.title}</h2>
          <p>{activeWork.description}</p>
          <ul>{(activeWork.details || []).map((item) => <li key={item}>{item}</li>)}</ul>
          <strong>{activeWork.result}</strong>
          <div>{activeWork.stack.map((item) => <b key={item}>{item}</b>)}</div>
        </div>
      </article>
    </div>,
    document.body,
  ) : null;

  return (
    <>
      <section ref={heroRef} id="home" className={`hero${activeWork ? ' is-modal-open' : ''}`}>
        <video ref={fillVideo} className="hero-video-fill" src={asset('nula.mp4')} autoPlay loop muted playsInline preload="auto" aria-hidden="true" />
        <div className="hero-video-focus" aria-hidden="true">
          <video ref={edgeVideo} className="hero-video-edge" src={asset('nula.mp4')} autoPlay loop muted playsInline preload="auto" />
          <video ref={video} className="hero-video" src={asset('nula.mp4')} autoPlay loop muted playsInline preload="auto" />
        </div>
        <div className="hero-filter" />
        <div className="hero-frame">
          <div className="hero-design-layer" aria-hidden="true" />
          <div className="hero-title">
            <p>PORTFOLIO / 2026</p>
            <h1><span>FELIX</span><span>ZHANG</span></h1>
            <em>用大模型能力搭建可评测、可交付、可商业化的 AI 产品。</em>
          </div>
          <div className="hero-capability-map" aria-label="AI 产品能力闭环">
            <span>AI PM OPERATING LOOP</span>
            <ol>
              <li><b>定义问题</b><small>场景拆解 / PRD / 边界</small></li>
              <li><b>构建 Agent</b><small>上下文 / 工具 / Skill</small></li>
              <li><b>验证效果</b><small>评测集 / 机评 / 准出</small></li>
              <li><b>对齐交付</b><small>SFT / DPO / GRPO</small></li>
            </ol>
          </div>
          <aside className="nula-panel">
            <div className="nula-panel-head">
              <span>FEATURED IP / 01</span>
            </div>
            <strong>NULA</strong>
            <button className="sound-button" type="button" onClick={toggleSound} aria-label={sound ? '关闭原声' : '开启原声'}>
              {sound ? <Volume2 size={22} /> : <VolumeX size={22} />}
            </button>
            <p>视频来自原创虚拟数字人产品——NULA，荣获 2025 年第二届 TopKlout AI 数字人大赛一等奖，IP 凭潜力价值与北京天下秀公司签约。</p>
            <div className="nula-specs">
              <span><small>AWARD</small><b>TopKlout 一等奖</b></span>
              <span><small>STATUS</small><b>天下秀签约 IP</b></span>
            </div>
            <div className="nula-stack">
              <small>技术栈：</small>
              <div>{['Higgsfield', 'Sora', 'Suno', 'ComfyUI', 'Heygen'].map((item) => <b key={item}>{item}</b>)}</div>
            </div>
          </aside>
          <div className="hero-actions">
            <a href="#works" className="hero-link">查看项目 <ArrowUpRight size={17} /></a>
            <a href="#experience" className="hero-secondary">了解经历</a>
          </div>
        </div>
        <div className="hero-card-rail" aria-label="精选项目缩略">
          <div className="hero-card-track">
            {[...heroHighlights, ...heroHighlights].map((item, index) => (
              <button type="button" key={`${item.title}-${index}`} style={{ '--rail-image': `url(${item.image})` }} onClick={() => setActiveWork(item)}>
                <span>{item.title}</span>
                <b>{item.meta}</b>
              </button>
            ))}
          </div>
        </div>
        <a className="down-mark" href="#experience" aria-label="向下查看"><ArrowDownRight size={24} /></a>
      </section>
      {workModal}
    </>
  );
}

function Experience() {
  return (
    <section id="experience" className="experience page-section">
      <div className="section-wrap">
        <div className="section-title"><h2>WORK EXPERIENCE <i>↘</i></h2><span>个人经历</span></div>
        <div className="experience-main">
          <div className="experience-copy">
            <small>ABOUT ME</small>
            <h3>Hi, I am Felix Zhang!</h3>
            <p>我叫张鑫，我做的是 AI 产品经理：把大模型能力从“能生成”推进到“可评测、可上线、可交付”。项目覆盖飞书 / 豆包 / Seed、方舟 Ark、FaceMoji、红人营销 Agent、小米海外增长和原创数字人 IP。</p>
            <div className="info-grid"><span>当前身份<b>AI Product Manager</b></span><span>服务方向<b>Agent / Eval / RL / Growth</b></span><span>电话<b>+86 159-3241-5013</b></span><span>邮箱<b>phoenixoooe@gmail.com</b></span></div>
            <div className="number-row"><span><b>92.3%</b>Query 可用率</span><span><b>12w+</b>海外下载</span><span><b>5w+</b>红人库</span></div>
            <div className="building-row"><small>NOW BUILDING</small><b>Docs AI</b><b>Seed 画板</b><b>SVG GRPO</b><b>NULA IP</b></div>
            <div className="experience-focus" aria-label="核心能力与项目证明">
              {experienceFocus.map((item) => (
                <article key={item.label}>
                  <div className="focus-head"><span>{item.index}</span><small>{item.label}</small></div>
                  <b>{item.company}</b>
                  <h4>{item.title}</h4>
                  <p>{item.detail}</p>
                  <strong>{item.result}</strong>
                  <div>{item.stack.map((tag) => <em key={tag}>{tag}</em>)}</div>
                </article>
              ))}
            </div>
          </div>
          <div className="experience-visual" style={{ '--portrait-image': `url(${asset('felix-dog-avatar.png')})` }} aria-hidden="true">
            <h4>AI<br />PRODUCT<br />SYSTEMS</h4>
            <div><b>EVALUATION</b><b>AGENT</b><b>ALIGNMENT</b><b>GROWTH</b></div>
          </div>
        </div>
        <div className="career">
          <small>CAREER PATH</small>
          <div className="career-track">
            {timeline.map((item, index) => (
              <article key={item.company}>
                <div className="career-node"><span>0{index + 1}</span></div>
                <div className="career-card">
                  <time>{item.date}</time>
                  <h3>{item.company}</h3>
                  <b>{item.role}</b>
                  <p>{item.text}</p>
                  <div>{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Works() {
  return (
    <section id="works" className="works page-section">
      <div className="section-wrap">
        <div className="section-title"><h2>SELECTED WORKS <i>↘</i></h2><span>精选项目</span></div>
        <div className="work-mosaic">
          {workCards.map((card) => <article className={`work-tile ${card.className}`} key={card.title} style={{ '--tile-image': `url(${card.image})` }}><div className="tile-copy"><span>{card.company}</span><h3>{card.title}</h3><p>{card.text}</p><b>{card.result}</b></div></article>)}
        </div>
        <div className="work-index"><span>字节跳动 / 百度 / 美团 / 小米 / 个人项目</span><span>Agent · Evaluation · Alignment · Growth</span></div>
        <div className="capability-map">
          {capabilityProjects.map((group, index) => (
            <article key={group.name}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{group.name}</h3>
              {group.cases.map(([company, project, text]) => (
                <div className="capability-case" key={`${company}-${project}`}>
                  <b>{company}</b>
                  <strong>{project}</strong>
                  <p>{text}</p>
                </div>
              ))}
              <div className="capability-bottom">
                <small>{group.signal}</small>
                <strong>{group.metric}</strong>
                <div className="capability-tags">{group.stack.map((item) => <b key={item}>{item}</b>)}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Evidence() {
  return (
    <section className="evidence page-section">
      <div className="section-wrap">
        <div className="evidence-heading">
          <span>CAPABILITY SYSTEM / 03</span>
          <h2><span>我如何把 AI 能力</span><strong>落地成真实产品</strong><i>。</i></h2>
          <p>从问题定义、模型评测、Agent 交付到增长验证，每一步都对应真实公司、真实项目和可量化结果。</p>
        </div>
        <div className="evidence-grid">
          {evidenceModules.map((item, index) => (
            <article key={item.label}>
              <div className="evidence-index">0{index + 1}</div>
              <small>{item.label}</small>
              <h3>{item.title}</h3>
              <b>{item.company}</b>
              <p>{item.text}</p>
              <div>
                {item.result.map((metric) => <span key={metric}>{metric}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Strengths() {
  return (
    <section id="strengths" className="strengths page-section">
      <div className="section-wrap">
        <div className="section-title"><h2>CORE STRENGTHS <i>↘</i></h2><span>个人优势</span></div>
        <div className="strength-grid">{strengths.map(([id, title, text, strips]) => <article key={id}><span>{id}</span><small>CORE</small><h3>{title}<i>·</i></h3><p>{text}</p><div className="strength-strips">{strips.map((item) => <b key={item}>{item}</b>)}</div><div className="strength-shape" /></article>)}</div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact page-section"><div className="contact-light" /><div className="contact-wrap"><div><span>联系方式</span><h2>LET'S BUILD<br />BETTER <em>AI</em><br />PRODUCTS <i>↘</i></h2><b>Felix Zhang</b></div><aside><strong>CONTACT</strong><h3>张鑫 Felix Zhang</h3><p>手机：+86 159-3241-5013</p><p>邮箱：phoenixoooe@gmail.com</p><p>地点：深圳 / 香港</p><small>AI Product Manager</small></aside></div></section>
  );
}

function App() {
  useEffect(() => {
    const preloadVideo = document.createElement('link');
    preloadVideo.rel = 'preload';
    preloadVideo.as = 'video';
    preloadVideo.href = asset('nula.mp4');
    preloadVideo.type = 'video/mp4';
    document.head.appendChild(preloadVideo);

    const resetHorizontalScroll = () => {
      document.documentElement.scrollLeft = 0;
      document.body.scrollLeft = 0;
      window.scrollTo({ left: 0, top: window.scrollY });
    };
    resetHorizontalScroll();
    window.addEventListener('hashchange', resetHorizontalScroll);
    window.addEventListener('resize', resetHorizontalScroll);

    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.16, rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('.page-section .section-wrap, .contact-wrap').forEach((target) => observer.observe(target));
    return () => {
      preloadVideo.remove();
      observer.disconnect();
      window.removeEventListener('hashchange', resetHorizontalScroll);
      window.removeEventListener('resize', resetHorizontalScroll);
    };
  }, []);
  return <main className="site-shell"><Nav /><Hero /><Experience /><Works /><Evidence /><Strengths /><Contact /></main>;
}

createRoot(document.getElementById('root')).render(<App />);
