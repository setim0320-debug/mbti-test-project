import * as React from "react";
import { AlertTriangle, HeartHandshake } from "lucide-react";
import { cn } from "@/lib/utils";
import type { MatchInfo } from "@/types/mbti";

export interface MatchCardProps {
  /** 궁합 종류: best(찰떡 궁합) 또는 caution(혐관 궁합) */
  variant: "best" | "caution";
  /** 상대 유형 궁합 정보 */
  match: MatchInfo;
  /** 추가 스타일 클래스 */
  className?: string;
}

/**
 * 찰떡 / 혐관 궁합 카드 컴포넌트
 * - 에메랄드 그린(#10B981) / 코랄 레드(#F43F5E) 시맨틱 컬러 적용
 * - 색상 외 보조 단서(아이콘, 텍스트 라벨 배지)를 함께 제공해 WCAG 접근성 준수
 * - 다크 모드 전용 반투명 틴트 및 테두리 대응
 */
export function MatchCard({ variant, match, className }: MatchCardProps) {
  const isBest = variant === "best";

  return (
    <article
      aria-label={isBest ? "찰떡 궁합 유형" : "혐관 궁합 유형"}
      className={cn(
        "rounded-2xl border p-5 transition-colors",
        isBest
          ? "border-emerald-200 bg-[#ECFDF5] text-slate-900 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-100"
          : "border-rose-200 bg-[#FFF1F2] text-slate-900 dark:border-rose-500/30 dark:bg-rose-950/40 dark:text-rose-100",
        className
      )}
    >
      {/* 상단 배지 + 아이콘 */}
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold",
            isBest
              ? "bg-[#10B981] text-white dark:bg-emerald-500/20 dark:text-emerald-300"
              : "bg-[#F43F5E] text-white dark:bg-rose-500/20 dark:text-rose-300"
          )}
        >
          {isBest ? (
            <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{isBest ? "찰떡 궁합" : "혐관 궁합 (주의)"}</span>
        </span>

        <span
          className={cn(
            "text-xs font-extrabold tracking-wider",
            isBest
              ? "text-emerald-700 dark:text-emerald-300"
              : "text-rose-700 dark:text-rose-300"
          )}
        >
          {match.code}
        </span>
      </div>

      {/* 상대 유형명 */}
      <h3 className="mb-1.5 text-base font-bold text-foreground">
        {match.name}
      </h3>

      {/* 궁합 설명 */}
      <p className="text-[14px] leading-relaxed text-foreground/85 dark:text-slate-200">
        {match.reason}
      </p>
    </article>
  );
}
