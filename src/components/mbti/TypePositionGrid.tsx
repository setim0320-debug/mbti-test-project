import * as React from "react";
import { Check, LayoutGrid } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TYPE_THEME_MAP } from "@/lib/theme-tokens";
import { cn } from "@/lib/utils";
import type { DisplayMode, MbtiTypeCode } from "@/types/mbti";

/** 8종 전체 유형 메타 정보 (그리드 시각화용) */
interface GridTypeMeta {
  code: MbtiTypeCode;
  name: string;
  shortTag: string;
  emoji: string;
}

const ALL_TYPES_META: GridTypeMeta[] = [
  { code: "IHF", name: "맑은 눈의 광인형", shortTag: "창의 폭주", emoji: "🤪" },
  { code: "AHP", name: "해탈한 오피스 부처형", shortTag: "강철 평정", emoji: "🧘" },
  { code: "ALP", name: "인간 엑셀 매크로형", shortTag: "갓생 효율", emoji: "📊" },
  { code: "ILF", name: "핵심만 패는 팩트폭격기형", shortTag: "3줄 요약", emoji: "🎯" },
  { code: "ALF", name: "노빠꾸 오피스 불도저형", shortTag: "광속 추진", emoji: "🚜" },
  { code: "ILP", name: "방구석 3년 로드맵 설계자형", shortTag: "큰그림 설계", emoji: "🗺️" },
  { code: "AHF", name: "유관부서 프리패스 인싸소방수형", shortTag: "소통 마당발", emoji: "🚒" },
  { code: "IHP", name: "디테일에 미친 감성 큐레이터형", shortTag: "1px 장인", emoji: "🎨" },
];

/** 3축 DNA 바 메타 정보 */
const AXIS_BARS = [
  {
    id: "IA",
    label: "업무 뇌 구조",
    left: { code: "I", name: "망상·발상형" },
    right: { code: "A", name: "현실·실행형" },
  },
  {
    id: "HL",
    label: "오피스 소통법",
    left: { code: "H", name: "사회생활·공감형" },
    right: { code: "L", name: "노필터·팩트형" },
  },
  {
    id: "PF",
    label: "회사 생존 리듬",
    left: { code: "P", name: "계획·갓생형" },
    right: { code: "F", name: "임기응변·야생형" },
  },
] as const;

export interface TypePositionGridProps {
  /** 현재 사용자의 결과 유형 코드 */
  currentCode: MbtiTypeCode;
  /** 찰떡 궁합 유형 코드 (선택, 그리드 보조 표시용) */
  bestMatchCode?: MbtiTypeCode;
  /** 혐관 궁합 유형 코드 (선택, 그리드 보조 표시용) */
  cautionMatchCode?: MbtiTypeCode;
  /** 현재 표시 모드 (meme | hrd) */
  mode?: DisplayMode;
  /** 추가 스타일 클래스 */
  className?: string;
}

/**
 * 전체 8종 유형 중 내 위치 시각화 컴포넌트 (3축 DNA 바 + 2×4 유형 맵 그리드)
 * - 상단: 3개 축(IA, HL, PF)에서 내가 어느 쪽 성향인지 직관적으로 보여주는 인포그래픽 바
 * - 하단: 전체 8종 유형 2×4 그리드에서 '내 본캐(MY)'를 시그니처 컬러·링·배지로 강조하고,
 *         찰떡/혐관 궁합 위치도 함께 한눈에 파악할 수 있습니다.
 */
export function TypePositionGrid({
  currentCode,
  bestMatchCode,
  cautionMatchCode,
  mode = "meme",
  className,
}: TypePositionGridProps) {
  const isHrd = mode === "hrd";

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2">
            <LayoutGrid className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>
              {isHrd ? "전체 8유형 포지션 맵" : "전체 8종 중 내 오피스 좌표"}
            </span>
          </CardTitle>
          <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-bold text-primary">
            8종 중 1위 매칭
          </span>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        {/* 1. 3축 DNA 포지션 인포그래픽 바 */}
        <div
          aria-label="3축 성향 분석"
          className="space-y-2.5 rounded-xl border border-border bg-secondary/40 p-3.5"
        >
          {AXIS_BARS.map((axis, idx) => {
            const activeChar = currentCode[idx];
            const isLeft = activeChar === axis.left.code;

            return (
              <div key={axis.id} className="space-y-1">
                <div className="flex items-center justify-between text-[11px] font-semibold text-muted-foreground">
                  <span>{axis.label}</span>
                  <span className="font-bold text-primary">
                    {isLeft ? axis.left.name : axis.right.name} ({activeChar})
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <div
                    className={cn(
                      "flex items-center justify-center gap-1 rounded-lg py-1.5 text-xs font-bold transition-colors",
                      isLeft
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "bg-card text-muted-foreground border border-border/70"
                    )}
                  >
                    <span>{axis.left.code}</span>
                    <span className="text-[11px] font-medium opacity-90">
                      {axis.left.name.split("·")[0]}
                    </span>
                  </div>
                  <div
                    className={cn(
                      "flex items-center justify-center gap-1 rounded-lg py-1.5 text-xs font-bold transition-colors",
                      !isLeft
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "bg-card text-muted-foreground border border-border/70"
                    )}
                  >
                    <span>{axis.right.code}</span>
                    <span className="text-[11px] font-medium opacity-90">
                      {axis.right.name.split("·")[0]}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 2. 전체 8종 2×4 포지션 그리드 */}
        <div
          role="list"
          aria-label="전체 8종 오피스 본캐 유형 맵"
          className="grid grid-cols-2 gap-2.5"
        >
          {ALL_TYPES_META.map((item) => {
            const isMine = item.code === currentCode;
            const isBest = item.code === bestMatchCode;
            const isCaution = item.code === cautionMatchCode;
            const theme = TYPE_THEME_MAP[item.code];

            return (
              <div
                key={item.code}
                role="listitem"
                aria-current={isMine ? "true" : undefined}
                className={cn(
                  "relative flex flex-col justify-between rounded-xl border p-3 transition-all",
                  isMine
                    ? cn(
                        "border-2 ring-2 ring-primary/25 shadow-sm",
                        isHrd
                          ? "border-primary bg-primary/5 dark:bg-primary/15"
                          : cn(theme.cardClass, "border-primary")
                      )
                    : "border-border bg-card/60 opacity-75 dark:bg-slate-900/50"
                )}
              >
                {/* 상단: 이모지 + 상태 배지(MY / 찰떡 / 혐관) */}
                <div className="mb-1.5 flex items-center justify-between gap-1">
                  <span aria-hidden="true" className="text-lg leading-none">
                    {item.emoji}
                  </span>

                  {isMine ? (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-primary px-2 py-0.5 text-[10px] font-extrabold text-primary-foreground">
                      <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                      MY
                    </span>
                  ) : isBest ? (
                    <span className="rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-bold text-[#10B981] dark:bg-emerald-950/60 dark:text-emerald-300">
                      찰떡
                    </span>
                  ) : isCaution ? (
                    <span className="rounded-full bg-[#FFF1F2] px-2 py-0.5 text-[10px] font-bold text-[#F43F5E] dark:bg-rose-950/60 dark:text-rose-300">
                      혐관
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-muted-foreground">
                      {item.code}
                    </span>
                  )}
                </div>

                {/* 유형 코드 & 유형명 */}
                <div>
                  <p
                    className={cn(
                      "text-[11px] font-extrabold tracking-wider",
                      isMine
                        ? isHrd
                          ? "text-primary"
                          : theme.textClass
                        : "text-muted-foreground"
                    )}
                  >
                    {item.code} · {item.shortTag}
                  </p>
                  <p
                    className={cn(
                      "mt-0.5 text-xs leading-snug",
                      isMine
                        ? "font-extrabold text-foreground"
                        : "font-semibold text-foreground/80"
                    )}
                  >
                    {item.name}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
