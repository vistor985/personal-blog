import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = { title: "作品集" };

// Phase 3 实现：读取 content/projects 渲染项目卡片
export default function ProjectsPage() {
  return <ComingSoon title="作品集" />;
}
