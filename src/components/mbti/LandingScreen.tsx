"use client";

import * as React from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, User, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { MobileShell } from "@/components/mbti/MobileShell";
import { TYPE_THEME_MAP } from "@/lib/theme-tokens";
import { cn } from "@/lib/utils";
import type { MbtiTypeCode } from "@/types/mbti";

/** 8종 오피스 본캐 캐릭터 슬라이드 데이터 */
interface CharacterSlideItem {
  code: MbtiTypeCode;
  name: string;
  nickname: string;
  emoji: string;
}

const CHARACTER_SLIDES: CharacterSlideItem[] = [
  {
    code: "IHF",
    name: "맑은 눈의 광인형",
    nickname: "안드로메다 직행 아이디어 폭주기관차",
    emoji: "🤪",
  },
  {
    code: "AHP",
    name: "해탈한 오피스 부처형",
    nickname: "마감 10분 전에도 사리 생성하는 평정심 마스터",
    emoji: "🧘",
  },
  {
    code: "ALP",
    name: "인간 엑셀 매크로형",
    nickname: "'대충 느낌 있게'에 급발진하는 갓생 효율충",
    emoji: "📊",
  },
  {
    code: "ILF",
    name: "핵심만 패는 팩트폭격기형",
    nickname: "1시간 회의를 3줄 요약하는 인간 GPT",
    emoji: "🎯",
  },
  {
    code: "ALF",
    name: "노빠꾸 오피스 불도저형",
    nickname: "고민할 시간에 일단 저지르고 보는 광기의 추진력",
    emoji: "🚜",
  },
  {
    code: "ILP",
    name: "방구석 3년 로드맵 설계자형",
    nickname: "내일 점심보다 3년 뒤 비전이 중요한 아키텍트",
    emoji: "🗺️",
  },
  {
    code: "AHF",
    name: "유관부서 프리패스 인싸소방수형",
    nickname: "탕비실 스몰톡으로 협조 다 따내는 마당발",
    emoji: "🚒",
  },
  {
    code: "IHP",
    name: "디테일에 미친 감성 큐레이터형",
    nickname: "자간 1px에 영혼 갈아 넣는 폰트 집착광공",
    emoji: "🎨",
  },
];

export interface LandingScreenProps {
  /** 사원증 및 진단 과정에서 기억할 사용자 이름 (user.name) */
  userName?: string;
  /** 사용자 이름 입력 변경 콜백 */
  onUserNameChange?: (name: string) => void;
  /** 테스트 시작 CTA 클릭 시 호출되는 콜백 */
  onStart: () => void;
  /** 실시간 참여자 수 (Social Proof 카운터) */
  participantCount?: number;
  /** 공유 딥링크(?from=유형코드)로 유입된 동료의 유형 코드 (선택) */
  fromTypeCode?: string | null;
  /** 추가 스타일 클래스 */
  className?: string;
}

/**
 * 시작 화면 (Landing) 컴포넌트
 * - mbti_content.md 2.2 및 mbti_design_guide.md 기준:
 *   1) 메인 타이틀(28px ExtraBold) & 서브 타이틀
 *   2) 8종 캐릭터 B급 사원증 일러스트 자동/수동 슬라이드 (Framer Motion)
 *   3) 실시간 참여자 카운터 (Social Proof)
 *   4) 하단 고정 CTA 버튼 ([내 오피스 본캐 확인하기 (90초 컷)])
 */
export function LandingScreen({
  userName = "",
  onUserNameChange,
  onStart,
  participantCount = 12847,
  fromTypeCode,
  className,
}: LandingScreenProps) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [direction, setDirection] = React.useState<1 | -1>(1);

  // 3초 간격 자동 슬라이드
  React.useEffect(() => {
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % CHARACTER_SLIDES.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  /** 이전/다음 캐릭터 슬라이드 수동 이동 */
  const handleMove = (dir: 1 | -1) => {
    setDirection(dir);
    setActiveIndex(
      (prev) => (prev + dir + CHARACTER_SLIDES.length) % CHARACTER_SLIDES.length
    );
  };

  const currentChar = CHARACTER_SLIDES[activeIndex];
  const currentTheme = TYPE_THEME_MAP[currentChar.code];

  return (
    <MotionConfig reducedMotion="user">
      <MobileShell hasStickyFooter className={cn("flex flex-col justify-between", className)}>
        <div className="space-y-6">
          {/* 상단 배지 & 딥링크 유입 안내 */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-extrabold text-accent-foreground">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              2030 직장인 × HRD 강점 테스트
            </span>
            <span className="text-xs font-semibold text-muted-foreground">
              9문항 · 90초 컷
            </span>
          </div>

          {fromTypeCode && (
            <div
              role="status"
              className="rounded-xl border border-primary/30 bg-primary/5 px-4 py-2.5 text-center text-xs font-semibold text-primary dark:bg-primary/15"
            >
              동료({fromTypeCode})가 보낸 테스트! 내 본캐 확인하고 팀 케미 비교하기
            </div>
          )}

          {/* 1. 메인 타이틀 영역 (28px ExtraBold) */}
          <header className="space-y-3 text-center">
            <h1 className="text-[28px] font-extrabold leading-tight tracking-tight text-foreground">
              오피스 생존 본캐 테스트
              <br />
              <span className="text-primary">나는 회사에서 어떤 광인일까?</span>
            </h1>
            <p className="text-[15px] leading-relaxed text-muted-foreground">
              월급루팡인 척하지만 사실 팀을 먹여 살리는(?)
              <br />
              당신의 숨겨진 HRD 강점
            </p>
          </header>

          {/* 2. 8종 캐릭터 B급 사원증 슬라이드 */}
          <section aria-label="8종 오피스 본캐 미리보기" className="space-y-3">
            <Card className="overflow-hidden border-2">
              <CardContent className="p-0">
                <div className="relative min-h-[210px] overflow-hidden p-5">
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={currentChar.code}
                      custom={direction}
                      initial={{ opacity: 0, x: direction * 36 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: direction * -36 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className={cn(
                        "flex flex-col items-center rounded-xl border p-5 text-center",
                        currentTheme.cardClass
                      )}
                    >
                      {/* 사원증 펀칭 홀 디테일 */}
                      <div
                        aria-hidden="true"
                        className="mb-3 h-2 w-12 rounded-full border border-border/80 bg-background/90"
                      />

                      {/* 캐릭터 이모지 아바타 */}
                      <div
                        aria-hidden="true"
                        className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-card text-3xl shadow-sm"
                      >
                        {currentChar.emoji}
                      </div>

                      {/* 유형 코드 배지 */}
                      <span
                        className={cn(
                          "mb-1.5 inline-flex items-center rounded-full px-3 py-0.5 text-[11px] font-extrabold tracking-wider",
                          currentTheme.badgeClass
                        )}
                      >
                        TYPE {currentChar.code}
                      </span>

                      {/* 유형명 & 닉네임 */}
                      <h2 className="text-lg font-extrabold tracking-tight text-foreground">
                        {currentChar.name}
                      </h2>
                      <p className="mt-1 text-[13px] font-medium text-muted-foreground">
                        {currentChar.nickname}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* 슬라이드 컨트롤러 (이전/다음 + 인디케이터) */}
                <div className="flex items-center justify-between border-t border-border bg-secondary/40 px-3 py-2">
                  <Button
                    type="button"
                    variant="ghost"
                    size="nav"
                    onClick={() => handleMove(-1)}
                    aria-label="이전 캐릭터 보기"
                    className="h-9 w-9 px-0"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </Button>

                  <div
                    role="tablist"
                    aria-label="캐릭터 슬라이드 목록"
                    className="flex items-center gap-1.5"
                  >
                    {CHARACTER_SLIDES.map((item, idx) => (
                      <button
                        key={item.code}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeIndex}
                        aria-label={`${item.name} 보기`}
                        onClick={() => {
                          setDirection(idx >= activeIndex ? 1 : -1);
                          setActiveIndex(idx);
                        }}
                        className={cn(
                          "h-2 rounded-full transition-all duration-200 cursor-pointer",
                          idx === activeIndex
                            ? "w-5 bg-primary"
                            : "w-2 bg-border hover:bg-muted-foreground/50"
                        )}
                      />
                    ))}
                  </div>

                  <Button
                    type="button"
                    variant="ghost"
                    size="nav"
                    onClick={() => handleMove(1)}
                    aria-label="다음 캐릭터 보기"
                    className="h-9 w-9 px-0"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* 3. 사용자 이름 입력 (사원증 발급 및 진단 중 user.name 유지) */}
          {onUserNameChange && (
            <div className="space-y-2">
              <Label
                htmlFor="user-name-input"
                className="flex items-center gap-1.5 text-sm font-bold text-foreground"
              >
                <User className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>사원증에 들어갈 이름 (닉네임)</span>
              </Label>
              <input
                id="user-name-input"
                type="text"
                value={userName}
                onChange={(e) => onUserNameChange(e.target.value)}
                placeholder="예: 김대리, 민수 (미입력 시 '익명의 직장인')"
                maxLength={16}
                className="h-12 w-full rounded-xl border-2 border-border bg-card px-4 text-[15px] font-medium text-foreground placeholder:text-muted-foreground transition-colors focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              />
            </div>
          )}

          {/* 4. 실시간 참여자 카운터 (Social Proof) */}
          <div className="flex items-center justify-center gap-2 rounded-xl bg-secondary/70 px-4 py-3 text-center">
            <Users className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <p className="text-[13px] font-medium text-muted-foreground">
              현재까지{" "}
              <strong className="font-extrabold text-foreground">
                {participantCount.toLocaleString("ko-KR")}명
              </strong>
              의 직장인이 뼈를 맞았습니다
            </p>
          </div>
        </div>

        {/* 4. 하단 고정 CTA 버튼 */}
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 backdrop-blur-md">
          <div className="mx-auto w-full max-w-[480px] px-5 py-3">
            <Button
              type="button"
              variant="default"
              size="cta"
              onClick={onStart}
            >
              <span>내 오피스 본캐 확인하기 (90초 컷)</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </MobileShell>
    </MotionConfig>
  );
}
