"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import type { DisplayMode } from "@/types/mbti";

export interface ModeToggleProps {
  /** 현재 활성 모드 (meme | hrd) */
  mode: DisplayMode;
  /** 모드 변경 시 호출되는 콜백 */
  onChange: (mode: DisplayMode) => void;
  /** 추가 스타일 클래스 */
  className?: string;
}

/**
 * 결과 화면 최상단 모드 전환 토글 (Segmented Control)
 * - 🤪 B급 밈 모드 ↔ 💼 HRD 진지 모드 즉시 전환
 * - 장식용 이모지에 aria-hidden="true", 각 버튼에 aria-pressed 및 44px 이상 터치 영역 적용
 */
export function ModeToggle({ mode, onChange, className }: ModeToggleProps) {
  return (
    <div
      role="group"
      aria-label="결과 표시 모드 선택"
      className={cn(
        "sticky top-2 z-20 mx-auto grid w-full grid-cols-2 rounded-full border border-border bg-secondary/90 p-1 backdrop-blur-sm",
        className
      )}
    >
      <button
        type="button"
        aria-pressed={mode === "meme"}
        onClick={() => onChange("meme")}
        className={cn(
          "flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-3 text-sm font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none cursor-pointer",
          mode === "meme"
            ? "bg-card text-foreground shadow-sm dark:bg-slate-800"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <span aria-hidden="true">🤪</span>
        <span>B급 밈 모드</span>
      </button>

      <button
        type="button"
        aria-pressed={mode === "hrd"}
        onClick={() => onChange("hrd")}
        className={cn(
          "flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-3 text-sm font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none cursor-pointer",
          mode === "hrd"
            ? "bg-primary text-primary-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <span aria-hidden="true">💼</span>
        <span>HRD 진지 모드</span>
      </button>
    </div>
  );
}
