/** Phase 1 占位：尚未实现的页面统一展示，避免导航 404。Phase 2/3 替换。 */
export function ComingSoon({ title }: { title: string }) {
  return (
    <div className="container py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        <p className="mt-4 text-muted-foreground">即将上线，敬请期待。</p>
      </div>
    </div>
  );
}
