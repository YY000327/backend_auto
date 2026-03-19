import { AdminShell } from "@/components/admin-shell";
import { SectionCard } from "@/components/section-card";
import { env, hasPublicSupabaseEnv } from "@/lib/env";

export default function AdminSettingsPage() {
  return (
    <AdminShell
      title="系统设置"
      description="这里先展示环境变量准备情况和下一步开发方向。"
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard title="环境变量" description="Service Role 只放在服务端。">
          <div className="space-y-3 text-sm">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-slate-400">NEXT_PUBLIC_SUPABASE_URL</p>
              <p className="mt-2 break-all text-white">{env.supabaseUrl || "Not set"}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-slate-400">NEXT_PUBLIC_SUPABASE_ANON_KEY</p>
              <p className="mt-2 text-white">{hasPublicSupabaseEnv ? "已配置" : "未配置"}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-slate-400">SUPABASE_SERVICE_ROLE_KEY</p>
              <p className="mt-2 text-white">{env.supabaseServiceRoleKey ? "服务端已配置" : "未配置"}</p>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="下一步" description="优先把数据和动作接起来。">
          <ul className="space-y-3 text-sm leading-7 text-slate-300">
            <li>接入 Supabase 真数据。</li>
            <li>给后台加登录保护。</li>
            <li>给自动化页增加手动运行入口。</li>
            <li>补 SEO 配置和部署。</li>
          </ul>
        </SectionCard>
      </div>
    </AdminShell>
  );
}
