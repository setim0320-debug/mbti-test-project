import * as React from "react";
import { TYPE_THEME_MAP } from "@/lib/theme-tokens";
import { cn } from "@/lib/utils";
import type { DisplayMode, MbtiResult } from "@/types/mbti";

export interface ResultIdCardProps {
  /** 최종 결과 유형 데이터 */
  result: MbtiResult;
  /** 사원증에 표시할 사용자 이름 (user.name, 선택) */
  userName?: string;
  /** 현재 표시 모드 (B급 밈 모드 | HRD 진지 모드) */
  mode?: DisplayMode;
  /** 인스타 스토리 저장용 9:16 비율 컨테이너 활성화 여부 */
  storyAspect?: boolean;
  /** 추가 스타일 클래스 */
  className?: string;
}

/**
 * 결과 히어로 카드 (오피스 사원증 / 인스타 스토리 저장용)
 * - 상단 사원증 펀칭 홀(스트랩) 모티프와 8종 유형별 시그니처 컬러 틴트 적용
 * - HRD 진지 모드에서는 차분한 리포트 스타일로 자동 전환
 * - storyAspect=true 시 9:16 비율(aspect-[9/16])로 이미지 캡처에 최적화된 레이아웃 제공
 */
export function ResultIdCard({
  result,
  userName,
  mode = "meme",
  storyAspect = false,
  className,
}: ResultIdCardProps) {
  const theme = TYPE_THEME_MAP[result.code];
  const isHrd = mode === "hrd";
  const displayName = userName?.trim();

  return (
    <article
      aria-label={`${result.name} 사원증 결과 카드`}
      className={cn(
        "relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 p-5 transition-colors duration-200 motion-reduce:transition-none",
        isHrd
          ? "border-border bg-card text-card-foreground"
          : theme.cardClass,
        storyAspect && "aspect-[9/16] justify-center gap-6 p-6",
        className
      )}
    >
      {/* 상단 사원증 펀칭 홀 디테일 */}
      <div className="mb-4 flex flex-col items-center gap-2">
        <div
          aria-hidden="true"
          className="h-2.5 w-14 rounded-full border border-border/80 bg-background/90 shadow-inner"
        />
        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
          {isHrd ? "HRD STRENGTHS REPORT" : "OFFICE SURVIVAL ID CARD"}
        </span>
      </div>

      {/* 중앙 핵심 타이틀 영역 */}
      <div className="space-y-3 text-center">
        {/* 유형 코드 배지 */}
        <div className="flex items-center justify-center gap-2">
          <span
            className={cn(
              "inline-flex items-center rounded-full px-3.5 py-1 text-xs font-extrabold tracking-wider",
              isHrd
                ? "bg-primary text-primary-foreground"
                : theme.badgeClass
            )}
          >
            TYPE {result.code}
          </span>
        </div>

        {/* 유형명 (24px ExtraBold) */}
        {displayName && (
          <p className="text-xs font-bold text-muted-foreground">
            {displayName}님의 오피스 본캐
          </p>
        )}
        <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-foreground">
          {result.name}
        </h1>

        {/* 닉네임 또는 HRD 핵심 역량 */}
        <p
          className={cn(
            "text-sm font-bold",
            isHrd ? "text-primary" : theme.textClass
          )}
        >
          {isHrd ? result.hrdTranslation.competency : result.nickname}
        </p>
      </div>

      {/* 밈 대사 하이라이트 박스 (B급 모드) / 요약 박스 (HRD 모드) */}
      <div
        className={cn(
          "mt-5 rounded-xl p-4 text-center",
          isHrd
            ? "border border-border bg-secondary/70 text-foreground"
            : "bg-accent text-accent-foreground"
        )}
      >
        <p className="text-[15px] font-bold leading-relaxed">
          {isHrd ? result.oneLiner : result.memeQuote}
        </p>
      </div>

      {/* 하단 한 줄 설명 & 생존 아이템 */}
      <div className="mt-4 space-y-2 border-t border-border/60 pt-4 text-left">
        <p className="text-[14px] leading-relaxed text-foreground/90">
          {result.description}
        </p>
        <div className="flex items-center justify-between pt-1 text-xs text-muted-foreground">
          <span className="font-semibold">
            {isHrd ? "핵심 업무 도구" : "필수 생존 아이템"}
          </span>
          <span className="font-medium text-foreground">
            {result.officeSurvivalItem}
          </span>
        </div>
      </div>
    </article>
  );
}
