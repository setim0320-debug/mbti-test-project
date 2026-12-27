"use client";

import * as React from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Moon, Sun, Sparkles, Briefcase, Check, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { DisplayMode } from "@/types/mbti";

/**
 * src/components/ui/ 컴포넌트 미리보기 데모 페이지
 * - Button, Card, Progress, RadioGroup, Label의 모든 변형과 인터랙션을 한 화면에서 확인할 수 있습니다.
 * - 상단 컨트롤러로 라이트/다크 모드 및 B급 밈 모드/HRD 진지 모드를 즉시 전환해 테스트할 수 있습니다.
 */
export default function UiComponentsDemoPage() {
  // 테마 상태: 다크 모드 여부 및 표시 모드 (meme | hrd)
  const [isDark, setIsDark] = React.useState(false);
  const [mode, setMode] = React.useState<DisplayMode>("meme");

  // Progress 인터랙션 테스트용 상태 (1 ~ 9문항)
  const [currentStep, setCurrentStep] = React.useState(3);
  const totalSteps = 9;
  const progressPercent = Math.round((currentStep / totalSteps) * 100);

  // RadioGroup 인터랙션 테스트용 상태
  const [selectedRadio, setSelectedRadio] = React.useState("option-a");
  const [selectedCardRadio, setSelectedCardRadio] = React.useState("card-a");

  // Framer Motion 예제용 상태: 슬라이드 문항 인덱스, 이동 방향, 사원증 재생 키
  const [slideIndex, setSlideIndex] = React.useState(0);
  const [slideDirection, setSlideDirection] = React.useState<1 | -1>(1);
  const [idCardReplayKey, setIdCardReplayKey] = React.useState(0);

  const demoSlides = [
    {
      q: "Q1 / 9",
      axis: "업무 뇌 구조",
      title: "금요일 오후 4시, 갑작스러운 아이디어 요청에 내 반응은?",
    },
    {
      q: "Q2 / 9",
      axis: "오피스 소통법",
      title: "동료의 기획안에 치명적인 구멍을 발견했을 때 나는?",
    },
    {
      q: "Q3 / 9",
      axis: "회사 생존 리듬",
      title: "월요일 아침 9시, 출근해서 가장 먼저 켜는 화면은?",
    },
  ];

  /** 질문 슬라이드 이동 핸들러 */
  const handleSlide = (dir: 1 | -1) => {
    setSlideDirection(dir);
    setSlideIndex(
      (prev) => (prev + dir + demoSlides.length) % demoSlides.length
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className={cn(isDark && "dark")}>
      <div
        data-mode={mode}
        className="min-h-dvh w-full bg-slate-100 py-8 px-4 transition-colors duration-200 dark:bg-slate-950"
      >
        <main className="mx-auto w-full max-w-[480px] space-y-6 rounded-2xl bg-background p-5 text-foreground shadow-sm dark:shadow-none">
          {/* 상단 데모 헤더 & 테마 전환 컨트롤러 */}
          <header className="space-y-4 border-b border-border pb-5">
            <div className="space-y-1">
              <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
                UI Component Showcase
              </span>
              <h1 className="text-2xl font-extrabold tracking-tight text-foreground">
                Shadcn/ui 컴포넌트 데모
              </h1>
              <p className="text-[13px] text-muted-foreground">
                <code className="rounded bg-secondary px-1.5 py-0.5 text-xs">
                  src/components/ui/
                </code>{" "}
                내 5종 컴포넌트의 스타일과 테마 반응을 확인합니다.
              </p>
            </div>

            {/* 모드 & 다크모드 전환 버튼 */}
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant={mode === "meme" ? "default" : "outline"}
                size="nav"
                onClick={() => setMode("meme")}
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                B급 밈 모드
              </Button>
              <Button
                type="button"
                variant={mode === "hrd" ? "default" : "outline"}
                size="nav"
                onClick={() => setMode("hrd")}
              >
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                HRD 진지 모드
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="nav"
                onClick={() => setIsDark((prev) => !prev)}
                aria-label="다크 모드 전환"
                className="ml-auto"
              >
                {isDark ? (
                  <>
                    <Sun className="h-4 w-4" aria-hidden="true" />
                    라이트
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4" aria-hidden="true" />
                    다크
                  </>
                )}
              </Button>
            </div>
          </header>

          {/* 1. Button 컴포넌트 데모 */}
          <section aria-labelledby="demo-button" className="space-y-3">
            <h2 id="demo-button" className="text-base font-bold">
              1. Button (버튼)
            </h2>
            <Card>
              <CardHeader>
                <CardTitle>Variant & Size 체계</CardTitle>
                <CardDescription>
                  메인 CTA(56px), 하단 액션(48px), 보조 네비게이션(44px)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* 메인 CTA 버튼 */}
                <Button size="cta" variant="default">
                  내 오피스 본캐 확인하기 (CTA · 56px)
                </Button>

                {/* 하단 액션 바 버튼 2열 */}
                <div className="flex gap-2.5">
                  <Button size="action" variant="outline" className="flex-1">
                    사원증 저장 (Outline)
                  </Button>
                  <Button size="action" variant="accent" className="flex-1">
                    강조 버튼 (Accent)
                  </Button>
                </div>

                {/* 보조 네비게이션 & 비활성 상태 */}
                <div className="flex flex-wrap items-center gap-2">
                  <Button size="nav" variant="secondary">
                    Secondary
                  </Button>
                  <Button size="nav" variant="ghost">
                    &lt; 이전 문항 (Ghost)
                  </Button>
                  <Button size="nav" variant="default" disabled>
                    비활성 (Disabled)
                  </Button>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* 2. Card 컴포넌트 데모 */}
          <section aria-labelledby="demo-card" className="space-y-3">
            <h2 id="demo-card" className="text-base font-bold">
              2. Card (카드)
            </h2>
            <Card>
              <CardHeader>
                <CardDescription>문항 01 / 09 · 업무 뇌 구조</CardDescription>
                <CardTitle className="text-xl leading-snug">
                  금요일 오후 4시, 팀장님이 갑자기 신규 아이디어를 요청했다면?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  CardHeader, CardTitle, CardDescription, CardContent, CardFooter
                  조합으로 질문 및 결과 리포트 영역을 구성합니다.
                </p>
              </CardContent>
              <CardFooter className="justify-between border-t border-border pt-4">
                <Button variant="ghost" size="nav">
                  이전
                </Button>
                <Button variant="default" size="nav">
                  다음 문항
                </Button>
              </CardFooter>
            </Card>
          </section>

          {/* 3. Progress 컴포넌트 데모 */}
          <section aria-labelledby="demo-progress" className="space-y-3">
            <h2 id="demo-progress" className="text-base font-bold">
              3. Progress (진행률 표시 바)
            </h2>
            <Card>
              <CardContent className="space-y-4 pt-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold">
                    Q{currentStep} / {totalSteps}
                  </span>
                  <span className="text-[13px] text-muted-foreground">
                    퇴근까지 {totalSteps - currentStep}문항 남음... (
                    {progressPercent}%)
                  </span>
                </div>

                <Progress
                  value={progressPercent}
                  aria-label="데모 테스트 진행률"
                />

                {/* 진행률 증감 테스트 컨트롤 */}
                <div className="flex items-center justify-end gap-2 pt-1">
                  <Button
                    type="button"
                    variant="outline"
                    size="nav"
                    onClick={() =>
                      setCurrentStep((prev) => Math.max(1, prev - 1))
                    }
                    disabled={currentStep <= 1}
                  >
                    -1 문항
                  </Button>
                  <Button
                    type="button"
                    variant="default"
                    size="nav"
                    onClick={() =>
                      setCurrentStep((prev) => Math.min(totalSteps, prev + 1))
                    }
                    disabled={currentStep >= totalSteps}
                  >
                    +1 문항
                  </Button>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* 4. RadioGroup & Label 컴포넌트 데모 */}
          <section aria-labelledby="demo-radio" className="space-y-3">
            <h2 id="demo-radio" className="text-base font-bold">
              4. RadioGroup &amp; Label (선택지)
            </h2>

            {/* 기본 라디오 그룹 */}
            <Card>
              <CardHeader>
                <CardTitle>기본 RadioGroup + Label</CardTitle>
                <CardDescription>
                  키보드 방향키(↑ / ↓)로 포커스 및 선택 이동 가능
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={selectedRadio}
                  onValueChange={setSelectedRadio}
                  aria-label="기본 라디오 선택지 예시"
                >
                  <div className="flex items-center space-x-3">
                    <RadioGroupItem value="option-a" id="demo-r1" />
                    <Label htmlFor="demo-r1" className="cursor-pointer">
                      A. 망상·발상형 (Idea) — 판을 뒤집는 아이디어 우선
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <RadioGroupItem value="option-b" id="demo-r2" />
                    <Label htmlFor="demo-r2" className="cursor-pointer">
                      B. 현실·실행형 (Action) — 예산과 일정 견적 우선
                    </Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            {/* 카드형 A/B 라디오 그룹 (실제 테스트 스타일) */}
            <Card>
              <CardHeader>
                <CardTitle>카드형 A/B RadioGroup (테스트 적용 스타일)</CardTitle>
                <CardDescription>
                  최소 높이 76px, 비색상 단서(체크 아이콘 + 테두리 강조) 적용
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={selectedCardRadio}
                  onValueChange={setSelectedCardRadio}
                  aria-label="카드형 A/B 선택지 예시"
                >
                  {[
                    {
                      value: "card-a",
                      badge: "A",
                      text: "'오히려 좋아. B급 감성으로 판을 뒤집어볼까?' 4차원 아이디어가 샘솟는다.",
                    },
                    {
                      value: "card-b",
                      badge: "B",
                      text: "'그래서 예산은요? 인력은요? 퇴근 전에 끝날까요?' 현실 견적부터 뽑는다.",
                    },
                  ].map((item) => {
                    const isSelected = selectedCardRadio === item.value;
                    return (
                      <div key={item.value} className="relative">
                        <RadioGroupItem
                          value={item.value}
                          id={item.value}
                          className="peer sr-only"
                        />
                        <Label
                          htmlFor={item.value}
                          className={cn(
                            "flex min-h-[76px] w-full cursor-pointer items-start gap-3 rounded-xl border-2 bg-card p-4 transition-all active:scale-[0.98] peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2",
                            isSelected
                              ? "border-primary bg-primary/5 ring-2 ring-primary/20 dark:bg-primary/15"
                              : "border-border hover:border-primary/50"
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                              isSelected
                                ? "bg-primary text-primary-foreground"
                                : "bg-secondary text-foreground"
                            )}
                          >
                            {isSelected ? (
                              <Check className="h-4 w-4 stroke-[3]" />
                            ) : (
                              item.badge
                            )}
                          </span>
                          <span className="flex-1 text-[15px] font-medium leading-relaxed">
                            {item.text}
                          </span>
                        </Label>
                      </div>
                    );
                  })}
                </RadioGroup>
              </CardContent>
            </Card>
          </section>

          {/* 5. Framer Motion 애니메이션 예제 */}
          <section aria-labelledby="demo-motion" className="space-y-3">
            <h2 id="demo-motion" className="text-base font-bold">
              5. Framer Motion (애니메이션 예제)
            </h2>

            {/* 5-1. 질문 카드 슬라이드 전환 (AnimatePresence) */}
            <Card>
              <CardHeader>
                <CardTitle>질문 카드 슬라이드 전환</CardTitle>
                <CardDescription>
                  AnimatePresence로 문항 이동 시 좌우 슬라이드 전환을 구현합니다.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative min-h-[120px] overflow-hidden rounded-xl border border-border bg-secondary/40 p-4">
                  <AnimatePresence mode="wait" custom={slideDirection}>
                    <motion.div
                      key={slideIndex}
                      custom={slideDirection}
                      initial={{ opacity: 0, x: slideDirection * 32 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: slideDirection * -32 }}
                      transition={{ duration: 0.24, ease: "easeOut" }}
                      className="space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-primary">
                          {demoSlides[slideIndex].q}
                        </span>
                        <span className="rounded-full bg-accent px-2.5 py-0.5 font-semibold text-accent-foreground">
                          {demoSlides[slideIndex].axis}
                        </span>
                      </div>
                      <p className="text-base font-bold leading-snug text-foreground">
                        {demoSlides[slideIndex].title}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="nav"
                    onClick={() => handleSlide(-1)}
                  >
                    &lt; 이전 슬라이드
                  </Button>
                  <Button
                    type="button"
                    variant="default"
                    size="nav"
                    onClick={() => handleSlide(1)}
                  >
                    다음 슬라이드 &gt;
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* 5-2. 탭 스프링 마이크로 인터랙션 & 사원증 등장 효과 */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <div className="space-y-1">
                  <CardTitle>스프링 탭 &amp; 사원증 등장</CardTitle>
                  <CardDescription>
                    눌림 탄성(whileTap)과 결과 카드 팝업 등장 애니메이션
                  </CardDescription>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="nav"
                  onClick={() => setIdCardReplayKey((k) => k + 1)}
                  aria-label="등장 애니메이션 다시 재생"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  재생
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* 사원증 결과 카드 등장 애니메이션 */}
                <motion.div
                  key={idCardReplayKey}
                  initial={{ opacity: 0, y: 20, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 320,
                    damping: 22,
                  }}
                  className="rounded-xl border-2 border-violet-200 bg-[#F5F3FF] p-4 text-center dark:border-violet-500/30 dark:bg-violet-950/50"
                >
                  <span className="inline-block rounded-full bg-[#7C3AED] px-3 py-0.5 text-[11px] font-extrabold text-white">
                    TYPE IHF
                  </span>
                  <p className="mt-2 text-lg font-extrabold text-foreground">
                    맑은 눈의 광인형
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    안드로메다 직행 아이디어 폭주기관차
                  </p>
                </motion.div>

                {/* 스프링 눌림 효과 버튼 */}
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 450, damping: 20 }}
                  className="flex h-12 w-full cursor-pointer items-center justify-center rounded-xl bg-accent text-sm font-bold text-accent-foreground shadow-sm"
                >
                  꾹 눌러보세요! (Spring Tap 인터랙션)
                </motion.button>
              </CardContent>
            </Card>
          </section>
        </main>
      </div>
    </div>
    </MotionConfig>
  );
}
