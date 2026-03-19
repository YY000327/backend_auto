import Link from "next/link";
import { ReactNode } from "react";

const adminLinks = [
  { href: "/admin", label: "总览" },
  { href: "/admin/blog", label: "博客" },
  { href: "/admin/automations", label: "自动化" },
  { href: "/admin/customers", label: "客户" },
  { href: "/admin/needs", label: "需求" },
  { href: "/admin/settings", label: "设置" },
];

export function AdminShell({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:px-8">
        <aside className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
          <div className="mb-6">
            <p className="text-xs uppercase tracking-[0.24em] text-cyan-300">控制台</p>
            <h2 className="mt-2 text-xl font-semibold">瑞兴后台</h2>
          </div>
          <nav className="space-y-2">
            {adminLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-2xl px-4 py-3 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        <main className="space-y-6">
          <section className="rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.16),_transparent_40%),linear-gradient(180deg,_rgba(15,23,42,0.98),_rgba(2,6,23,0.98))] p-8">
            <p className="text-xs uppercase tracking-[0.24em] text-cyan-300">后台</p>
            <h1 className="mt-2 text-3xl font-semibold">{title}</h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">{description}</p>
          </section>
          {children}
        </main>
      </div>
    </div>
  );
}
