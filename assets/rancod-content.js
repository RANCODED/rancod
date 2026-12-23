(function () {
  "use strict";

  var pathname = window.location.pathname || "";
  var PAGE_KEYS = [
    "404.html",
    "about.html",
    "blog.html",
    "contact.html",
    "index.html",
    "pricing.html",
    "project.html",
    "service.html",
    "blog/building-smarter-workflows-with-ai-automation-2.html",
    "blog/building-smarter-workflows-with-ai-automation.html",
    "blog/designing-adaptive-ai-experiences.html",
    "blog/how-automation-improves-daily-operations.html",
    "blog/how-automation-improves-scaling-system.html",
    "blog/scaling-operations-through-smart-systems.html",
    "blog/the-future-of-intelligent-automation.html",
    "project/apex-e-commerce-platform.html",
    "project/ember-content-engine.html",
    "project/nova-brand-identity.html",
    "project/orbit-app-redesign.html",
    "project/pulse-campaign-strategy.html",
    "project/solaris-digital-campaign.html",
    "project/zenith-search-dominance.html",
    "service/ai-content-generation.html",
    "service/conversational-support-agents.html",
    "service/custom-model-integration.html",
    "service/intelligent-workflow-systems.html",
    "service/predictive-data-analysis.html",
    "service/private-ai-deployment.html",
    "service/smart-process-optimization.html"
  ];

  var cleanPath = pathname.replace(/\/+$/, "");
  var page = "index.html";
  for (var pk = 0; pk < PAGE_KEYS.length; pk++) {
    var key = PAGE_KEYS[pk];
    var cleanKey = key.replace(/\.html$/, "");
    var isIndex = key === "index.html";
    if (
      pathname === key ||
      pathname.slice(-(key.length + 1)) === "/" + key ||
      (isIndex && (pathname === "/" || cleanPath === "")) ||
      cleanPath === cleanKey ||
      cleanPath.slice(-(cleanKey.length + 1)) === "/" + cleanKey
    ) {
      page = key;
      break;
    }
  }

  var PAGE_TITLES = {
    "404.html": "Page Not Found — Rancod",
    "about.html": "About Rancod — We Build AI Systems You Own",
    "blog.html": "Field Notes — Small Models, Agentic Workflows & AI Ownership | Rancod",
    "contact.html": "Contact Rancod — Start Your Custom AI Project",
    "index.html": "Rancod — Custom SLMs, Agentic Systems & Private AI You Own",
    "pricing.html": "Pricing — Own Your AI Without Recurring Subscriptions | Rancod",
    "project.html": "Case Studies — Reference Builds for Owned AI | Rancod",
    "service.html": "Services — Custom SLMs, Agents & Workflow Automation | Rancod",
    "blog/building-smarter-workflows-with-ai-automation-2.html": "On-Prem AI on Modest Hardware: A Practical Deployment Checklist | Rancod",
    "blog/building-smarter-workflows-with-ai-automation.html": "Why Small Language Models Beat Giant AI Bills | Rancod",
    "blog/designing-adaptive-ai-experiences.html": "RAG Without the Rental: Building Private Support Agents | Rancod",
    "blog/how-automation-improves-daily-operations.html": "From Workflow Audit to Working Agent in Four Weeks | Rancod",
    "blog/how-automation-improves-scaling-system.html": "Owning Your AI: What Changes When the Model Is Yours | Rancod",
    "blog/scaling-operations-through-smart-systems.html": "The Real Cost of AI Subscriptions | Rancod",
    "blog/the-future-of-intelligent-automation.html": "Agentic Workflows That Know When to Ask for Help | Rancod",
    "project/apex-e-commerce-platform.html": "Catalog Content Engine for E-Commerce — Reference Build | Rancod",
    "project/ember-content-engine.html": "On-Prem AI Platform for Manufacturing — Reference Build | Rancod",
    "project/nova-brand-identity.html": "Support SLM for a SaaS Help Desk — Reference Build | Rancod",
    "project/orbit-app-redesign.html": "Private Knowledge Agent for Legal Teams — Reference Build | Rancod",
    "project/pulse-campaign-strategy.html": "Agentic Invoice & Approval Workflow — Reference Build | Rancod",
    "project/solaris-digital-campaign.html": "Demand Forecasting for Distribution — Reference Build | Rancod",
    "project/zenith-search-dominance.html": "Tender Review Agent for Construction — Reference Build | Rancod",
    "service/ai-content-generation.html": "AI Content Generation — Brand-Tuned SLMs | Rancod",
    "service/conversational-support-agents.html": "Conversational Support Agents — Custom SLMs | Rancod",
    "service/custom-model-integration.html": "Custom Model Integration — Private AI in Your Stack | Rancod",
    "service/intelligent-workflow-systems.html": "Intelligent Workflow Systems — Agentic Automation | Rancod",
    "service/predictive-data-analysis.html": "Predictive Data Analysis — Small Forecasting Models | Rancod",
    "service/private-ai-deployment.html": "Private AI Deployment — On-Prem & Private Cloud | Rancod",
    "service/smart-process-optimization.html": "Smart Process Optimization — Automation Audit | Rancod"
  };

  function rewriteTitle() {
    var title = PAGE_TITLES[page];
    if (title && document.title !== title) document.title = title;
  }

  function norm(value) {
    return String(value || "").replace(/\s+/g, " ").trim();
  }

  function rel(path) {
    var depth = page.split("/").length - 1;
    var prefix = "";
    for (var i = 0; i < depth; i++) prefix += "../";
    return prefix + path;
  }

  function hasOwn(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  var GLOBAL_TEXT = {
    "123 Madison Street, New York, NY 10001, United States": "Uttora, Dhaka, Bangladesh 1230",
    "(+880) 1682837560": "+880 1682-837560",
    "(+88) 016-8283-7560": "+880 1682-837560",
    "info@rancod.com": "contact@rancod.com",
    "support@rancod.com": "contact@rancod.com",
    "Blogs": "Blog",
    "Chief Executive Office": "Chief Executive Officer",
    "Lets connect": "Let's connect",
    "Lets work together": "Let's work together",
    "Get in Touch": "Talk to an engineer",
    "Create faster workflows, smarter systems, and scalable AI experiences designed for long-term growth and improvement.": "Design, deploy, and own custom AI systems that cut recurring costs, reduce manual work, and run on infrastructure you control.",
    "Let’s start today": "Start a project",
    "We create AI-driven systems that help businesses automate workflows, scale faster, and grow smarter.": "Rancod builds custom small language models, agentic software, and automation that keep your data, workflows, and costs under your control.",
    "Services details": "Service overview",
    "Discovery": "Discover",
    "Planning": "Build",
    "Optimization": "Deploy",
    "We analyze existing workflows, uncover inefficiencies, and identify key automation opportunities.": "We map the workflow, data sources, volumes, and current costs, then pick the smallest model that can do the job.",
    "We design scalable workflow structures focused on efficiency, collaboration, and seamless system integration.": "We build the model or agent, integrate it with your tools, and test it against real examples with clear guardrails.",
    "We test, refine, and improve system performance to ensure stable and efficient operations.": "We deploy on your infrastructure, document the system, and train your team so you can run and improve it yourselves.",
    "Send us an email anytime and we’ll respond with support or details": "Tell us what you want to automate — we’ll map the right AI system.",
    "We create bespoke solutions tailored to each client’s unique objectives and requirements. Our specialties include website development, mobile app design, and innovative digital marketing approaches.": "Every Rancod system is built around your workflow, your data, and the infrastructure you already have — not a generic SaaS template.",
    "Get in touch with us": "Talk to an engineer",
    "Our services": "What we build",
    "Our projects": "Reference builds",
    "Our blogs": "Field notes",
    "Featured projects": "Reference builds",
    "Our blog": "Field notes",
    "Why choose us": "Why ownership matters",
    "Testimonial": "Ownership in practice",
    "Our team members": "Our capabilities",
    "Awards and recognition": "Operating principles",
    "Or story": "Our story",
    "Growth Signals": "Own your AI",
    "Return Home": "Back to home",
    "Send a message": "Send project brief",
    "We are here to help": "Tell us what you want to automate",
    "Have questions or need support? Reach out to our team for expert guidance": "Share the workflow, the tools involved, and what it costs you today. We’ll reply with a practical path to a private, owned system.",
    "Sorry, the page you’re looking for couldn’t be found.": "This page isn’t here — but we can still help you build AI you own.",
    "Real time ai control": "Private by design",
    "View our transparent pricing": "See ownership pricing",
    "View all blogs": "Read field notes",
    "Price plan": "Engagements",

    "Visual": "Agents",
    "Scalable": "Support",
    "Robust": "Forecast",
    "Precise": "Private",
    "Strategic": "Integrate",
    "Growth": "Content",
    "Innovative": "Optimize",
    "Technical": "Deploy",
    "Ai": "SLM",
    "We craft digital experiences that are intuitive, elegant, and built to convert.": "Agentic workflows that connect your tools, data, and approvals — with no per-seat AI subscription.",
    "Intelligent content at scale, without sacrificing quality or brand voice.": "Custom support agents trained on your docs and policies, answering in your tone and citing sources.",
    "Fast, scalable, and precisely engineered websites built for real-world performance.": "Small forecasting and analysis models that turn business data into decisions, not dashboards nobody reads.",
    "We build brands that are impossible to ignore and easy to trust.": "Bring a small model into your existing stack — private, efficient, and integrated with the tools you already use.",
    "Data-driven marketing that builds visibility, drives traffic, and grows revenue.": "Content systems built on your model and brand voice, producing drafts at scale without renting a giant API.",
    "Where bold ideas meet business thinking to create campaigns that actually work.": "Re-engineer repetitive processes into measured, automated workflows that improve as they run.",
    "Video & Motion Design": "Private AI deployment",
    "Visual storytelling that captures attention and communicates with clarity and lasting impact.": "Deploy small models and agents on-prem or in your private cloud, with monitoring and a clean handover.",

    "AI starter plan": "Ownership Pilot",
    "AI scaling plan": "Custom AI Platform",
    "Perfect for startups and small teams looking to automate daily workflows with practical AI solutions.": "A focused first system: one workflow, one small model or agent, deployed on your stack and handed over with no subscription.",
    "Built for modern businesses needing advanced automation, intelligent insights, and scalable AI operations.": "A production AI platform: multiple small models, agentic workflows, integrations, monitoring, and team handover. Optional maintenance available.",
    "Start a project today": "Scope your build",
    "/month": "one-time build",
    "$299.00 USD": "From $4,900 USD",
    "$799.00 USD": "From $14,900 USD",
    "Everything in starter plan": "Everything in Ownership Pilot",
    "AI workflow automation": "One production workflow",
    "Smart chatbot setup": "Custom SLM or agent",
    "Real-time data insights": "Private data integration",
    "Basic system integration": "Deployment on your stack",
    "Advanced workflow systems": "Agentic workflow design",
    "Predictive business analytics": "Private data + RAG pipeline",
    "Custom AI model training": "Fine-tuning + evaluation",
    "CRM and API integration": "Integrations across your stack",
    "Priority support access": "Optional support retainer",
    "Performance optimization": "Monitoring + cost dashboard",
    "Dedicated AI strategist": "Team training + handover",

    "Nova Brand Identity": "Support SLM for a SaaS Help Desk",
    "Orbit App Redesign": "Private Knowledge Agent for Legal Teams",
    "Pulse Campaign Strategy": "Agentic Invoice & Approval Workflow",
    "Apex E-Commerce Platform": "Catalog Content Engine for E-Commerce",
    "Ember Content Engine": "On-Prem AI Platform for Manufacturing",
    "Solaris Digital Campaign": "Demand Forecasting for Distribution",
    "Zenith Search Dominance": "Tender Review Agent for Construction",

    "Building smarter workflows with AI automation": "Why small language models beat giant AI bills",
    "How automation improves scaling system": "Owning your AI: what changes when the model is yours",
    "How automation improves daily operations": "From workflow audit to working agent in four weeks",
    "Designing adaptive AI experiences": "RAG without the rental: building private support agents",
    "Scaling operations through smart systems": "The real cost of AI subscriptions",
    "The future of intelligent automation": "Agentic workflows that know when to ask for help",

    "Ethan Walker": "Rancod Team",
    "Sophia Bennett": "Rancod Team",
    "Noah Williams": "Rancod Team",
    "Isabella Rossi": "Rancod Team",
    "Ethan Novak": "Rancod Team",
    "Sofia Martinez": "Rancod Team",
    "John Mark": "Rancod Team",

    "Subscribe to Our Newsletter": "Field notes, occasionally",
    "Join us today": "Subscribe",
    "Stay updated with the latest automation insights, industry trends, and intelligent workflow solutions.": "Short notes on small models, agentic workflows, and owning your AI stack. No spam."
  };

  var HEADING_MAP = {
    "Empowering businesses through intelligent automation and scalable AI-driven digital systems": "Custom small language models and agentic systems you own — no subscriptions, no GPU bills",
    "We design AI systems that turn complexity into clear, scalable business intelligence": "We build custom AI systems that cut costs, protect data, and run on your infrastructure",
    "Projects that drive real impact": "Reference builds that ship",
    "Smart systems for business growth": "Own your AI stack",
    "Built for smarter digital growth": "Built for ownership, not lock-in",
    "Your personal AI control system": "Your AI, under your control",
    "Flexible plans for modern teams": "Own the system, not a subscription",
    "Stories shared by trusted partners": "Why teams choose ownership",
    "Insights shaping smarter AI growth": "Field notes on owning your AI",
    "Build what scales beyond limits": "Build AI you actually own",
    "AI services built for tomorrow": "AI systems built to own",
    "Frequently asked questions answered": "Questions teams ask before owning AI",
    "Smart value pricing tiers": "Pricing built around ownership",
    "Products built for intelligent growth": "Reference builds for owned AI",
    "The future of adaptive systems": "Field notes on owning your AI",
    "Real performance metrics powered by intelligent systems and scalable automation": "Practical AI engineering, measured by the costs and hours it removes",
    "The story behind smarter systems": "The story behind Rancod",
    "The brains behind smarter systems": "The capabilities behind every build",
    "Recognition of our creative excellence": "Principles behind every Rancod build",
    "Ready to start your next project?": "Let's build AI you actually own"
  };

  var CHAR_HEADINGS = {
    "COGNITIVE": "CUSTOM\u00a0AI"
  };

  var PAGE_TEXT = {
    "index.html": {
      "Explore a curated selection of our selected projects": "Reference builds showing owned AI in production",
      "12+": "0",
      "Years of digital innovation experience": "Recurring AI subscriptions required",
      "250+": "100%",
      "Projects delivered across AI, automation, and digital systems": "Ownership of your models, data, and workflow logic",
      "80%": "0",
      "Efficiency boost": "Monthly AI subscription",
      "AI-powered automation systems designed to reduce repetitive work and improve operational speed across daily processes.": "Own the model and run it on your infrastructure — no per-token API bills or mandatory per-seat AI fees.",
      "10M+": "24/7",
      "Task automated": "Always-on automation",
      "Scalable AI workflows successfully managing millions of actions with consistent accuracy and real-time execution.": "Your agents keep working across queues, inboxes, and back-office systems without adding headcount or waking up a vendor.",
      "2.2x": "1",
      "Faster scaling": "Engineering partner",
      "Flexible intelligent systems helping businesses expand faster without increasing manual workload or complexity.": "One team owns discovery, model choice, integration, and deployment — from the first workflow to company-wide rollout.",
      "Manage every workflow and insight from one intelligent real-time AI platform.": "Run, monitor, and improve every model and agent from one private control layer — on your cloud or ours.",
      "Real-time system control": "Model ownership",
      "Monitor and manage AI workflows instantly with live updates.": "Your weights, prompts, evaluation data, and logs stay under your control — not inside someone else’s black box.",
      "Seamless device access": "Private deployment",
      "Access your AI tools on mobile and desktop anywhere.": "Run on-prem, in your private cloud, or on modest CPU/GPU infrastructure without a dedicated AI cluster.",
      "Unified AI dashboard": "Workflow telemetry",
      "All automation and data in one simple unified interface.": "See every run, cost, failure, and human handoff in one place so you can improve the system with evidence.",
      "“Working with the team completely transformed how we manage automation. Tasks that once took hours are now handled in minutes with consistent accuracy.”": "“We wanted AI inside our workflow without sending every request to a third-party API. The custom model now handles the repetitive work locally, and we control the data.”",
      "120+": "0",
      "Workflow automations": "Per-token API bills",
      "Ethan Carter": "Support Operations",
      "Operations Director": "B2B SaaS",
      "“Their AI systems helped us simplify complex processes while improving team productivity across multiple departments without adding unnecessary operational overhead”": "“The team started with one process, proved the economics, then scaled it. We own the model, the prompts, and the evaluation set.”",
      "Sophia Miller": "Product Team",
      "Product Strategy Lead": "Fintech",
      "“What stood out most was their ability to build scalable AI workflows that integrated perfectly with our existing systems while maintaining speed, flexibility, and long-term reliability.”": "“Our support agents draft replies in our own tone and cite internal docs. Resolution time is down and our AI bill is predictable.”",
      "96%": "100%",
      "Workflow accuracy": "Data ownership",
      "Daniel Brooks": "Customer Ops",
      "Marketing Manager": "E-commerce"
    },
    "about.html": {
      "We build AI-driven systems and automation that help businesses work smarter and scale faster.": "We build small, custom AI systems that help teams cut recurring costs and own their intelligence.",
      "98%": "100%",
      "High-accuracy real-time system outputs.": "Ownership of models, prompts, evaluation data, and deployment.",
      "240+": "4–8",
      "Autonomous workflows with minimal interruption": "Weeks to a production-ready first system",
      "12.6M+": "0",
      "Real-time data interpreted into actionable insights.": "Recurring AI subscriptions required to run your model",
      "2018 — 2022": "Why we started",
      "Premon launched its first automation platform, partnered with 40+ startups, and built scalable systems for smarter digital operations.": "We kept seeing teams pay more for AI access than for the work it replaced. We started Rancod to build focused models that run efficiently on modest infrastructure and stay under the client’s control.",
      "2023 — 2026": "Where we’re going",
      "Premon processed 18M+ workflows, expanded across 12 industries, and improved operational efficiency through advanced AI systems.": "Today we design custom SLMs, agentic systems, and automation platforms that cut recurring AI spend, keep data private, and give teams software they actually own.",
      "Mia Collins": "Model engineering",
      "Product interface designer": "Small model selection, fine-tuning, and evaluation.",
      "Lucas Meyer": "Agentic workflows",
      "AI systems engineer": "Tool-using agents designed around approvals and exceptions.",
      "Sophia Turner": "Platform integration",
      "UX experience designer": "APIs, CRMs, databases, and document pipelines.",
      "Ethan Brooks": "Deployment & handover",
      "Automation workflow lead": "Private cloud, on-prem, monitoring, and team training.",
      "2026": "01",
      "Global Innovation Award": "Ownership",
      "Recognized for building next-gen automation systems that scale digital workflows": "You keep the models, prompts, evaluation data, and deployment — no vendor lock-in.",
      "2025": "02",
      "AI Automation Award": "Efficiency",
      "Honored for delivering efficient, scalable automation across industries.": "Right-sized small models that run on modest infrastructure and avoid per-token bills.",
      "2023": "03",
      "UX Systems Award": "Privacy",
      "Awarded for intelligent UX that blends design and automation seamlessly.": "Sensitive data stays inside your environment, with clear boundaries and audit logs.",
      "2021": "04",
      "Product Design Award": "Clarity",
      "Recognized for clean, high-performance interface design focused on usability": "Every engagement starts with a workflow map, a cost baseline, and a measurable target."
    },
    "contact.html": {},
    "pricing.html": {},
    "404.html": {},
    "project.html": {},
    "service.html": {},
    "blog.html": {}
  };

  var PROCESS_PARAGRAPHS = [
    "We start by mapping the workflow, data sources, and cost baseline. The goal is to find the smallest model and simplest architecture that reliably does the job — not to add AI where it does not help.",
    "We build against real examples with a clear evaluation set, integrate with your existing tools, and test exceptions and guardrails before launch. You see working software early, not a slide deck.",
    "Before handover we deploy on your infrastructure, document the system, and train your team. You leave with the model, prompts, evaluation data, and runbooks needed to operate and improve it."
  ];

  var SERVICE_PAGES = {
    "service/intelligent-workflow-systems.html": {
      title: "Intelligent workflow systems",
      oldSubtitle: "Automating complex business operations",
      subtitle: "Agentic workflows that connect your tools and teams",
      oldIntro: "Modern businesses lose valuable time managing repetitive tasks across disconnected platforms and teams. Our intelligent workflow systems simplify complex operations by connecting processes into a unified automated environment powered by adaptive AI technologies. We design systems that reduce manual effort, improve speed, and create more efficient operational structures for growing digital businesses.",
      intro: "Most teams don’t need another dashboard or a per-seat AI subscription. They need work to move. We design agentic workflows that read the request, gather context, choose the next step, and hand off exceptions to your team — running on the infrastructure you already have.",
      overview: [
        "A workflow system is more than an API call. We map the real process — triggers, decisions, approvals, documents, and systems of record — then build a small, focused model and agent layer that can execute it reliably. The result is software that follows your rules, uses your data, and gets better with your feedback.",
        "Because the model is small and purpose-built, it can run on modest CPU or GPU infrastructure, on-prem or in a private cloud. You are not paying per token for every routine action, and your workflow logic is not locked inside a vendor’s black box."
      ],
      deliverables: [
        "A working agentic workflow, integration layer, prompt and policy library, evaluation set, monitoring dashboard, and deployment runbook. We connect to the tools you already use — email, CRM, ticketing, databases, and internal APIs.",
        "We also provide a clear cost model, a list of human approval points, and training for the people who will own the system after launch."
      ],
      why: [
        "Repetitive coordination is where margins leak. When routine requests are handled automatically — with exceptions routed to people — your team spends less time copying data between systems and more time on decisions that need judgment.",
        "Owning the workflow means changing a rule or adding a step does not require a new subscription tier or a professional-services change order. You keep the leverage."
      ]
    },
    "service/conversational-support-agents.html": {
      title: "Conversational support agents",
      oldSubtitle: "Streamlining complex business workflows",
      subtitle: "Support agents trained on your docs, tone, and policies",
      oldIntro: "Modern organizations waste valuable hours handling repetitive work across disconnected systems and departments. Our intelligent automation platform streamlines complex workflows by linking every process into one connected environment powered by adaptive AI solutions. We create systems that eliminate manual tasks and establish efficient operational foundations for businesses focused on sustainable digital growth.",
      intro: "Give customers and internal teams fast, accurate answers without sending every conversation to a third-party AI service. We build custom support agents on small language models, grounded in your documentation and integrated with your help desk.",
      overview: [
        "We combine retrieval, a small language model, and clear escalation rules. The agent answers from your sources, cites where an answer came from, and knows when to hand a conversation to a person. No inventing policies; no opaque per-resolution pricing.",
        "The agent can run inside your chat widget, help desk, or internal knowledge portal. Because it is scoped to your support domain, it stays efficient and predictable on modest hardware."
      ],
      deliverables: [
        "A production-ready support agent, document ingestion pipeline, retrieval setup, tone and policy configuration, evaluation suite, and escalation handoff into your existing tooling.",
        "You receive the system prompt, retrieval data, monitoring dashboards, and a playbook for adding new sources without rebuilding the agent."
      ],
      why: [
        "Customers want answers now, and support teams want fewer repetitive tickets. A private support agent handles routine questions around the clock while keeping sensitive conversations and documents inside your environment.",
        "The economics are predictable: you own the model and the knowledge base, so rising ticket volume does not automatically mean rising per-token bills."
      ]
    },
    "service/predictive-data-analysis.html": {
      title: "Predictive data analysis",
      oldSubtitle: "Optimizing advanced business processes",
      subtitle: "Small models that turn messy data into decisions",
      oldIntro: "Growing businesses often lose valuable time managing repetitive processes across separate platforms and teams. Our smart workflow solutions simplify complex operations by integrating every process into one automated environment powered by intelligent AI technology. We develop systems that reduce manual work, improve productivity, and build stronger operational frameworks for modern digital organizations.",
      intro: "Dashboards show what happened. We build focused prediction and analysis systems that tell your team what to do next — using small, task-specific models rather than a general-purpose AI bill.",
      overview: [
        "We start with the decision, not the model. Whether the question is demand, churn, spend, risk, or capacity, we define the prediction, map the data available, and choose a model size that fits both the signal and the infrastructure.",
        "The output is integrated into the workflow where decisions happen — a CRM, ops dashboard, spreadsheet, or alert. Your team sees a recommendation, the confidence behind it, and the evidence, rather than another dashboard to interpret."
      ],
      deliverables: [
        "A validated predictive model, reproducible data pipeline, evaluation report, and interface or API that delivers predictions where your team works. We document data assumptions, monitoring thresholds, and retraining steps.",
        "You also receive a baseline comparison so you can see whether the model is improving the decision and reducing cost."
      ],
      why: [
        "AI creates value when it changes a decision. Right-sized models can automate forecasting, prioritisation, and anomaly review without a dedicated GPU cluster or a long enterprise data-science program.",
        "With ownership, your prediction logic stays inside your business and can be audited, improved, and reused across workflows."
      ]
    },
    "service/custom-model-integration.html": {
      title: "Custom model integration",
      oldSubtitle: "Simplifying modern business operations",
      subtitle: "Bring small, private models into your existing stack",
      oldIntro: "Businesses today spend countless hours coordinating repetitive tasks between disconnected teams and software platforms. Our AI-powered workflow solutions simplify operations by bringing every process together within one intelligent automated system. We design efficient solutions that reduce manual effort, increase productivity, and support scalable operational growth for forward-thinking digital businesses.",
      intro: "You do not need to replace your tools to use AI well. We integrate custom small language models and agents into the apps, CRMs, data stores, and workflows your team already relies on.",
      overview: [
        "Most AI projects fail at integration, not at the model. We map the systems that hold context and actions — CRM, ERP, ticketing, databases, documents, and internal APIs — and design a clean layer for the model to read and act safely.",
        "We choose the right small model for the job, connect it through controlled tool calls, and add permissions, logging, and human approval where needed. The result feels like a feature of your product, not a separate chatbot tab."
      ],
      deliverables: [
        "Integration architecture, model gateway, API/tool connectors, permission model, evaluation harness, and deployment configuration. We deliver working software with monitoring and fallback behavior, not just a proof of concept.",
        "Your team gets technical documentation and a handover session so internal engineers can extend the integration independently."
      ],
      why: [
        "AI only compounds when it sits inside the workflow. Integrating small models with existing systems reduces manual copying, speeds up handoffs, and lets you add intelligence without a rip-and-replace project.",
        "It also protects your data boundary: you control what the model can read, what it can do, and where it runs."
      ]
    },
    "service/ai-content-generation.html": {
      title: "AI content generation",
      oldSubtitle: "Transforming complex business systems",
      subtitle: "Content systems built on your model and your voice",
      oldIntro: "Many companies lose valuable productivity by managing repetitive workflows across isolated tools and departments. Our advanced automation platform connects complex business processes into one streamlined environment powered by adaptive AI systems. We build solutions that minimize manual work, accelerate performance, and create efficient operational structures for expanding digital enterprises.",
      intro: "Publish more without renting a general-purpose AI service. We build content systems around a small language model tuned to your brand, subject matter, and approval process.",
      overview: [
        "Generic chat tools produce generic content. Our systems combine a small model with your style guide, source material, examples, and review rules so drafts arrive on-brand and grounded in what you actually know.",
        "The pipeline can cover research briefs, long-form drafts, product descriptions, email sequences, or social variants. It runs where you need it — inside your CMS, a private admin tool, or a scheduled workflow."
      ],
      deliverables: [
        "A configured content model and generation pipeline, style and factuality checks, reusable prompt templates, editorial workflow, and integration with your CMS or publishing tools.",
        "We include a human review loop, usage dashboard, and training so your team can launch new content types without starting over."
      ],
      why: [
        "Content costs scale with volume when every piece goes through an agency or a per-seat AI tool. An owned content system lowers the marginal cost of each draft while keeping quality checks in your hands.",
        "Your tone, sources, and editorial IP stay inside your environment — and the system improves as you add feedback."
      ]
    },
    "service/smart-process-optimization.html": {
      title: "Smart process optimization",
      oldSubtitle: "Enhancing enterprise workflow automation",
      subtitle: "Automate the process before you automate the task",
      oldIntro: "Modern companies often struggle with repetitive work spread across disconnected software and teams. Our intelligent workflow platform transforms complex operations by unifying every process within a powerful AI-driven automation system. We develop scalable solutions that reduce manual workloads, improve efficiency, and strengthen operational performance for growing digital businesses.",
      intro: "Adding AI to a broken process only makes mistakes faster. We audit how work actually moves, remove unnecessary steps, and then automate the remaining flow with small models and agents.",
      overview: [
        "We map the end-to-end process with the people who do it: triggers, handoffs, queues, exceptions, and rework. Then we separate work that follows rules from work that needs judgment, and design an automation plan around that distinction.",
        "The result is a leaner workflow with AI applied where it adds value — document extraction, routing, drafting, checking, or summarising — and humans kept where accountability matters."
      ],
      deliverables: [
        "A process map with cost and cycle-time baseline, an optimization plan, and an implemented automation for the highest-leverage steps. We integrate with your existing stack and define clear exception paths.",
        "We also deliver monitoring tied to cycle time, queue volume, automation rate, and cost per transaction, plus an owner playbook for continuous improvement."
      ],
      why: [
        "Automation should reduce total cost, not add another layer of software. By removing friction first and using small models selectively, you get faster throughput without a large new subscription bill.",
        "Your team gets capacity back for higher-value work, and leadership gets visibility into where time and money were actually going."
      ]
    },
    "service/private-ai-deployment.html": {
      title: "Private AI deployment",
      oldSubtitle: "Accelerating intelligent business tasks",
      subtitle: "Run small models and agents on your own infrastructure",
      oldIntro: "Organizations frequently waste valuable resources managing repetitive activities across multiple platforms and departments. Our AI-enabled workflow systems simplify business operations by connecting every process into one unified automation environment. We create solutions that lower manual effort, improve workflow speed, and establish scalable operational systems for successful digital companies.",
      intro: "Own your AI all the way down to the runtime. We package, deploy, and harden small language models and agentic workflows on-prem, in your private cloud, or on modest dedicated hardware.",
      overview: [
        "A model is only yours when you control where it runs and how it is operated. We take the systems we build and package them for your environment — whether that is a single modest server, an existing Kubernetes cluster, or an air-gapped network.",
        "We set up serving, authentication, logging, backups, and monitoring, then tune inference so the workload fits the hardware you already have rather than an expensive AI cluster."
      ],
      deliverables: [
        "Containerised deployment, model serving configuration, secrets and access controls, observability dashboards, backup and update procedures, and a security and data-flow diagram.",
        "We run a handover workshop with your infrastructure team and provide runbooks for capacity planning, incident response, and model updates."
      ],
      why: [
        "Keeping sensitive data and core workflows inside your environment reduces compliance risk and removes dependence on a vendor’s availability or pricing decisions.",
        "Deployment engineering is where ‘no GPU bills’ becomes real: you run right-sized models on right-sized hardware with a cost profile you can predict."
      ]
    }
  };

  var PROJECT_PAGES = {
    "project/nova-brand-identity.html": {
      oldTitle: "Nova Brand Identity",
      title: "Support SLM for a SaaS Help Desk",
      oldIntro: "Nova Ventures came to our company at one of the most critical moments a startup can face — the transition from scrappy early-stage operation to credible, fundable, market-ready business.",
      intro: "A representative Rancod build: a B2B SaaS team wanted routine support questions answered from its own docs without sending customer conversations to a third-party AI API.",
      oldMeta: ["Branding & Identity", "6 Weeks", "Nova Ventures", "Falls Church, VA"],
      meta: ["Custom support SLM", "6 weeks", "Confidential B2B SaaS team", "Private cloud / remote"],
      sections: {
        "Project Overview": [
          "The team’s help desk was handling a growing volume of repeat questions about setup, billing, and integrations. A general chat assistant could draft answers, but it needed customer data and docs sent to an external API — and the per-token cost grew every month.",
          "Rancod designed a private support SLM grounded in the product documentation, release notes, and approved support macros. It answers from cited sources inside the team’s existing help desk and escalates low-confidence cases to a human."
        ],
        "The Challenge": [
          "Generic models were expensive at the team’s ticket volume and could not be given access to private customer context. The team also needed answers that matched current product behaviour rather than older forum posts.",
          "Support leaders wanted control over tone, escalation rules, and the knowledge base — without adding another AI vendor to the stack."
        ],
        "Our Approach": [
          "We mapped the top support intents and built a clean, versioned knowledge base from docs, macros, and resolved tickets. Then we evaluated several small models on the same real questions and selected the smallest one that met the accuracy bar.",
          "Retrieval was tuned to prefer current documentation and cite sources. We added confidence thresholds, fallback replies, and a handoff summary so human agents receive context instead of starting over.",
          "The agent was deployed in the team’s private environment and connected to the help desk through its API. We ran a shadow mode first, comparing its drafts with human responses before enabling replies."
        ],
        "What We Delivered": [
          "A production support agent, document ingestion pipeline, retrieval index, evaluation suite, escalation rules, and help desk integration. The team received dashboards for volume, resolution, escalation, and cost per conversation.",
          "We also handed over the system prompts, knowledge-base runbook, and an evaluation process so the team can add new products without rebuilding the agent."
        ],
        "The Outcome": [
          "Routine questions are now answered instantly with citations, and complex cases reach a human with a summary attached. The team owns the model, data, and prompts, with a fixed infrastructure cost instead of a growing per-token bill.",
          "This is a reference build. Client details are anonymised; the architecture can be adapted to your help desk and document set."
        ]
      }
    },
    "project/orbit-app-redesign.html": {
      oldTitle: "Orbit App Redesign",
      title: "Private Knowledge Agent for Legal Teams",
      oldIntro: "The problem was that none of that power was accessible to the average user. The interface had been designed by engineers who understood the product deeply and unconsciously assumed that users would too.",
      intro: "A representative Rancod build: a legal team needed fast answers from internal precedents and policies without uploading confidential documents to a public AI service.",
      oldMeta: ["UI/UX Design", "4 weeks", "Orbit Technologies", "Oakland, CA"],
      meta: ["Private RAG agent", "6–8 weeks", "Confidential legal team", "On-prem / private cloud"],
      sections: {
        "Project Overview": [
          "The firm’s knowledge lived across matters, templates, policies, and shared drives. Finding an answer meant searching multiple folders and relying on senior staff. Public chatbots were not an option because client documents could not leave the firm’s environment.",
          "We built a private knowledge agent on a small language model with retrieval over permissions-aware document stores. It answers questions with citations and refuses to speculate when the source is missing."
        ],
        "The Challenge": [
          "Access control was as important as accuracy. Not every lawyer should see every matter, and stale documents could not outrank current policy. The system needed to respect existing permissions and leave an audit trail.",
          "The team also wanted a tool lawyers would actually use — fast, plain-language answers with links back to the source, not a complicated chat interface."
        ],
        "Our Approach": [
          "We worked with the knowledge team to identify authoritative sources and retire conflicting drafts. Documents were indexed with metadata for matter, date, and permissions so retrieval happened inside each user’s access boundary.",
          "We evaluated small models on real questions written by lawyers, tuning retrieval and prompts until answers were grounded and concise. The agent cites the source passage and flags when a question needs a human.",
          "Deployment stayed inside the firm’s private cloud. We connected the agent to the existing document store and added logging, feedback, and a review queue for unanswered questions."
        ],
        "What We Delivered": [
          "A private legal knowledge agent, permission-aware retrieval pipeline, document ingestion workflow, citation interface, evaluation set, and audit logs.",
          "The IT and knowledge teams received deployment documentation, a content freshness checklist, and training to add new practice areas independently."
        ],
        "The Outcome": [
          "Junior lawyers and support staff now get first-pass answers with citations in seconds, while confidential documents stay inside the firm’s environment. The knowledge team can see which questions are unanswered and improve the source library.",
          "This is a reference build. Client details are anonymised; the same pattern applies to any document-heavy team."
        ]
      }
    },
    "project/pulse-campaign-strategy.html": {
      oldTitle: "Pulse Campaign Strategy",
      title: "Agentic Invoice & Approval Workflow",
      oldIntro: "Pulse had a genuinely differentiated product philosophy — one rooted in the idea that real wellness requires discipline and discomfort as much as it requires rest and recovery. Their approach was honest in a category full of soft promises and aspirational imagery.",
      intro: "A representative Rancod build: an operations team wanted invoices checked, coded, and routed for approval without manual re-keying across email, spreadsheets, and its ERP.",
      oldMeta: ["Creative Strategy", "7 Weeks", "Pulse Wellness", "Queens, NY"],
      meta: ["Agentic workflow", "4–6 weeks", "Confidential operations team", "Private cloud / existing ERP"],
      sections: {
        "Project Overview": [
          "Invoices arrived as PDFs and email attachments in inconsistent formats. Staff copied line items into the ERP, checked purchase orders, chased missing approvals, and re-entered data when something did not match. The process was slow and error-prone at month-end.",
          "We built an agentic workflow that extracts invoice data with a small document model, checks it against purchase orders and vendor records, routes exceptions to a person, and posts approved invoices to the ERP."
        ],
        "The Challenge": [
          "The workflow had to tolerate messy documents without inventing numbers. It also needed clear thresholds for automatic approval and a simple way for staff to review and correct low-confidence extractions.",
          "The team wanted to keep its ERP and email setup — not replace core systems with a new platform."
        ],
        "Our Approach": [
          "We mapped the invoice lifecycle and identified the few fields that actually drive matching and approval. A small extraction model was evaluated against historical invoices, including damaged scans and multi-page bills.",
          "The agent uses tool calls to look up purchase orders, check vendor details, and draft an ERP entry. Anything below the confidence threshold goes to a review queue with the source page highlighted and a suggested correction.",
          "Approvals and postings are logged, and the workflow runs inside the team’s private environment. We started with one invoice type and expanded after the evaluation set met the accuracy target."
        ],
        "What We Delivered": [
          "A production invoice workflow, document extraction model, ERP and email integrations, exception review interface, approval rules, audit logs, and monitoring dashboard.",
          "Finance and operations staff received a runbook for threshold changes and a feedback loop that captures corrections for future model updates."
        ],
        "The Outcome": [
          "Staff now review exceptions instead of typing every invoice. Approved invoices post faster, approval status is visible, and the team owns the model and workflow logic without a per-document AI subscription.",
          "This is a reference build. Client details are anonymised; the workflow can be scoped to your invoice formats and ERP."
        ]
      }
    },
    "project/apex-e-commerce-platform.html": {
      oldTitle: "Apex E-Commerce Platform",
      title: "Catalog Content Engine for E-Commerce",
      oldIntro: "Apex Retail Group had built a genuinely successful retail business — a curated product range with a loyal customer base, strong repeat purchase rates, and a brand reputation that was growing consistently year over year. Their online store was generating significant revenue.",
      intro: "A representative Rancod build: an e-commerce team needed accurate product descriptions at catalog scale without sending proprietary product data to a general-purpose AI service.",
      oldMeta: ["Web Development", "10 Weeks", "Apex Group", "Ozone Park, NY"],
      meta: ["Content SLM", "6–8 weeks", "Confidential e-commerce team", "Private deployment / existing PIM"],
      sections: {
        "Project Overview": [
          "The team had thousands of SKUs with inconsistent descriptions, missing attributes, and channel-specific requirements. Agency copy was slow and expensive, while generic AI tools produced bland text and required pasting product data into external tools.",
          "We built a small content model tuned to the brand’s voice and product schema. It generates descriptions from structured attributes and source sheets, checks claims against the data, and publishes through the existing PIM."
        ],
        "The Challenge": [
          "Product data was messy: attributes were missing, categories had different rules, and some markets required different wording. The system needed to flag gaps instead of filling them with invented features.",
          "The team also needed a human review step and a way to keep tone consistent across thousands of SKUs."
        ],
        "Our Approach": [
          "We cleaned and standardised the product data that the model would rely on, then created category-specific templates and examples from the team’s best existing copy.",
          "A small model generates drafts, while a rules layer checks required attributes, banned claims, and length limits. Items with missing data or low confidence are routed to a merchandiser for review.",
          "The pipeline connects to the existing PIM and supports bulk drafts, single-item edits, and channel-specific variants. Review feedback is stored as evaluation data for future tuning."
        ],
        "What We Delivered": [
          "A private catalog content engine, category templates, validation rules, PIM integration, review queue, and a dashboard showing draft volume and approval rate.",
          "The content team received prompt and style documentation plus a process for adding new categories without engineering work."
        ],
        "The Outcome": [
          "Merchandisers now start from reviewed drafts instead of blank pages, and new categories can launch with consistent copy. Product data stays inside the company’s systems, and content volume no longer drives per-token costs.",
          "This is a reference build. Client details are anonymised; the engine can be adapted to your catalog and PIM."
        ]
      }
    },
    "project/ember-content-engine.html": {
      oldTitle: "Ember Content Engine",
      title: "On-Prem AI Platform for Manufacturing",
      oldIntro: "Our company was brought in to solve this problem differently — to design and implement an AI-powered content production system that could dramatically increase output capacity without increasing headcount.",
      intro: "A representative Rancod build: a manufacturing group wanted plant-floor knowledge and document workflows automated without sending operational data to the cloud.",
      oldMeta: ["AI Content Creation", "14 Weeks", "Ember Media", "Philadelphia, PA"],
      meta: ["Private AI platform", "10–12 weeks", "Confidential manufacturing group", "On-prem / air-gapped"],
      sections: {
        "Project Overview": [
          "Maintenance guides, quality reports, and machine logs sat in separate systems. Engineers spent time searching for procedures and rewriting incident notes, and connectivity at some plants was unreliable. Cloud AI services were ruled out by security and uptime requirements.",
          "We designed an on-prem AI platform that runs small models for document search, incident summarisation, and maintenance-assistant workflows on modest GPU servers inside each plant."
        ],
        "The Challenge": [
          "Each plant had different assets, document versions, and network constraints. The platform had to work offline, respect role-based access, and be operable by local IT without a dedicated ML team.",
          "Rolling out a central cloud service was not acceptable; the solution needed to run close to the machines and data."
        ],
        "Our Approach": [
          "We started at one plant, mapping the highest-friction maintenance and quality workflows and building a representative document and query set. A small retrieval and summarisation stack was sized to fit an existing server room footprint.",
          "The platform keeps model serving, document indexing, and workflow logic separate so each can be updated independently. Local staff access a simple interface, while admins control model versions, access groups, and logs.",
          "After evaluation on real queries, we deployed on-prem and added monitoring, backup, and update procedures. A second plant reused the same platform with its own document index and access rules."
        ],
        "What We Delivered": [
          "An on-prem AI platform with model serving, document ingestion, role-based access, maintenance and incident workflows, monitoring dashboards, backup and rollback runbooks, and local admin training.",
          "The central IT team received architecture diagrams, capacity guidance, and a rollout playbook for additional plants."
        ],
        "The Outcome": [
          "Engineers can search procedures and draft incident summaries inside the plant network, with no operational data leaving the site. The group owns the platform and can add use cases without renegotiating cloud AI access.",
          "This is a reference build. Client details are anonymised; deployment sizing depends on your plants, documents, and network."
        ]
      }
    },
    "project/solaris-digital-campaign.html": {
      oldTitle: "Solaris Digital Campaign",
      title: "Demand Forecasting for Distribution",
      oldIntro: "Our company dedicated the entire first week to audit and diagnosis — a comprehensive review of every active campaign, every audience segment, every ad creative, every landing page, and the complete conversion tracking setup.",
      intro: "A representative Rancod build: a distribution team wanted better demand forecasts than spreadsheet averages, without a large data-science program or a per-seat analytics subscription.",
      oldMeta: ["Digital Marketing", "10 Weeks", "Solaris Energy Solutions", "Kingston, WA"],
      meta: ["Predictive SLM", "6 weeks", "Confidential distribution team", "Private cloud / existing ERP"],
      sections: {
        "Project Overview": [
          "Planners were combining historical sales, promotions, and supplier lead times in spreadsheets. Forecasts were inconsistent and hard to explain, and stockouts and excess inventory were reviewed only after the fact.",
          "We built a small forecasting system that combines the team’s sales history with promotion and lead-time signals, produces SKU-level forecasts, and explains the main drivers behind each recommendation."
        ],
        "The Challenge": [
          "The data lived in an ERP and several spreadsheets with different granularity. Some SKUs had short histories, and planners needed to understand why a forecast changed before trusting it.",
          "The team wanted a workflow that fit its weekly planning meeting, not another dashboard to monitor."
        ],
        "Our Approach": [
          "We defined the planning decision and the forecast horizon first, then built a clean data pipeline from the ERP and planning sheets. We compared simple baselines with small forecasting models on a held-out period.",
          "The selected model runs on modest infrastructure and outputs a forecast range with the top contributing factors. Planners can override a forecast and record the reason, creating a feedback loop.",
          "Forecasts are delivered into the weekly planning sheet and an alert view for unusual demand. We documented retraining steps and monitoring for drift."
        ],
        "What We Delivered": [
          "A demand forecasting pipeline, small model, planner interface, ERP integration, override and reason capture, accuracy dashboard, and retraining runbook.",
          "The planning team received a baseline report and training on reading forecast ranges and driver explanations."
        ],
        "The Outcome": [
          "Planners start the week with SKU-level forecasts and clear driver explanations, and overrides are captured as structured feedback. The model runs privately with a predictable cost and no per-seat analytics license.",
          "This is a reference build. Client details are anonymised; the approach can be scoped to your SKUs and planning cadence."
        ]
      }
    },
    "project/zenith-search-dominance.html": {
      oldTitle: "Zenith Search Dominance",
      title: "Tender Review Agent for Construction",
      oldIntro: "Zenith's leadership team extended the engagement immediately upon its conclusion, commissioning a further six months of ongoing SEO management to continue building on the foundation our company had established.",
      intro: "A representative Rancod build: a construction firm wanted bid documents reviewed faster and more consistently without sending commercial and legal documents to a public AI service.",
      oldMeta: ["SEO & Growth", "8 Weeks", "Zenith Legal Tech", "Burgess, SC"],
      meta: ["Document agent", "6–8 weeks", "Confidential construction team", "On-prem / private cloud"],
      sections: {
        "Project Overview": [
          "Tender packs arrive as hundreds of pages across PDFs, spreadsheets, and addenda. Reviewers manually extract deadlines, bond requirements, scope exclusions, and risk clauses — work that is repetitive, time-sensitive, and easy to miss under pressure.",
          "We built a tender review agent that reads the pack, extracts key obligations into a structured checklist, highlights unusual clauses, and links every finding to the source page."
        ],
        "The Challenge": [
          "Bid documents vary widely between clients and projects, and addenda can change earlier requirements. The system needed to catch conflicts and cite exact clauses rather than produce a vague summary.",
          "The firm also needed reviewers to stay accountable: the agent should prepare the review, not approve the bid."
        ],
        "Our Approach": [
          "We worked with estimators and legal reviewers to define the fields that matter and built a test set from real tender packs, including addenda and revised pages.",
          "A small document model extracts obligations and clause summaries; a rules layer checks completeness and flags conflicts between original documents and addenda. Each finding links to the page and section.",
          "Reviewers correct and annotate the checklist, and those corrections become evaluation data. The agent runs inside the firm’s environment and exports a review pack to its existing document system."
        ],
        "What We Delivered": [
          "A tender review agent, document ingestion pipeline, structured checklist, clause comparison, source citations, reviewer interface, evaluation suite, and export to the firm’s document system.",
          "The bid team received a review playbook and a process for updating extraction fields as new contract types appear."
        ],
        "The Outcome": [
          "Reviewers begin with a structured, cited first pass instead of a blank checklist, making it easier to focus on commercial judgment and unusual risks. Tender documents stay inside the firm’s environment.",
          "This is a reference build. Client details are anonymised; the workflow can be tailored to your tender formats and review checklist."
        ]
      }
    }
  };

  var BLOG_PAGES = {
    "blog/building-smarter-workflows-with-ai-automation.html": {
      oldTitle: "Building smarter workflows with AI automation",
      title: "Why small language models beat giant AI bills",
      sections: [
        { heading: "The hidden cost of renting intelligence", paragraphs: ["A general-purpose model charges you for breadth you rarely use. Every prompt carries the overhead of a model trained for everything, and every successful workflow increases the bill. For most business tasks, that is the wrong shape of cost."] },
        { heading: "Right-size the model to the job", paragraphs: ["A small language model trained or tuned for one domain can handle classification, extraction, drafting, and support with far less compute. It runs on modest infrastructure, responds faster, and gives you a predictable cost profile instead of a per-token meter."] },
        { heading: "Own the economics, not just the output", paragraphs: ["When you own the weights, prompts, evaluation data, and deployment, AI becomes an asset rather than a line item that grows with usage. Start with one workflow, measure the real cost difference, then expand."] }
      ]
    },
    "blog/building-smarter-workflows-with-ai-automation-2.html": {
      oldTitle: "Building smarter workflows with AI automation",
      title: "On-prem AI on modest hardware: a practical deployment checklist",
      sections: [
        { heading: "Start with the workload", paragraphs: ["Estimate requests per day, context size, latency targets, and peak concurrency before choosing hardware. Most focused SLM workflows fit comfortably on far less infrastructure than teams expect."] },
        { heading: "Separate serving from orchestration", paragraphs: ["Keep model serving, retrieval, and workflow logic as separate services with clear limits. That makes upgrades safer, lets you scale only what needs scaling, and simplifies monitoring."] },
        { heading: "Plan for operations, not just launch", paragraphs: ["Document model versions, evaluation runs, backup and rollback steps, access controls, and alert thresholds. Ownership works when your team can operate the system without calling the vendor every week."] }
      ]
    },
    "blog/how-automation-improves-scaling-system.html": {
      oldTitle: "How automation improves scaling system",
      title: "Owning your AI: what changes when the model is yours",
      sections: [
        { heading: "From access to ownership", paragraphs: ["Renting AI feels fast until your workflow depends on a vendor’s pricing, rate limits, and data policy. Ownership changes the questions you ask: what should the model do, what data can it see, and where should it run?"] },
        { heading: "Control without a GPU cluster", paragraphs: ["Small, focused models change the infrastructure math. A task-specific model can often run on the servers you already have, or a modest private GPU, rather than a dedicated AI cluster."] },
        { heading: "What you actually keep", paragraphs: ["Ownership means you hold the model, prompts, retrieval sources, evaluation set, and integration code. You can audit decisions, change rules, move providers, and keep improving the system without renegotiating access."] }
      ]
    },
    "blog/how-automation-improves-daily-operations.html": {
      oldTitle: "How automation improves daily operations",
      title: "From workflow audit to working agent in four weeks",
      sections: [
        { heading: "Week one: map the work", paragraphs: ["We shadow the process, list triggers and exceptions, and baseline volume, cycle time, and current cost. The goal is one bounded workflow with a clear success measure, not a company-wide transformation."] },
        { heading: "Weeks two and three: build against real examples", paragraphs: ["We assemble a representative evaluation set from real cases, choose the smallest model that passes, and build tool calls and human approval points around it. Every iteration is judged against the same test set."] },
        { heading: "Week four: deploy and hand over", paragraphs: ["The agent goes live in your environment with logging, guardrails, and a clear escalation path. Your team receives the runbook and evaluation data so the next workflow can be built without starting from zero."] }
      ]
    },
    "blog/designing-adaptive-ai-experiences.html": {
      oldTitle: "Designing adaptive AI experiences",
      title: "RAG without the rental: building private support agents",
      sections: [
        { heading: "Retrieval is the easy part", paragraphs: ["Connecting a model to your documents is straightforward. The harder questions are which sources are authoritative, how stale content is handled, and what the agent should say when the answer is not in the knowledge base."] },
        { heading: "Ground every answer, escalate the rest", paragraphs: ["A private support agent should cite its sources and know its limits. We tune retrieval and prompts around real tickets, then route low-confidence cases to a human with the context already attached."] },
        { heading: "Keep the data boundary", paragraphs: ["Because the model and index run in your environment, support transcripts and internal docs do not need to leave your control. That makes privacy review easier and removes per-token support costs as volume grows."] }
      ]
    },
    "blog/scaling-operations-through-smart-systems.html": {
      oldTitle: "Scaling operations through smart systems",
      title: "The real cost of AI subscriptions",
      sections: [
        { heading: "Count the whole bill", paragraphs: ["The subscription is only one line. Add per-seat licenses, token overages, integration work, data-egress reviews, and the cost of re-platforming when pricing changes. A useful comparison includes all of them."] },
        { heading: "Model the break-even", paragraphs: ["For repetitive, high-volume work, a custom small model can pay for itself quickly. For rare, highly varied tasks, a rented model may still be the right call. We model both before recommending a build."] },
        { heading: "Design for ownership from day one", paragraphs: ["That means clean evaluation data, documented prompts, portable deployment, and no dependency on one vendor’s proprietary features. The goal is an AI system your team can operate and improve."] }
      ]
    },
    "blog/the-future-of-intelligent-automation.html": {
      oldTitle: "The future of intelligent automation",
      title: "Agentic workflows that know when to ask for help",
      sections: [
        { heading: "Autonomy needs boundaries", paragraphs: ["An agent is useful when it can act; it is trustworthy when it knows when not to. We define allowed tools, approval thresholds, and escalation rules before giving a model the keys to a workflow."] },
        { heading: "Design around exceptions", paragraphs: ["Most processes are mostly routine with a long tail of edge cases. The agent handles the common path and hands the long tail to a person with a summary, sources, and a recommended next action."] },
        { heading: "Measure handoffs, not just answers", paragraphs: ["A good agent reduces total cycle time, not just typing. We track automation rate, exception reasons, and time-to-resolution so the workflow keeps improving after launch."] }
      ]
    }
  };

  var BLOG_DATES = {
    "blog/building-smarter-workflows-with-ai-automation.html": "Jul 23, 2026",
    "blog/building-smarter-workflows-with-ai-automation-2.html": "Aug 12, 2026",
    "blog/how-automation-improves-scaling-system.html": "Sep 09, 2026",
    "blog/how-automation-improves-daily-operations.html": "Oct 07, 2026",
    "blog/designing-adaptive-ai-experiences.html": "Nov 04, 2026",
    "blog/scaling-operations-through-smart-systems.html": "Nov 25, 2026",
    "blog/the-future-of-intelligent-automation.html": "Dec 09, 2026"
  };

  var PROJECT_CARDS = {
    "Support SLM for a SaaS Help Desk": ["Custom SLM", "Support"],
    "Private Knowledge Agent for Legal Teams": ["Agentic AI", "Private"],
    "Agentic Invoice & Approval Workflow": ["Automation", "Agents"],
    "Catalog Content Engine for E-Commerce": ["Content SLM", "Private"],
    "On-Prem AI Platform for Manufacturing": ["Platform", "On-prem"],
    "Demand Forecasting for Distribution": ["Predictive", "SLM"],
    "Tender Review Agent for Construction": ["Document AI", "On-prem"]
  };

  var FAQ_ITEMS = [
    ["What services do you offer?", "We build custom small language models (SLMs), agentic software, workflow automation, and private AI platforms — then integrate them into the tools your team already uses."],
    ["Do I have to pay a monthly AI subscription?", "No. Most Rancod engagements are one-time custom builds with optional maintenance. You own the models, prompts, evaluation data, and deployment, so costs do not grow with every request."],
    ["Can you integrate with existing tools?", "Yes. We connect models and agents to your CRMs, help desks, databases, APIs, documents, and internal dashboards. The AI works inside your workflow instead of in a separate chat window."],
    ["How long does a project take to complete?", "Most focused SLM or agent projects go from discovery to production in 4–8 weeks. Larger platform builds are delivered in phases, with a working system early and improvements based on real usage."],
    ["What do we need to run it?", "Often less than you expect. Small, focused models can run on existing servers or modest private hardware. We help you size the infrastructure and deploy on-prem, in your private cloud, or with a managed host of your choice."]
  ];

  Object.keys(SERVICE_PAGES).forEach(function (servicePage) {
    var data = SERVICE_PAGES[servicePage];
    PAGE_TEXT[servicePage] = PAGE_TEXT[servicePage] || {};
    PAGE_TEXT[servicePage][data.oldSubtitle] = data.subtitle;
    PAGE_TEXT[servicePage][data.oldIntro] = data.intro;
    PAGE_TEXT[servicePage][data.oldTitle || data.title] = data.title;
  });

  Object.keys(PROJECT_PAGES).forEach(function (projectPage) {
    var projectData = PROJECT_PAGES[projectPage];
    PAGE_TEXT[projectPage] = PAGE_TEXT[projectPage] || {};
    PAGE_TEXT[projectPage][projectData.oldTitle] = projectData.title;
    PAGE_TEXT[projectPage][projectData.oldIntro] = projectData.intro;
    PAGE_TEXT[projectPage]["Project details"] = "Reference build";
    projectData.oldMeta.forEach(function (value, index) {
      PAGE_TEXT[projectPage][value] = projectData.meta[index];
    });
  });

  Object.keys(BLOG_PAGES).forEach(function (blogPage) {
    var blogData = BLOG_PAGES[blogPage];
    PAGE_TEXT[blogPage] = PAGE_TEXT[blogPage] || {};
    PAGE_TEXT[blogPage][blogData.oldTitle] = blogData.title;
    PAGE_TEXT[blogPage]["Blog details"] = "Field note";
    if (BLOG_DATES[blogPage]) PAGE_TEXT[blogPage]["Jul 23, 2026"] = BLOG_DATES[blogPage];
  });

  function setElementText(el, text) {
    if (!el) return;
    if (el.textContent !== text) el.textContent = text;
  }

  function textMapForPage() {
    var map = {};
    Object.keys(GLOBAL_TEXT).forEach(function (k) { map[k] = GLOBAL_TEXT[k]; });
    var specific = PAGE_TEXT[page] || {};
    Object.keys(specific).forEach(function (k) { map[k] = specific[k]; });
    return map;
  }

  var COUNTER_MAPS = {
    "index.html": {
      "80%": "0",
      "10M+": "24/7",
      "2.2x": "1"
    },
    "about.html": {
      "98%": "100%",
      "240+": "4–8",
      "12.6M+": "0"
    }
  };

  function ensureStyle() {
    if (document.getElementById("rancod-content-style")) return;
    var style = document.createElement("style");
    style.id = "rancod-content-style";
    style.textContent = ".rancod-counter-old{visibility:hidden !important;}";
    (document.head || document.documentElement).appendChild(style);
  }

  function updateCounterOverlay(container, newText) {
    var oldKey = container.getAttribute("data-rancod-counter");
    var overlay = container.querySelector("[data-rancod-counter-overlay]");
    if (!overlay) {
      overlay = document.createElement("span");
      overlay.setAttribute("data-rancod-counter-overlay", "1");
      container.appendChild(overlay);
    }
    if (overlay.textContent !== newText) overlay.textContent = newText;
    var live = null;
    var firstP = null;
    Array.prototype.forEach.call(container.children, function (child) {
      if (child === overlay || child.tagName !== "P") return;
      if (!firstP) firstP = child;
      if (window.getComputedStyle(child).position === "absolute") live = child;
    });
    var source = live || firstP || overlay;
    var cs = window.getComputedStyle(source);
    var props = ["fontFamily", "fontSize", "fontWeight", "fontStyle", "lineHeight", "letterSpacing", "color", "textAlign", "fontFeatureSettings"];
    props.forEach(function (prop) {
      overlay.style[prop] = cs[prop];
    });
    container.style.position = "relative";
    overlay.style.position = "absolute";
    overlay.style.inset = "0";
    overlay.style.width = "100%";
    overlay.style.margin = "0";
    overlay.style.display = "block";
    overlay.style.visibility = "visible";
    overlay.style.opacity = "1";
    overlay.style.pointerEvents = "none";
    overlay.style.userSelect = "none";
    overlay.style.textWrap = "balance";
  }

  function rewriteCounters() {
    var map = COUNTER_MAPS[page];
    if (!map) return;
    ensureStyle();
    Array.prototype.forEach.call(document.querySelectorAll("[data-rancod-counter]"), function (container) {
      var key = container.getAttribute("data-rancod-counter");
      if (map[key]) updateCounterOverlay(container, map[key]);
    });
    Object.keys(map).forEach(function (oldKey) {
      var candidates = document.querySelectorAll("p,h1,h2,h3,h4,h5,h6");
      Array.prototype.forEach.call(candidates, function (el) {
        if (el.closest("[data-rancod-counter-overlay]")) return;
        if (norm(el.textContent) !== oldKey) return;
        var container = el.parentElement;
        if (!container || container.hasAttribute("data-rancod-counter")) return;
        var ps = Array.prototype.filter.call(container.children, function (child) {
          return child.tagName === "P";
        });
        if (ps.length < 2) return;
        var allSame = ps.every(function (p) { return norm(p.textContent) === oldKey; });
        if (!allSame) return;
        container.setAttribute("data-rancod-counter", oldKey);
        ps.forEach(function (p) { p.classList.add("rancod-counter-old"); });
        updateCounterOverlay(container, map[oldKey]);
      });
    });
  }

  function applyTextMap() {
    var map = textMapForPage();
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentElement;
      if (!parent) continue;
      if (parent.closest("[data-rancod-counter]")) continue;
      var tag = parent.tagName;
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT" || tag === "TEXTAREA" || tag === "OPTION") continue;
      var raw = node.nodeValue;
      var cleaned = norm(raw);
      if (!cleaned || !hasOwn(map, cleaned)) continue;
      var replacement = map[cleaned];
      if (!replacement || replacement === cleaned) continue;
      var leading = (raw.match(/^\s*/) || [""])[0];
      var trailing = (raw.match(/\s*$/) || [""])[0];
      var next = leading + replacement + trailing;
      if (raw !== next) node.nodeValue = next;
    }
  }

  function leafTextSpans(el) {
    return Array.prototype.slice.call(el.querySelectorAll("span")).filter(function (span) {
      return span.children.length === 0 && norm(span.textContent);
    });
  }

  function replaceHeading(el, oldText, newText) {
    if (!el || !newText) return;
    if (norm(el.innerText) === newText) return;

    var chars = Array.prototype.slice.call(el.querySelectorAll(".char"));
    if (chars.length) {
      while (el.firstChild) el.removeChild(el.firstChild);
      var charIndex = 0;
      var words = newText.split(/\s+/).filter(Boolean);
      words.forEach(function (word, wordIndex) {
        if (wordIndex > 0) el.appendChild(document.createTextNode(" "));
        word.split("").forEach(function (ch) {
          var node;
          if (charIndex < chars.length) {
            node = chars[charIndex];
          } else {
            node = chars[0].cloneNode(false);
            node.style.opacity = "0.2";
          }
          node.textContent = ch;
          node.style.display = "inline-block";
          el.appendChild(node);
          charIndex++;
        });
      });
      chars.slice(charIndex).forEach(function (node) {
        node.style.display = "none";
        el.appendChild(node);
      });
      el.setAttribute("data-rancod-heading", newText);
      return;
    }

    var spans = leafTextSpans(el);

    if (CHAR_HEADINGS[oldText]) {
      var chars = newText.split("");
      if (spans.length === chars.length) {
        spans.forEach(function (span, index) {
          var ch = chars[index] === " " ? "\u00a0" : chars[index];
          if (span.textContent !== ch) span.textContent = ch;
        });
        el.setAttribute("data-rancod-heading", newText);
        return;
      }
    }

    if (spans.length >= 2) {
      var newWords = newText.split(" ");
      if (newWords.length === 1) {
        setElementText(spans[0], newText);
        spans.slice(1).forEach(function (span) { if (span.style.display !== "none") span.style.display = "none"; });
      } else if (newWords.length <= spans.length) {
        spans.forEach(function (span, index) {
          if (index < newWords.length) {
            setElementText(span, newWords[index]);
            if (span.style.display === "none") span.style.display = "";
          } else if (span.style.display !== "none") {
            span.style.display = "none";
          }
        });
      } else {
        spans.forEach(function (span, index) {
          if (index < spans.length - 1) {
            setElementText(span, newWords[index]);
            if (span.style.display === "none") span.style.display = "";
          } else {
            setElementText(span, newWords.slice(index).join(" "));
            if (span.style.display === "none") span.style.display = "";
          }
        });
      }
      el.setAttribute("data-rancod-heading", newText);
      return;
    }

    setElementText(el, newText);
    el.setAttribute("data-rancod-heading", newText);
  }

  function applyHeadings() {
    var headings = document.querySelectorAll("h1, h2, h3, h4, h5, h6");
    Array.prototype.forEach.call(headings, function (el) {
      if (el.closest("#svg-templates")) return;
      var oldText = norm(el.innerText);
      if (!oldText) return;
      if (hasOwn(HEADING_MAP, oldText)) {
        replaceHeading(el, oldText, HEADING_MAP[oldText]);
      } else if (hasOwn(CHAR_HEADINGS, oldText)) {
        replaceHeading(el, oldText, CHAR_HEADINGS[oldText]);
      }
    });
  }

  function setLabelOnAnchor(anchor, label) {
    if (!anchor) return;
    var paragraphs = anchor.querySelectorAll("p");
    if (paragraphs.length) {
      Array.prototype.forEach.call(paragraphs, function (p) {
        if (p.textContent !== label) p.textContent = label;
      });
    } else if (norm(anchor.textContent) !== label) {
      anchor.textContent = label;
    }
  }

  function hideElement(el) {
    if (!el) return;
    if (el.style.display !== "none") el.style.display = "none";
  }

  function rewriteChrome() {
    var anchors = document.querySelectorAll("a");
    Array.prototype.forEach.call(anchors, function (a) {
      var name = a.getAttribute("data-framer-name") || "";
      var label = norm(a.innerText || a.textContent);
      var href = a.getAttribute("href") || "";
      var wrapper = a.parentElement;
      var isFooterLink = name.indexOf("Menu Link 01 White") !== -1;

      if (isFooterLink) {
        if (label === "Projects") {
          setLabelOnAnchor(a, "Case Studies");
          a.setAttribute("href", rel("project.html"));
        } else if (label === "Blog") {
          setLabelOnAnchor(a, "Field Notes");
          a.setAttribute("href", rel("blog.html"));
        } else if (label === "Service details") {
          setLabelOnAnchor(a, "Pricing");
          a.setAttribute("href", rel("pricing.html"));
        } else if (label === "Project details") {
          setLabelOnAnchor(a, "Start a project");
          a.setAttribute("href", rel("contact.html"));
        } else if (label === "Blog details" || label === "Contact" || label === "404") {
          hideElement(wrapper);
        }
        return;
      }

      if (name.indexOf("Menu Link 01") === 0) {
        if (label === "Service Details" || label === "Blog Details" || label === "404") {
          hideElement(wrapper);
        } else if (label === "Case Details") {
          setLabelOnAnchor(a, "Pricing");
          a.setAttribute("href", rel("pricing.html"));
        } else if (label === "Blogs") {
          setLabelOnAnchor(a, "Blog");
          a.setAttribute("href", rel("blog.html"));
        }
      }

      if (href.indexOf("video-motion-design") !== -1) {
        a.setAttribute("href", rel("service/private-ai-deployment.html"));
      }
    });

    var contactLinks = document.querySelectorAll('a[href^="tel:"], a[href^="mailto:"]');
    Array.prototype.forEach.call(contactLinks, function (a) {
      var href = a.getAttribute("href") || "";
      var label = norm(a.innerText || a.textContent);
      if (href.indexOf("tel:") === 0) {
        a.setAttribute("href", "tel:+8801682837560");
      } else if (href.indexOf("mailto:") === 0) {
        a.setAttribute("href", "mailto:contact@rancod.com");
        if (label === "support@rancod.com") {
          var row = a.closest("div");
          if (row) hideElement(row);
        }
      }
    });
  }

  function rewriteCtaLinks() {
    var links = document.querySelectorAll("a");
    Array.prototype.forEach.call(links, function (a) {
      var label = norm(a.innerText || a.textContent);
      if (label.indexOf("Talk to an engineer") !== -1) {
        a.setAttribute("href", rel("contact.html"));
      }
    });
  }

  function rewriteFaq() {
    var cards = document.querySelectorAll('[data-framer-name*="Faq Card"]');
    if (!cards.length) return;
    Array.prototype.forEach.call(cards, function (card, index) {
      var item = FAQ_ITEMS[index];
      if (!item) return;
      var question = card.querySelector("h6");
      var answer = card.querySelector("p");
      if (question && norm(question.textContent) !== item[0]) question.textContent = item[0];
      if (answer && norm(answer.textContent) !== item[1]) answer.textContent = item[1];
    });
  }

  function rewriteSectionByHeading(headingSelector, headingText, paragraphs, root) {
    var scope = root || document;
    var headings = scope.querySelectorAll(headingSelector);
    var heading = null;
    Array.prototype.forEach.call(headings, function (h) {
      if (!heading && norm(h.textContent) === headingText) heading = h;
    });
    if (!heading) return;

    var existing = [];
    var sibling = heading.nextElementSibling;
    while (sibling) {
      if (/^H[1-6]$/.test(sibling.tagName)) break;
      if (sibling.tagName === "P") existing.push(sibling);
      sibling = sibling.nextElementSibling;
    }
    if (!existing.length) return;

    for (var i = 0; i < existing.length; i++) {
      var p = existing[i];
      if (i < paragraphs.length) {
        if (p.style.display === "none") p.style.display = "";
        if (p.textContent !== paragraphs[i]) p.textContent = paragraphs[i];
      } else {
        hideElement(p);
      }
    }

    if (paragraphs.length > existing.length) {
      var template = existing[existing.length - 1];
      for (var j = existing.length; j < paragraphs.length; j++) {
        var clone = template.cloneNode(false);
        clone.textContent = paragraphs[j];
        clone.setAttribute("data-rancod-added", "true");
        hideElement(clone);
        clone.style.display = "";
        template.parentElement.insertBefore(clone, template.nextSibling);
        template = clone;
      }
    }
  }

  function rewriteServicePage() {
    var data = SERVICE_PAGES[page];
    if (!data) return;
    var h1s = document.querySelectorAll("h1");
    Array.prototype.forEach.call(h1s, function (h1) {
      if (h1.closest('[data-framer-name="Footer Content"]')) return;
      if (norm(h1.textContent) !== data.title) h1.textContent = data.title;
    });
    rewriteSectionByHeading("h5", "Overview", data.overview);
    rewriteSectionByHeading("h5", "Our Process", PROCESS_PARAGRAPHS);
    rewriteSectionByHeading("h5", "What We Deliver", data.deliverables);
    rewriteSectionByHeading("h5", "Why It Matters", data.why);
  }

  function rewriteProjectPage() {
    var data = PROJECT_PAGES[page];
    if (!data) return;
    var h1s = document.querySelectorAll("h1");
    Array.prototype.forEach.call(h1s, function (h1) {
      if (norm(h1.textContent) !== data.title) h1.textContent = data.title;
    });
    Object.keys(data.sections).forEach(function (headingText) {
      rewriteSectionByHeading("h3", headingText, data.sections[headingText]);
    });
  }

  function findBlogContainer() {
    var containers = document.querySelectorAll('[data-framer-component-type="RichTextContainer"]');
    var found = null;
    Array.prototype.forEach.call(containers, function (container) {
      if (found) return;
      var directH5 = container.querySelectorAll(":scope > h5");
      var directP = container.querySelectorAll(":scope > p");
      if (directH5.length >= 3 && directP.length >= 3) found = container;
    });
    return found;
  }

  function rewriteBlogPage() {
    var data = BLOG_PAGES[page];
    if (!data) return;
    var h1s = document.querySelectorAll("h1");
    Array.prototype.forEach.call(h1s, function (h1) {
      if (norm(h1.textContent) !== data.title) h1.textContent = data.title;
    });

    var container = findBlogContainer();
    if (!container) return;
    var headings = container.querySelectorAll(":scope > h5");
    var headingIndex = 0;

    for (var i = 0; i < headings.length; i++) {
      var heading = headings[i];
      var section = data.sections[headingIndex];
      if (!section) {
        hideElement(heading);
        var rest = heading.nextElementSibling;
        while (rest && rest.tagName !== "H5") {
          if (rest.tagName === "P") hideElement(rest);
          rest = rest.nextElementSibling;
        }
        continue;
      }
      if (heading.style.display === "none") heading.style.display = "";
      if (norm(heading.textContent) !== section.heading) heading.textContent = section.heading;

      var paragraphIndex = 0;
      var sibling = heading.nextElementSibling;
      while (sibling && sibling.tagName !== "H5") {
        if (sibling.tagName === "P") {
          if (paragraphIndex < section.paragraphs.length) {
            if (sibling.style.display === "none") sibling.style.display = "";
            if (sibling.textContent !== section.paragraphs[paragraphIndex]) sibling.textContent = section.paragraphs[paragraphIndex];
          } else {
            hideElement(sibling);
          }
          paragraphIndex++;
        }
        sibling = sibling.nextElementSibling;
      }
      headingIndex++;
    }
  }

  function rewriteBlogCards() {
    var cards = document.querySelectorAll('a[data-framer-name="Blog Card"]');
    Array.prototype.forEach.call(cards, function (card) {
      var href = (card.getAttribute("href") || "").split("#")[0].split("?")[0];
      var key = href.replace(/^(\.\.\/|\.\/|\/)+/, "");
      if (key.slice(-5) !== ".html") key += ".html";
      var data = BLOG_PAGES[key];
      if (!data) return;
      var heading = card.querySelector("h6");
      if (heading && norm(heading.textContent) !== data.title) heading.textContent = data.title;
      var date = BLOG_DATES[key];
      if (!date) return;
      Array.prototype.forEach.call(card.querySelectorAll("p,span"), function (el) {
        if (el.children.length) return;
        var text = norm(el.textContent);
        if (/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{1,2}, \d{4}$/.test(text) && text !== date) {
          el.textContent = date;
        }
      });
    });
  }

  function rewriteProjectCards() {
    var headings = document.querySelectorAll("h5");
    Array.prototype.forEach.call(headings, function (heading) {
      var title = norm(heading.textContent);
      if (!hasOwn(PROJECT_CARDS, title)) return;
      var card = heading.closest("a") || heading.closest("li") || heading.parentElement;
      if (!card) return;
      var tags = PROJECT_CARDS[title];
      var paragraphs = Array.prototype.filter.call(card.querySelectorAll("p"), function (p) {
        return !p.closest('[data-framer-component-type="RichTextContainer"]') || p.parentElement === card || true;
      });
      if (!paragraphs.length) return;
      paragraphs.forEach(function (p, index) {
        if (index < tags.length) {
          if (p.style.display === "none") p.style.display = "";
          if (p.textContent !== tags[index]) p.textContent = tags[index];
        } else {
          hideElement(p);
        }
      });
    });
  }

  function rewriteContactPlaceholders() {
    if (page !== "contact.html") return;
    var form = document.querySelector("form[data-framer-form]");
    if (!form) return;
    var pairs = [
      ['input[name="Name"]', "Your name"],
      ['input[name="Phone"]', "Phone or WhatsApp"],
      ['input[name="Email"]', "you@company.com"],
      ['input[name="Subject"]', "What do you want to automate?"],
      ['textarea[name="Subject"]', "Share the workflow, tools, and current bottleneck"]
    ];
    pairs.forEach(function (pair) {
      var field = form.querySelector(pair[0]);
      if (field && field.getAttribute("placeholder") !== pair[1]) {
        field.setAttribute("placeholder", pair[1]);
      }
    });
  }

  function applyAll() {
    rewriteTitle();
    rewriteChrome();
    rewriteCounters();
    applyTextMap();
    applyHeadings();
    rewriteFaq();
    rewriteServicePage();
    rewriteProjectPage();
    rewriteBlogPage();
    rewriteBlogCards();
    rewriteProjectCards();
    rewriteContactPlaceholders();
    rewriteCtaLinks();
  }

  var scheduled = false;
  var applying = false;
  var observer = null;

  function runApply() {
    if (applying) return;
    applying = true;
    if (observer) observer.disconnect();
    try {
      applyAll();
    } finally {
      if (observer) {
        observer.observe(document.documentElement, {
          childList: true,
          subtree: true,
          characterData: true,
          attributes: true,
          attributeFilter: ["placeholder"]
        });
      }
      applying = false;
    }
  }

  function scheduleApply() {
    if (scheduled || applying) return;
    scheduled = true;
    window.requestAnimationFrame(function () {
      scheduled = false;
      runApply();
    });
  }

  observer = new MutationObserver(scheduleApply);

  function boot() {
    runApply();
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["placeholder"]
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  window.addEventListener("load", scheduleApply);
  window.addEventListener("resize", scheduleApply);
  window.setTimeout(scheduleApply, 700);
  window.setTimeout(scheduleApply, 1800);
  window.setTimeout(scheduleApply, 3500);
})();
