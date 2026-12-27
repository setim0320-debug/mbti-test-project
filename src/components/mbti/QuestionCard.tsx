"use client";

import * as React from "react";
import { Check, ChevronLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { AXIS_LABEL_MAP } from "@/lib/theme-tokens";
import { cn } from "@/lib/utils";
import type { MbtiQuestion, QuestionOption } from "@/types/mbti";

export interface QuestionCardProps {
  /** 현재 표시할 문항 데이터 */
  question: MbtiQuestion;
  /** 전체 문항 수 */
  totalSteps: number;
  /** 현재 선택된 답변 값 (미선택 시 undefined) */
  selectedValue?: QuestionOption["value"];
  /** 선택지 클릭 시 호출되는 콜백 (300ms 자동 전환은 상위 또는 여기서 제어 가능) */
  onSelect: (value: QuestionOption["value"]) => void;
  /** 이전 문항으로 이동하는 콜백 (첫 문항에서는 비활성/숨김) */
  onPrev?: () => void;
  /** 이전 버튼 표시 여부 */
  canGoPrev?: boolean;
  /** 추가 스타일 클래스 */
  className?: string;
}

/**
 * 질문 카드 + 카드형 A/B RadioGroup 선택지 컴포넌트
 * - 넓은 터치 영역(min-h-[76px]) 및 키보드 내비게이션(Tab, ↑/↓) 지원
 * - 색상 외 비색상 단서(체크 아이콘, border-2 강조, A/B 배지)를 함께 제공해 접근성 준수
 * - 오선택 복구를 위해 하단에 '< 이전' 버튼을 항상 접근 가능하게 배치합니다.
 */
export function QuestionCard({
  question,
  totalSteps,
  selectedValue,
  onSelect,
  onPrev,
  canGoPrev = false,
  className,
}: QuestionCardProps) {
  const axisLabel = AXIS_LABEL_MAP[question.axis];

  return (
    <section
      aria-label={`문항 ${question.id}`}
      className={cn("space-y-6", className)}
    >
      {/* 질문 카드 */}
      <Card>
        <CardHeader className="space-y-3">
          {/* 상단 메타 배지: 문항 번호 + 측정 축 */}
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary">
              Q{question.id} / {totalSteps}
            </span>
            <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
              {axisLabel}
            </span>
          </div>

          {/* 질문 본문 (20px Bold) */}
          <CardTitle className="text-xl font-bold leading-snug text-foreground">
            {question.situation}
          </CardTitle>
        </CardHeader>

        <CardContent>
          {/* 카드형 A/B 라디오 그룹 */}
          <RadioGroup
            value={selectedValue ?? ""}
            onValueChange={(val) => onSelect(val as QuestionOption["value"])}
            aria-label={question.situation}
            className="space-y-3"
          >
            {question.options.map((option) => {
              const optionId = `q-${question.id}-opt-${option.label}`;
              const isSelected = selectedValue === option.value;

              return (
                <div key={option.label} className="relative">
                  {/* 스크린 리더 및 키보드 포커스를 위한 실제 라디오 입력 */}
                  <RadioGroupItem
                    value={option.value}
                    id={optionId}
                    className="peer sr-only"
                  />

                  <Label
                    htmlFor={optionId}
                    className={cn(
                      "flex min-h-[76px] w-full cursor-pointer items-start gap-3.5 rounded-xl border-2 bg-card p-4 text-left transition-all duration-150 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100",
                      "peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background",
                      isSelected
                        ? "border-primary bg-primary/5 ring-2 ring-primary/20 dark:bg-primary/15"
                        : "border-border hover:border-primary/50 hover:bg-secondary/50 dark:bg-slate-900 dark:border-slate-800"
                    )}
                  >
                    {/* 좌측 원형 A/B 배지 (선택 시 체크 아이콘으로 비색상 단서 강화) */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors",
                        isSelected
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-foreground"
                      )}
                    >
                      {isSelected ? (
                        <Check className="h-4 w-4 stroke-[3]" />
                      ) : (
                        option.label
                      )}
                    </span>

                    {/* 우측 선택지 텍스트 */}
                    <span className="flex-1 text-[15px] font-medium leading-relaxed text-foreground">
                      {option.text}
                    </span>
                  </Label>
                </div>
              );
            })}
          </RadioGroup>
        </CardContent>
      </Card>

      {/* 하단 오선택 복구용 '< 이전' 버튼 */}
      <div className="flex items-center justify-start">
        {canGoPrev && onPrev ? (
          <Button
            type="button"
            variant="ghost"
            size="nav"
            onClick={onPrev}
            aria-label="이전 문항으로 돌아가기"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            이전 문항
          </Button>
        ) : (
          <span className="text-[13px] text-muted-foreground">
            직관적으로 더 끌리는 쪽을 골라주세요.
          </span>
        )}
      </div>
    </section>
  );
}
