import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = { title: "收藏夹" };

// Phase 3 实现：读取 content/collections，按分类筛选展示
export default function CollectionsPage() {
  return <ComingSoon title="收藏夹" />;
}
