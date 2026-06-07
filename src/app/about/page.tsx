import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "关于",
  description: "个人介绍、技能与经历。",
};

export default function AboutPage() {
  return (
    <div className="container py-16">
      <article className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight">关于我</h1>
        <p className="mt-6 text-muted-foreground">
          这里是个人介绍。简单说说你是谁、在做什么、对什么感兴趣。
          {/* TODO: 替换为真实个人介绍 */}
        </p>

        <h2 className="mt-10 text-xl font-semibold">技能</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {["TypeScript", "React", "Next.js", "Node.js", "Tailwind CSS"].map(
            (skill) => (
              <li
                key={skill}
                className="rounded-full border border-border bg-secondary px-3 py-1 text-sm text-secondary-foreground"
              >
                {skill}
              </li>
            )
          )}
        </ul>

        <h2 className="mt-10 text-xl font-semibold">经历</h2>
        <ol className="mt-4 space-y-4 border-l border-border pl-6">
          <li className="relative">
            <span className="absolute -left-[1.65rem] top-1 h-3 w-3 rounded-full bg-brand" />
            <p className="font-medium">某段经历标题</p>
            <p className="text-sm text-muted-foreground">2024 — 至今 · 简述</p>
          </li>
        </ol>
      </article>
    </div>
  );
}
