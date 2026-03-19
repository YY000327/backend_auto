import Link from "next/link";

const navItems = [
  { href: "/blog", label: "博客" },
  { href: "/admin", label: "后台" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-white/10 bg-slate-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-slate-100 uppercase">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-400/10 text-cyan-200">
            RA
          </span>
          瑞兴后台
        </Link>

        <nav className="flex items-center gap-6 text-sm text-slate-300">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
