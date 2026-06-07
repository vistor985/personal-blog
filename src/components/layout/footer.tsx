import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { siteConfig } from "@/lib/site";

export function Footer() {
  const year = 2026; // 静态站点；如需动态年份可改为 new Date().getFullYear()
  return (
    <footer className="border-t border-border/60">
      <div className="container flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          © {year} {siteConfig.author}. 用 Next.js 构建。
        </p>
        <div className="flex items-center gap-4">
          <Link
            href={siteConfig.social.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            <GithubIcon className="h-5 w-5" />
          </Link>
          <Link
            href={`mailto:${siteConfig.social.email}`}
            aria-label="邮箱"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            <Mail className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
