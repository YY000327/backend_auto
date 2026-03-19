import { notFound } from "next/navigation";

import { AdminShell } from "@/components/admin-shell";
import { SectionCard } from "@/components/section-card";
import { automationRuns, skills } from "@/lib/mock-data";

export default async function AutomationDetailPage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const skill = skills.find((item) => item.name === name);

  if (!skill) {
    notFound();
  }

  const relatedRuns = automationRuns.filter((run) => run.name === skill.name);

  return (
    <AdminShell title={skill.displayName} description={skill.description || "查看这个自动化任务的配置和最近运行情况。"}>
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionCard title="任务信息" description="这里后续可以接入启停、立即运行和编辑配置。">
          <div className="space-y-4 text-sm text-slate-300">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-slate-400">任务名称</p>
              <p className="mt-2 text-white">{skill.displayName}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-slate-400">调度时间</p>
              <p className="mt-2 text-white">{skill.schedule}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-slate-400">负责人</p>
              <p className="mt-2 text-white">{skill.owner}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-slate-400">当前状态</p>
              <p className="mt-2 text-white">{skill.enabled ? skill.lastStatus : "disabled"}</p>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="最近运行记录" description="后续这里会直接读取 job_runs 表。">
          <div className="space-y-3">
            {relatedRuns.length ? (
              relatedRuns.map((run) => (
                <div key={run.id} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h2 className="font-medium text-white">{run.id}</h2>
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
                  <p className="mt-3 text-xs text-slate-500">
                    {run.trigger} | {run.startedAt} {run.finishedAt ? `-> ${run.finishedAt}` : ""}
                  </p>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-400">暂无运行记录。</div>
            )}
          </div>
        </SectionCard>
      </div>
    </AdminShell>
  );
}
