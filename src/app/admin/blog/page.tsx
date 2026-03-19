import { AdminShell } from "@/components/admin-shell";
import { SectionCard } from "@/components/section-card";
import { blogPosts } from "@/lib/mock-data";

export default function AdminBlogPage() {
  return (
    <AdminShell
      title="博客管理"
      description="查看文章、分类、发布时间和状态。"
    >
      <SectionCard title="文章列表" description="后面这里会直接接 Supabase blog 表。">
        <div className="overflow-hidden rounded-3xl border border-white/10">
          <table className="min-w-full divide-y divide-white/10 text-left text-sm">
            <thead className="bg-white/5 text-slate-400">
              <tr>
                <th className="px-4 py-3">标题</th>
                <th className="px-4 py-3">分类</th>
                <th className="px-4 py-3">日期</th>
                <th className="px-4 py-3">阅读时间</th>
                <th className="px-4 py-3">状态</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 bg-slate-950/60">
              {blogPosts.map((post) => (
                <tr key={post.id}>
                  <td className="px-4 py-4 text-white">{post.title}</td>
                  <td className="px-4 py-4 text-slate-300">{post.category}</td>
                  <td className="px-4 py-4 text-slate-300">{post.date}</td>
                  <td className="px-4 py-4 text-slate-300">{post.readTime}</td>
                  <td className="px-4 py-4 text-slate-300">{post.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </AdminShell>
  );
}
