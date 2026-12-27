import * as React from "react";
import { cn } from "@/lib/utils";
import type { DisplayMode } from "@/types/mbti";

export interface MobileShellProps {
  /** 화면 내부에 렌더링될 자식 요소 */
  children: React.ReactNode;
  /** 테마 모드 (meme: B급 밈 모드, hrd: HRD 진지 모드) */
  mode?: DisplayMode;
  /** 하단 고정 액션 바가 있을 때 하단 여백 확보 여부 */
  hasStickyFooter?: boolean;
  /** 추가 스타일 클래스 */
  className?: string;
}

/**
 * 모바일 퍼스트 단일 컬럼 레이아웃 컨테이너
 * - 출근길 한 손 조작에 맞춘 max-w-[480px] 중앙 정렬 앱 프레임
 * - 데스크톱 뷰에서는 바깥 영역에 은은한 슬레이트 배경을 적용해 앱 영역을 구분합니다.
 */
export function MobileShell({
  children,
  mode = "meme",
  hasStickyFooter = false,
  className,
}: MobileShellProps) {
  return (
    <div
      data-mode={mode}
      className="min-h-dvh w-full bg-slate-100 dark:bg-slate-950 transition-colors duration-200 motion-reduce:transition-none"
    >
      <main
        className={cn(
          "mx-auto min-h-dvh w-full max-w-[480px] bg-background px-5 py-6 text-foreground shadow-sm dark:shadow-none",
          hasStickyFooter && "pb-28",
          className
        )}
      >
        {children}
      </main>
    </div>
  );
}
