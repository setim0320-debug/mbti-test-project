"use client";

import * as React from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { FileSearch } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

/** 기본 롤링 분석 메시지 (mbti_data.json 기준) */
const DEFAULT_MESSAGES = [
  "당신의 사내 메신저 말투 분석 중...",
  "숨겨진 야근 내성과 멘탈 강도 측정 중...",
  "HRD 전문가가 고급 언어로 포장하는 중...",
];

export interface LoadingScreenProps {
  /** 기억된 사용자 정보 (user.name 표시용, 선택) */
  user?: { name: string };
  /** 0.8초 간격으로 순환 노출할 분석 메시지 목록 */
  messages?: string[];
  /** 메시지 전환 간격 (ms, 기본 800ms) */
  intervalMs?: number;
  /** 전체 로딩 지속 시간 (ms, 기본 2500ms) */
  durationMs?: number;
  /** 로딩 완료 시 호출되는 콜백 (선택) */
  onComplete?: () => void;
  /** 추가 스타일 클래스 */
  className?: string;
}

/**
 * 3. 로딩 화면 (Analyzing: 약 2.5초) 컴포넌트
 * - 중앙 회전 서류/게이지 모션 + 0.8초 간격 B급 카피 페이드 인/아웃 롤링
 * - 2.5초 동안 0% → 100%로 차오르는 분석 게이지 바(Progress) 제공
 * - 스크린 리더 안내(aria-live="polite") 및 OS 동작 줄이기(reducedMotion) 대응
 */
export function LoadingScreen({
  user,
  messages = DEFAULT_MESSAGES,
  intervalMs = 800,
  durationMs = 2500,
  onComplete,
  className,
}: LoadingScreenProps) {
  const [messageIndex, setMessageIndex] = React.useState(0);
  const [progress, setProgress] = React.useState(8);

  const displayName = user?.name?.trim() || "익명의 직장인";

  // 0.8초 간격 롤링 카피 전환
  React.useEffect(() => {
    if (messages.length <= 1) return;
    const timer = window.setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [messages.length, intervalMs]);

  // 2.5초 동안 게이지 진행률 업데이트 및 완료 콜백 호출
  React.useEffect(() => {
    const startTime = Date.now();
    const tickTimer = window.setInterval(() => {
      const elapsed = Date.now() - startTime;
      const nextValue = Math.min(
        Math.round((elapsed / durationMs) * 100),
        100
      );
      setProgress(nextValue);
    }, 50);

    const completeTimer = window.setTimeout(() => {
      setProgress(100);
      onComplete?.();
    }, durationMs);

    return () => {
      window.clearInterval(tickTimer);
      window.clearTimeout(completeTimer);
    };
  }, [durationMs, onComplete]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-label="오피스 본캐 분석 중"
        className={cn(
          "flex min-h-[75dvh] flex-col items-center justify-center space-y-7 text-center",
          className
        )}
      >
        {/* 중앙 회전 서류/게이지 아이콘 */}
        <div className="relative flex h-24 w-24 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-4 border-secondary border-t-primary animate-spin motion-reduce:animate-none"
          />
          <motion.div
            animate={{ rotate: [0, -8, 8, 0] }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-accent-foreground shadow-sm"
          >
            <FileSearch className="h-8 w-8" aria-hidden="true" />
          </motion.div>
        </div>

        {/* 롤링 카피 페이드 인/아웃 영역 */}
        <div className="space-y-2.5">
          <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-primary">
            Analyzing Office DNA
          </span>

          <div
            aria-live="polite"
            className="flex min-h-[32px] items-center justify-center"
          >
            <AnimatePresence mode="wait">
              <motion.p
                key={messageIndex}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="text-lg font-bold text-foreground"
              >
                {messages[messageIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="text-[13px] text-muted-foreground">
            <strong className="font-semibold text-foreground">
              {displayName}
            </strong>
            님의 사원증을 발급하고 있습니다...
          </p>
        </div>

        {/* 2.5초 분석 게이지 바 */}
        <div className="w-full max-w-[280px] space-y-1.5">
          <Progress
            value={progress}
            aria-label={`오피스 본캐 분석 진행률 ${progress}%`}
          />
          <div className="flex justify-between text-xs font-medium text-muted-foreground">
            <span>데이터 분석 중</span>
            <span className="font-bold text-primary">{progress}%</span>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
