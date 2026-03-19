import type { Metadata } from "next";
import Link from "next/link";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { blogPosts } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "博客",
  description: "用于展示文章内容的博客页面。",
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">博客</p>
          <h1 className="mt-4 font-display text-5xl font-semibold">文章列表</h1>
          <p className="mt-5 text-base leading-8 text-slate-300">
            这里展示网站文章内容。当前是演示数据，后面会直接连接 Supabase 的 blog 表。
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {blogPosts.map((post) => (
            <article key={post.slug} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center justify-between gap-4 text-sm text-slate-400">
                <span>{post.category}</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="mt-4 text-2xl font-semibold text-white">{post.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-300">{post.excerpt}</p>
              <div className="mt-5 flex items-center justify-between text-sm text-slate-500">
                <span>{post.date}</span>
                <Link href={`/blog/${post.slug}`} className="font-medium text-cyan-300 transition hover:text-cyan-200">
                  查看详情
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
