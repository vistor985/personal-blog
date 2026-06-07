/** 作品集数据 —— 见 design-doc.md v1.1 第五节 Project 契约。Phase 3 在 /projects 渲染。 */
export type Project = {
  slug: string;
  title: string;
  description: string;
  coverImage?: string;
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
  featured?: boolean;
  order?: number;
};

export const projects: Project[] = [
  {
    slug: "personal-blog",
    title: "个人博客网站",
    description: "你正在看的这个站点。Next.js + MDX 的纯前端 SSG 博客。",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "MDX"],
    githubUrl: "https://github.com/yourname/personal-blog",
    featured: true,
    order: 1,
  },
];
