"use client";

import * as React from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { User } from "lucide-react";
import { MobileShell } from "@/components/mbti/MobileShell";
import { TestProgressBar } from "@/components/mbti/TestProgressBar";
import { QuestionCard } from "@/components/mbti/QuestionCard";
import type { MbtiQuestion, QuestionOption } from "@/types/mbti";

export interface QuestionScreenProps {
  /** 사용자 정보 (기억해 둔 user.name 포함) */
  user: { name: string };
  /** 전체 질문 목록 (Q1 ~ Q9) */
  questions: MbtiQuestion[];
  /** 선택 후 다음 문항으로 자동 전환되기까지의 지연 시간 (ms, 기본 300ms) */
  autoAdvanceMs?: number;
  /** 모든 문항 응답 완료 시 호출되는 콜백 */
  onComplete: (answers: Record<number, QuestionOption["value"]>) => void;
  /** 첫 문항에서 이전으로 돌아갈 때 호출되는 콜백 (선택) */
  onBackToLanding?: () => void;
}

/**
 * 2. 질문 화면 (Question: Q1 ~ Q9) 컴포넌트
 * - 상단 고정 진행률 바(TestProgressBar) + 공감 상황 질문 카드(QuestionCard)
 * - 선택지 클릭 시 300ms 후 다음 문항으로 부드럽게 슬라이드 전환(AnimatePresence)
 * - 오선택 복구를 위해 '< 이전 문항' 버튼으로 언제든 이전 문항 수정 가능
 * - user.name을 상단에 유지해 개인화된 진단 경험을 제공합니다.
 */
export function QuestionScreen({
  user,
  questions,
  autoAdvanceMs = 300,
  onComplete,
  onBackToLanding,
}: QuestionScreenProps) {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [direction, setDirection] = React.useState<1 | -1>(1);
  const [answers, setAnswers] = React.useState<
    Record<number, QuestionOption["value"]>
  >({});

  // 자동 전환 타이머 참조 (중복 클릭이나 이전 버튼 클릭 시 안전하게 정리)
  const advanceTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
      }
    };
  }, []);

  const currentQuestion = questions[currentIndex];
  const totalSteps = questions.length;
  const displayName = user.name.trim() || "익명의 직장인";

  /** A/B 선택지 클릭 시 응답 저장 후 autoAdvanceMs(300ms) 뒤 자동 전환 */
  const handleSelectOption = (value: QuestionOption["value"]) => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
    }

    const nextAnswers = {
      ...answers,
      [currentQuestion.id]: value,
    };
    setAnswers(nextAnswers);

    advanceTimerRef.current = window.setTimeout(() => {
      if (currentIndex < totalSteps - 1) {
        setDirection(1);
        setCurrentIndex((prev) => prev + 1);
      } else {
        onComplete(nextAnswers);
      }
    }, autoAdvanceMs);
  };

  /** 이전 문항으로 이동 (첫 문항에서는 시작 화면으로 복귀 가능) */
  const handlePrev = () => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
    }
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((prev) => prev - 1);
    } else if (onBackToLanding) {
      onBackToLanding();
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <MobileShell className="space-y-6">
        {/* 상단 고정 진행률 바 */}
        <TestProgressBar
          currentStep={currentIndex + 1}
          totalSteps={totalSteps}
        />

        {/* 기억된 user.name 표시 배지 */}
        <div className="flex items-center justify-between px-1">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-foreground">
            <User className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <span>{displayName}님의 오피스 본캐 진단 중</span>
          </span>
        </div>

        {/* 문항 슬라이드 전환 영역 */}
        <div className="overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentQuestion.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -36 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              <QuestionCard
                question={currentQuestion}
                totalSteps={totalSteps}
                selectedValue={answers[currentQuestion.id]}
                onSelect={handleSelectOption}
                onPrev={handlePrev}
                canGoPrev={currentIndex > 0 || Boolean(onBackToLanding)}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </MobileShell>
    </MotionConfig>
  );
}
