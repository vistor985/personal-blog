import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { siteConfig } from "@/lib/site";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "联系",
  description: "给我留言，或通过社交媒体联系。",
};

export default function ContactPage() {
  return (
    <div className="container py-16">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight">联系我</h1>
        <p className="mt-4 text-muted-foreground">
          有问题、合作或只是想打个招呼？填表或通过下方链接联系我。
        </p>

        <div className="mt-8">
          <ContactForm />
        </div>

        <div className="mt-10 flex items-center gap-4 border-t border-border pt-6">
          <Link
            href={siteConfig.social.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <GithubIcon className="h-4 w-4" /> GitHub
          </Link>
          <Link
            href={`mailto:${siteConfig.social.email}`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <Mail className="h-4 w-4" /> {siteConfig.social.email}
          </Link>
        </div>
      </div>
    </div>
  );
}
