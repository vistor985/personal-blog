/** 站点级配置：导航、社交链接、第三方 ID。集中在此，页面与组件统一引用。 */
export const siteConfig = {
  name: "我的博客",
  title: "我的博客 — 个人成长与作品",
  description:
    "记录成长、展示作品、整理收藏的个人博客。基于 Next.js + MDX 构建。",
  url: "https://example.com", // TODO: 上线前替换为真实域名
  author: "博主",
  // 主导航（前台 IA，见 design-doc 第三节）
  nav: [
    { title: "首页", href: "/" },
    { title: "博客", href: "/blog" },
    { title: "作品集", href: "/projects" },
    { title: "收藏夹", href: "/collections" },
    { title: "关于", href: "/about" },
    { title: "联系", href: "/contact" },
  ],
  // 社交链接（关于/联系/页脚共用）
  social: {
    github: "https://github.com/yourname", // TODO
    email: "you@example.com", // TODO
  },
  // 联系表单（Formspree，见 design-doc v1.1 第 2.1 节）。在 .env.local 配置：
  // NEXT_PUBLIC_FORMSPREE_ID=xxxxx
  formspreeId: process.env.NEXT_PUBLIC_FORMSPREE_ID ?? "",
};

export type SiteConfig = typeof siteConfig;
