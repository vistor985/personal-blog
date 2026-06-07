"use client";

import * as React from "react";
import { siteConfig } from "@/lib/site";
import { Button } from "@/components/ui/button";

type Status = "idle" | "submitting" | "success" | "error";

const fieldClass =
  "w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

export function ContactForm() {
  const [status, setStatus] = React.useState<Status>("idle");
  const endpoint = siteConfig.formspreeId
    ? `https://formspree.io/f/${siteConfig.formspreeId}`
    : "";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!endpoint) {
      setStatus("error");
      return;
    }
    const form = e.currentTarget;
    setStatus("submitting");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-md border border-border bg-secondary p-6 text-sm">
        ✅ 已收到你的留言，谢谢！我会尽快回复。
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {!siteConfig.formspreeId && (
        <p className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          表单未配置：请在 <code>.env.local</code> 设置{" "}
          <code>NEXT_PUBLIC_FORMSPREE_ID</code>。
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
            姓名
          </label>
          <input id="name" name="name" required className={fieldClass} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
            邮箱
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className={fieldClass}
          />
        </div>
      </div>
      <div>
        <label htmlFor="subject" className="mb-1.5 block text-sm font-medium">
          主题（选填）
        </label>
        <input id="subject" name="subject" className={fieldClass} />
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
          留言
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={fieldClass}
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-destructive">
          提交失败，请稍后重试，或直接邮件联系：{siteConfig.social.email}
        </p>
      )}

      <Button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "提交中…" : "发送"}
      </Button>
    </form>
  );
}
