import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { blogPosts } from "@/lib/mock-data";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((entry) => entry.slug === slug);

  if (!post) {
    return {
      title: "Article not found",
    };
  }

  return {
    title: post.seoTitle,
    description: post.seoDescription,
  };
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((entry) => entry.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-6 py-16 lg:px-8">
        <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">{post.category}</p>
        <h1 className="mt-4 font-display text-5xl font-semibold">{post.title}</h1>
        <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-400">
          <span>{post.date}</span>
          <span>{post.readTime}</span>
          <span>Status: {post.status}</span>
        </div>
        <p className="mt-8 text-lg leading-8 text-slate-300">{post.excerpt}</p>

        <article className="mt-12 space-y-6 rounded-3xl border border-white/10 bg-white/5 p-8 text-base leading-8 text-slate-200">
          {post.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
