import type { AutomationRun, BlogPost, Customer, CustomerNeed, SkillDefinition } from "@/lib/types";

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: "stainless-steel-grade-selection-for-high-temperature-applications",
    title: "Stainless Steel Grade Selection for High-Temperature Applications",
    excerpt: "How to match stainless steel grades to thermal service conditions without adding unnecessary cost.",
    category: "Materials",
    date: "2026-03-19",
    readTime: "5 min read",
    image:
      "https://ciilwxtjbgddidwyhnue.supabase.co/storage/v1/object/public/ruixing_web/blog/stainless-steel-grade-selection-for-high-temperature-applications.jpg",
    imageAlt: "Exterior view of a stainless steel factory facility",
    status: "published",
    seoTitle: "High-Temperature Stainless Steel Grade Selection Guide",
    seoDescription: "A practical guide for buyers choosing stainless steel grades for high-temperature service conditions.",
    content: [
      "Industrial buyers rarely fail because they choose a famous grade. They fail because they choose a grade without checking actual service temperature, load, atmosphere, and fabrication constraints.",
      "A strong website for your business should turn this kind of technical clarity into searchable content, then connect it to customer intent, quoting workflows, and internal follow-up.",
      "This project framework is built for exactly that: publish content, manage customers, and track automation outcomes in one place.",
    ],
  },
  {
    id: 2,
    slug: "inside-our-stainless-steel-production-line",
    title: "Inside Our Stainless Steel Production Line",
    excerpt: "A clear walkthrough of rolling, annealing, finishing, and quality control.",
    category: "Production",
    date: "2026-01-20",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122",
    imageAlt: "Steel production line",
    status: "published",
    seoTitle: "Inside Our Stainless Steel Production Line",
    seoDescription: "Learn how our stainless steel production line maintains quality from coil to shipment.",
    content: [
      "Production content works best when it answers the buyer questions behind every RFQ: consistency, tolerance control, documentation, and traceability.",
    ],
  },
];

export const customers: Customer[] = [
  {
    id: "CUS-001",
    company: "Northforge Process Systems",
    contact: "Ethan Brooks",
    market: "United States",
    source: "Customs lead",
    stage: "proposal",
    latestNeed: "316L plate for food equipment frames",
    lastTouch: "2026-03-18",
  },
  {
    id: "CUS-002",
    company: "Helios Thermal Engineering",
    contact: "Marta Silva",
    market: "Portugal",
    source: "Organic blog inquiry",
    stage: "qualified",
    latestNeed: "310S sheet for furnace shielding",
    lastTouch: "2026-03-17",
  },
  {
    id: "CUS-003",
    company: "Metro Build Supply",
    contact: "Ryan Patel",
    market: "Canada",
    source: "Website form",
    stage: "negotiation",
    latestNeed: "304 decorative sheet with brushed finish",
    lastTouch: "2026-03-19",
  },
];

export const customerNeeds: CustomerNeed[] = [
  {
    id: "NEED-101",
    customer: "Northforge Process Systems",
    material: "316L",
    product: "Plate",
    quantity: "18 tons",
    priority: "high",
    status: "quoted",
    dueDate: "2026-03-22",
  },
  {
    id: "NEED-102",
    customer: "Helios Thermal Engineering",
    material: "310S",
    product: "Sheet",
    quantity: "6 tons",
    priority: "medium",
    status: "sampling",
    dueDate: "2026-03-25",
  },
  {
    id: "NEED-103",
    customer: "Metro Build Supply",
    material: "304",
    product: "Decorative sheet",
    quantity: "3 containers",
    priority: "high",
    status: "open",
    dueDate: "2026-03-21",
  },
];

export const automationRuns: AutomationRun[] = [
  {
    id: "RUN-20260319-01",
    name: "stainless-steel-blog-supabase-publisher",
    trigger: "schedule",
    status: "ok",
    startedAt: "2026-03-19T17:28:42+08:00",
    finishedAt: "2026-03-19T17:29:36+08:00",
    summary: "Published one blog post and uploaded one image to Supabase Storage.",
  },
  {
    id: "RUN-20260319-02",
    name: "cailianshe-a-share-feishu-daily",
    trigger: "schedule",
    status: "running",
    startedAt: "2026-03-19T08:55:00+08:00",
    finishedAt: null,
    summary: "Collecting latest hot items and preparing digest draft.",
  },
  {
    id: "RUN-20260318-04",
    name: "customs-lead-refresh",
    trigger: "manual",
    status: "error",
    startedAt: "2026-03-18T20:10:00+08:00",
    finishedAt: "2026-03-18T20:11:11+08:00",
    summary: "Failed because the source feed schema changed.",
  },
];

export const skills: SkillDefinition[] = [
  {
    name: "stainless-steel-blog-supabase-publisher",
    displayName: "Stainless Steel Blog Publisher",
    schedule: "Every day at 09:00 Asia/Shanghai",
    enabled: true,
    owner: "Content Ops",
    lastStatus: "ok",
    description: "每天生成一篇英文不锈钢博客，上传图片并写入 Supabase。",
  },
  {
    name: "customs-lead-refresh",
    displayName: "Customs Lead Refresh",
    schedule: "Every weekday at 08:30 Asia/Shanghai",
    enabled: true,
    owner: "Sales Ops",
    lastStatus: "error",
    description: "同步 customs 相关线索并更新客户池。",
  },
  {
    name: "quote-followup-reminder",
    displayName: "Quote Follow-up Reminder",
    schedule: "Every day at 17:30 Asia/Shanghai",
    enabled: false,
    owner: "CRM",
    lastStatus: "running",
    description: "提醒报价后的客户跟进动作。",
  },
];

export const dashboardStats = [
  { label: "已发布文章", value: "24", note: "本月 +6" },
  { label: "进行中需求", value: "18", note: "高优先级 7 条" },
  { label: "任务成功率", value: "92%", note: "最近 30 次" },
  { label: "有效客户", value: "11", note: "含网站与 customs" },
];
