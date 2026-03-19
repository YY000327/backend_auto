import { AdminShell } from "@/components/admin-shell";
import { SectionCard } from "@/components/section-card";
import { StatCard } from "@/components/stat-card";
import { automationRuns, customers, customerNeeds, dashboardStats } from "@/lib/mock-data";

export default function AdminOverviewPage() {
  return (
    <AdminShell
      title="后台总览"
      description="这里用于看网站内容、客户状态和自动化任务执行情况。"
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((item) => (
          <StatCard key={item.label} label={item.label} value={item.value} note={item.note} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <SectionCard title="最近任务" description="后面这里会直接读取 job_runs 表。">
          <div className="space-y-3">
            {automationRuns.slice(0, 2).map((run) => (
              <div key={run.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-medium text-white">{run.name}</h3>
                    <p className="mt-1 text-sm text-slate-400">{run.summary}</p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${
                      run.status === "ok"
                        ? "bg-emerald-400/15 text-emerald-300"
                        : run.status === "running"
                          ? "bg-amber-400/15 text-amber-300"
                          : "bg-rose-400/15 text-rose-300"
                    }`}
                  >
                    {run.status}
                  </span>
                </div>
                <div className="mt-3 text-xs text-slate-500">
                  {run.trigger} | {run.startedAt} {run.finishedAt ? `-> ${run.finishedAt}` : ""}
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="销售摘要" description="先保留最核心的两个数字。">
          <div className="space-y-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm text-slate-400">活跃客户</p>
              <p className="mt-2 text-3xl font-semibold text-white">{customers.length}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm text-slate-400">进行中需求</p>
              <p className="mt-2 text-3xl font-semibold text-white">
                {customerNeeds.filter((item) => item.status !== "closed").length}
              </p>
            </div>
          </div>
        </SectionCard>
      </div>
    </AdminShell>
  );
}
