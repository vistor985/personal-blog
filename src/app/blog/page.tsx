import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = { title: "博客" };

// Phase 2 实现：文章列表（分类/标签/搜索/分页）+ 详情页
export default function BlogPage() {
  return <ComingSoon title="博客" />;
}
