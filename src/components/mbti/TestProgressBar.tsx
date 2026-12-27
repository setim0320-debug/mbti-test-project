"use client";

import * as React from "react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export interface TestProgressBarProps {
  /** 현재 문항 번호 (1부터 시작) */
  currentStep: number;
  /** 전체 문항 수 (기본 9) */
  totalSteps: number;
  /** 추가 스타일 클래스 */
  className?: string;
}

/**
 * 질문 화면 최상단 고정 진행률 표시 바
 * - 좌측: Q3 / 9 (Bold), 우측: "퇴근까지 N문항 남음..."
 * - 스크린 리더를 위해 진행률 aria-label과 현재/전체 문항 정보를 제공합니다.
 */
export function TestProgressBar({
  currentStep,
  totalSteps,
  className,
}: TestProgressBarProps) {
  const remaining = Math.max(totalSteps - currentStep, 0);
  const percentage = Math.min(
    Math.max(Math.round((currentStep / totalSteps) * 100), 0),
    100
  );

  const hintText =
    remaining === 0
      ? "마지막 문항! 곧 퇴근입니다"
      : `퇴근까지 ${remaining}문항 남음...`;

  return (
    <header
      className={cn(
        "sticky top-0 z-10 -mx-5 bg-background/85 px-5 py-3 backdrop-blur-sm",
        className
      )}
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-bold tracking-tight text-foreground">
          Q{currentStep}{" "}
          <span className="font-medium text-muted-foreground">
            / {totalSteps}
          </span>
        </span>
        <span className="text-[13px] font-medium text-muted-foreground">
          {hintText}
        </span>
      </div>

      <Progress
        value={percentage}
        aria-label={`테스트 진행률: 총 ${totalSteps}문항 중 ${currentStep}번째 문항 (${percentage}%)`}
      />
    </header>
  );
}
