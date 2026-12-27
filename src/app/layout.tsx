import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "오피스 생존 본캐 테스트 — UI 데모",
  description: "2030 직장인 B급 감성 × HRD 강점 테스트 Shadcn/ui 컴포넌트 데모",
};

/**
 * 전역 루트 레이아웃
 * - Pretendard 웹폰트 CDN 및 전역 테마 CSS(globals.css)를 로드합니다.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
