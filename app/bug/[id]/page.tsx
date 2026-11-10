import BugDetail from "./bug-detail";

// 静态导出无法为任意路径预渲染，这里预生成足够演示使用的编号区间。
// 图鉴数据存在 localStorage，页面本身不依赖服务端数据。
const PRE_RENDERED_BUGS = 200;

export function generateStaticParams() {
  return Array.from({ length: PRE_RENDERED_BUGS }, (_, index) => ({
    id: `BZ-${String(index + 1).padStart(4, "0")}`,
  }));
}

export default async function BugPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <BugDetail id={id} />;
}
