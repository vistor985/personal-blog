/** 收藏数据 —— 见 design-doc.md v1.1 第五节 Collection 契约。Phase 3 在 /collections 渲染。 */
export type Collection = {
  title: string;
  url: string;
  description?: string;
  type: "link" | "book" | "tool" | "video";
  category: string;
  tags?: string[];
  addedAt?: string;
};

export const collections: Collection[] = [
  {
    title: "Next.js 官方文档",
    url: "https://nextjs.org/docs",
    description: "App Router 时代的权威参考。",
    type: "link",
    category: "前端",
    tags: ["Next.js", "文档"],
    addedAt: "2026-06-07",
  },
];
