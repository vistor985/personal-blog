import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const recentPosts = getAllPosts().slice(0, 3);

  return (
    <div className="container py-16 sm:py-24">
      {/* Hero */}
      <section className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          你好，我是{" "}
          <span className="bg-gradient-to-r from-brand to-brand-accent bg-clip-text text-transparent">
            {siteConfig.author}
          </span>
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">
          {siteConfig.description}
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Button asChild>
            <Link href="/blog">
              阅读博客 <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/about">关于我</Link>
          </Button>
        </div>
      </section>

      {/* 精选/最新文章 */}
      <section className="mx-auto mt-20 max-w-3xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold tracking-tight">最新文章</h2>
          <Link
            href="/blog"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            全部 →
          </Link>
        </div>

        {recentPosts.length === 0 ? (
          <p className="text-muted-foreground">还没有文章，敬请期待。</p>
        ) : (
          <ul className="divide-y divide-border">
            {recentPosts.map((post) => (
              <li key={post.slug} className="py-5">
                <Link href={`/blog/${post.slug}`} className="group block">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-medium transition-colors group-hover:text-primary">
                      {post.title}
                    </h3>
                    <time className="shrink-0 text-sm text-muted-foreground">
                      {post.publishedAt}
                    </time>
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                    {post.summary}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
