import { AdminShell } from "@/components/admin-shell";
import { SectionCard } from "@/components/section-card";
import { customers } from "@/lib/mock-data";

export default function AdminCustomersPage() {
  return (
    <AdminShell
      title="客户管理"
      description="查看客户、来源和当前阶段。"
    >
      <SectionCard title="客户列表" description="后面再补筛选、负责人和跟进记录。">
        <div className="grid gap-4">
          {customers.map((customer) => (
            <article key={customer.id} className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-cyan-300">{customer.id}</p>
                  <h2 className="mt-2 text-xl font-semibold text-white">{customer.company}</h2>
                  <p className="mt-2 text-sm text-slate-400">
                    {customer.contact} | {customer.market} | {customer.source}
                  </p>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-200">
                  {customer.stage}
                </span>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-300">{customer.latestNeed}</p>
              <p className="mt-3 text-xs text-slate-500">Last touch: {customer.lastTouch}</p>
            </article>
          ))}
        </div>
      </SectionCard>
    </AdminShell>
  );
}
