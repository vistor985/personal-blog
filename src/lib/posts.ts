import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

/**
 * 文章 frontmatter 契约 —— 见 design-doc.md v1.1 第五节。
 * 构建期校验：缺必填或类型不符则抛错，构建失败（不让坏内容上线）。
 */
export const postFrontmatterSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1).optional(), // 默认取文件名；上线后不可改
  summary: z.string().min(1),
  publishedAt: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}/, "publishedAt 需为 ISO 日期，如 2026-06-07"),
  updatedAt: z.string().optional(),
  coverImage: z.string().optional(),
  category: z.string().min(1),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
});

export type PostFrontmatter = z.infer<typeof postFrontmatterSchema>;
export type Post = PostFrontmatter & { slug: string; content: string };

function readPostFile(fileName: string): Post {
  const raw = fs.readFileSync(path.join(POSTS_DIR, fileName), "utf8");
  const { data, content } = matter(raw);
  const parsed = postFrontmatterSchema.safeParse(data);
  if (!parsed.success) {
    const detail = parsed.error.issues
      .map((i) => `  - ${i.path.join(".") || "(root)"}: ${i.message}`)
      .join("\n");
    throw new Error(`内容校验失败 content/posts/${fileName}:\n${detail}`);
  }
  const fm = parsed.data;
  const slug = fm.slug ?? fileName.replace(/\.mdx?$/, "");
  return { ...fm, slug, content };
}

/** 读取全部文章（默认排除草稿），按发布日期倒序。 */
export function getAllPosts({ includeDrafts = false } = {}): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map(readPostFile)
    .filter((p) => includeDrafts || !p.draft)
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export function getPostBySlug(slug: string): Post | null {
  return (
    getAllPosts({ includeDrafts: true }).find((p) => p.slug === slug) ?? null
  );
}
