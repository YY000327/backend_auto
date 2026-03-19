export type BlogPost = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  imageAlt: string;
  status: "published" | "draft";
  seoTitle: string;
  seoDescription: string;
  content: string[];
};

export type Customer = {
  id: string;
  company: string;
  contact: string;
  market: string;
  source: string;
  stage: "new" | "qualified" | "proposal" | "negotiation";
  latestNeed: string;
  lastTouch: string;
};

export type CustomerNeed = {
  id: string;
  customer: string;
  material: string;
  product: string;
  quantity: string;
  priority: "high" | "medium" | "low";
  status: "open" | "quoted" | "sampling" | "closed";
  dueDate: string;
};

export type AutomationRun = {
  id: string;
  name: string;
  trigger: "schedule" | "manual" | "webhook";
  status: "ok" | "running" | "error";
  startedAt: string;
  finishedAt: string | null;
  summary: string;
};

export type SkillDefinition = {
  name: string;
  displayName: string;
  schedule: string;
  enabled: boolean;
  owner: string;
  lastStatus: "ok" | "running" | "error";
  description?: string;
};
