import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bug Zoo",
  description: "把你最烦的报错，扔进来。辨认科属，生成标本，修复后送别。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen font-sans">
        <header className="hairline border-b">
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
            <Link href="/" className="group flex items-baseline gap-3">
              <span className="font-serif text-xl tracking-[0.06em]">
                BUG ZOO
              </span>
              <span className="label hidden sm:inline">
                报错标本馆 · Error Specimen Hall
              </span>
            </Link>
            <nav className="flex items-center gap-4 text-[13px] sm:gap-6">
              <Link
                href="/"
                className="text-ink/60 transition-colors hover:text-ink"
              >
                收容所
              </Link>
              <Link
                href="/zoo"
                className="text-ink/60 transition-colors hover:text-ink"
              >
                图鉴
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto w-full max-w-5xl px-4 pb-16 sm:px-6 sm:pb-24">{children}</main>
        <footer className="hairline border-t">
          <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-5 sm:px-6 sm:py-6">
            <span className="label">BZ · 报错标本馆</span>
            <span className="label">所有诊断仅供验证，不自动改代码</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
