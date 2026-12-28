"use client";

import * as React from "react";
import { MotionConfig, motion } from "framer-motion";
import {
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Sparkles,
  Users,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MobileShell } from "@/components/mbti/MobileShell";
import { ModeToggle } from "@/components/mbti/ModeToggle";
import { ResultIdCard } from "@/components/mbti/ResultIdCard";
import { TypePositionGrid } from "@/components/mbti/TypePositionGrid";
import { HrdTranslatorCard } from "@/components/mbti/HrdTranslatorCard";
import { MatchCard } from "@/components/mbti/MatchCard";
import { ResultActionBar } from "@/components/mbti/ResultActionBar";
import type { DisplayMode, MbtiResult } from "@/types/mbti";

export interface ResultScreenProps {
  /** 기억된 사용자 정보 (user.name) */
  user: { name: string };
  /** 계산된 최종 결과 유형 데이터 */
  result: MbtiResult;
  /** 공유 딥링크(?from=유형코드)로 유입된 동료 유형 코드 (선택) */
  fromTypeCode?: string | null;
  /** 다시 하기 버튼 클릭 시 호출되는 콜백 */
  onRetry: () => void;
}

/**
 * 4. 결과 화면 (Result) 컴포넌트
 * - 상단 B급 밈 모드 ↔ HRD 진지 모드 토글 (ModeToggle)
 * - 딥링크 팀 케미 배너 (?from=유형코드)
 * - 사원증 히어로 카드 (ResultIdCard)
 * - 현실 고증 & 핵심 강점 카드
 * - HRD 전문가의 고급 번역기 카드 (HrdTranslatorCard)
 * - 성장 팁 & HRD 추천 교육 큐레이션 카드
 * - 찰떡 / 혐관 궁합 카드 (MatchCard)
 * - 하단 고정 액션 바 (ResultActionBar: 사원증 저장, 딥링크 공유, 다시 하기)
 */
export function ResultScreen({
  user,
  result,
  fromTypeCode,
  onRetry,
}: ResultScreenProps) {
  const [mode, setMode] = React.useState<DisplayMode>("meme");
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);
  const [isSaving, setIsSaving] = React.useState(false);

  const isHrd = mode === "hrd";
  const displayName = user.name.trim() || "익명의 직장인";

  /** 짧은 피드백 토스트 표시 헬퍼 */
  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2500);
  };

  /** 팀원에게 공유하기 (?from=내유형 딥링크 복사) */
  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/?from=${result.code}`;
    const shareText = `[오피스 생존 본캐 테스트] ${displayName}님은 '${result.name} (${result.code})'! 우리 팀 케미 확인하기 👇 ${shareUrl}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: "오피스 생존 본캐 테스트",
          text: shareText,
          url: shareUrl,
        });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      showToast("공유 링크(?from=" + result.code + ")가 복사되었습니다!");
    } catch {
      showToast("링크 복사에 실패했습니다. 주소창을 공유해 주세요.");
    }
  };

  /** 사원증 이미지 저장 (브라우저 인쇄/저장 또는 안내 피드백) */
  const handleSaveImage = () => {
    setIsSaving(true);
    window.setTimeout(() => {
      setIsSaving(false);
      showToast(`${displayName}님의 사원증 카드가 저장 준비되었습니다!`);
    }, 500);
  };

  // 딥링크 동료와의 궁합 판정
  const teamChemiText = React.useMemo(() => {
    if (!fromTypeCode) return null;
    if (fromTypeCode === result.bestMatch.code) {
      return `동료(${fromTypeCode})와 당신은 [환상의 MVP 콤비]입니다!`;
    }
    if (fromTypeCode === result.cautionMatch.code) {
      return `동료(${fromTypeCode})와 같은 TF 묶이면 [야근 주의보 콤비]!`;
    }
    return `동료(${fromTypeCode})와 당신(${result.code})의 팀 케미를 슬랙에서 비교해 보세요!`;
  }, [fromTypeCode, result.bestMatch.code, result.cautionMatch.code, result.code]);

  return (
    <MotionConfig reducedMotion="user">
      <MobileShell mode={mode} hasStickyFooter className="space-y-6">
        {/* 1. 상단 모드 전환 토글 */}
        <ModeToggle mode={mode} onChange={setMode} />

        {/* 딥링크 팀 케미 배너 */}
        {teamChemiText && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/5 px-4 py-3 text-xs font-bold text-primary dark:bg-primary/15"
          >
            <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{teamChemiText}</span>
          </div>
        )}

        {/* 2. 결과 히어로 카드 (사원증) */}
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
        >
          <ResultIdCard result={result} userName={displayName} mode={mode} />
        </motion.div>

        {/* 2-1. 전체 8종 유형 포지션 그리드 & 3축 DNA 인포그래픽 */}
        <TypePositionGrid
          currentCode={result.code}
          bestMatchCode={result.bestMatch.code}
          cautionMatchCode={result.cautionMatch.code}
          mode={mode}
        />

        {/* 3. 핵심 강점 & 현실 고증 카드 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>{isHrd ? "핵심 업무 강점" : "팀을 먹여 살리는 숨은 강점"}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2.5">
              {result.strengths.map((strength) => (
                <li
                  key={strength}
                  className="flex items-start gap-2.5 text-[15px] leading-relaxed text-foreground"
                >
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{strength}</span>
                </li>
              ))}
            </ul>

            {/* 현실 고증 박스 */}
            <div className="rounded-xl bg-secondary/70 p-4">
              <p className="mb-1 text-xs font-bold text-muted-foreground">
                {isHrd ? "업무 스타일 특징" : "뼈 때리는 현실 고증"}
              </p>
              <p className="text-[14px] leading-relaxed text-foreground">
                {result.workplaceEmpathy}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* 4. HRD 전문가의 고급 번역기 카드 */}
        <HrdTranslatorCard translation={result.hrdTranslation} />

        {/* 5. 성장 팁 & 추천 교육 큐레이션 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>{isHrd ? "역량 개발 가이드" : "레벨업 성장 팁 & 추천 교육"}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-[15px] leading-relaxed text-foreground">
              {result.growthTip}
            </p>

            <div className="space-y-2 border-t border-border pt-3">
              <p className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
                <BookOpen className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>HRD 추천 학습 큐레이션</span>
              </p>
              <ul className="space-y-2">
                {result.recommendedLearning.map((course) => (
                  <li
                    key={course}
                    className="rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-[14px] font-medium text-foreground"
                  >
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* 6. 찰떡 / 혐관 궁합 카드 */}
        <section aria-label="오피스 궁합" className="space-y-3">
          <h2 className="px-1 text-base font-bold text-foreground">
            {isHrd ? "협업 시너지 및 주의 유형" : "오피스 찰떡 & 혐관 궁합"}
          </h2>
          <MatchCard variant="best" match={result.bestMatch} />
          <MatchCard variant="caution" match={result.cautionMatch} />
        </section>

        {/* 토스트 피드백 메시지 */}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-20 left-1/2 z-40 w-[calc(100%-40px)] max-w-[440px] -translate-x-1/2 rounded-xl bg-slate-900 px-4 py-3 text-center text-xs font-semibold text-white shadow-lg dark:bg-slate-100 dark:text-slate-900"
          >
            {toastMessage}
          </div>
        )}

        {/* 7. 하단 고정 액션 바 */}
        <ResultActionBar
          onSaveImage={handleSaveImage}
          onShare={handleShare}
          onRetry={onRetry}
          isSaving={isSaving}
        />
      </MobileShell>
    </MotionConfig>
  );
}
