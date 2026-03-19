import { AdminShell } from "@/components/admin-shell";
import { SectionCard } from "@/components/section-card";
import { customerNeeds } from "@/lib/mock-data";

export default function AdminNeedsPage() {
  return (
    <AdminShell
      title="需求管理"
      description="集中看客户当前的材料、产品和报价需求。"
    >
      <SectionCard title="需求列表" description="后面再增加筛选和状态流转。">
        <div className="overflow-hidden rounded-3xl border border-white/10">
          <table className="min-w-full divide-y divide-white/10 text-left text-sm">
            <thead className="bg-white/5 text-slate-400">
              <tr>
                <th className="px-4 py-3">客户</th>
                <th className="px-4 py-3">材质</th>
                <th className="px-4 py-3">产品</th>
                <th className="px-4 py-3">数量</th>
                <th className="px-4 py-3">优先级</th>
                <th className="px-4 py-3">状态</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 bg-slate-950/60">
              {customerNeeds.map((need) => (
                <tr key={need.id}>
                  <td className="px-4 py-4 text-white">{need.customer}</td>
                  <td className="px-4 py-4 text-slate-300">{need.material}</td>
                  <td className="px-4 py-4 text-slate-300">{need.product}</td>
                  <td className="px-4 py-4 text-slate-300">{need.quantity}</td>
                  <td className="px-4 py-4 text-slate-300">{need.priority}</td>
                  <td className="px-4 py-4 text-slate-300">{need.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </AdminShell>
  );
}
