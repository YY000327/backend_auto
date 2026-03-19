import Link from "next/link";

import { AdminShell } from "@/components/admin-shell";
import { SectionCard } from "@/components/section-card";
import { automationRuns, skills } from "@/lib/mock-data";

export default function AdminAutomationsPage() {
  return (
    <AdminShell
      title="自动化任务"
      description="查看定时任务状态，后面会增加手动运行按钮。"
    >
      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <SectionCard title="任务列表" description="后面会接 skills 表。">
          <div className="space-y-3">
            {skills.map((skill) => (
              <Link
                key={skill.name}
                href={`/admin/automations/${skill.name}`}
                className="block rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-cyan-300/30 hover:bg-white/[0.07]"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="font-medium text-white">{skill.displayName}</h2>
                    <p className="mt-1 text-sm text-slate-400">{skill.schedule}</p>
                    {skill.description ? <p className="mt-2 text-sm text-slate-500">{skill.description}</p> : null}
                    <p className="mt-1 text-xs text-slate-500">{skill.owner}</p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${
                      skill.lastStatus === "ok"
                        ? "bg-emerald-400/15 text-emerald-300"
                        : skill.lastStatus === "running"
                          ? "bg-amber-400/15 text-amber-300"
                          : "bg-rose-400/15 text-rose-300"
                    }`}
                  >
                    {skill.enabled ? skill.lastStatus : "disabled"}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="运行记录" description="后面这里会直接接 job_runs 表。">
          <div className="space-y-3">
            {automationRuns.slice(0, 3).map((run) => (
              <div key={run.id} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="font-medium text-white">{run.id}</h2>
                    <p className="mt-1 text-sm text-slate-400">{run.name}</p>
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
                <p className="mt-3 text-sm leading-7 text-slate-300">{run.summary}</p>
                <p className="mt-3 text-xs text-slate-500">
                  {run.trigger} | {run.startedAt} {run.finishedAt ? `-> ${run.finishedAt}` : ""}
                </p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </AdminShell>
  );
}
