"use client";

import * as React from "react";
import mbtiData from "../../mbti_data.json";
import {
  LandingScreen,
  LoadingScreen,
  MobileShell,
  QuestionScreen,
  ResultScreen,
} from "@/components/mbti";
import { calculateMbtiCode, findMbtiResult } from "@/lib/scoring";
import type {
  MbtiQuestion,
  MbtiResult,
  MbtiTypeCode,
  QuestionOption,
} from "@/types/mbti";

/** 세션 스토리지 키 (user.name 유지용) */
const USER_NAME_STORAGE_KEY = "mbti_user_name";

type FlowStep = "landing" | "question" | "loading" | "result";

/**
 * 서비스 메인 페이지 (/)
 * - 시작 화면(Landing) → 질문 화면(Q1~Q9) → 로딩 화면(2.5초) → 결과 화면(Result) 전체 흐름을 관리합니다.
 * - user.name은 React 상태 및 sessionStorage에 보관해 전 구간에서 유지합니다.
 */
export default function HomePage() {
  const [step, setStep] = React.useState<FlowStep>("landing");
  const [user, setUser] = React.useState<{ name: string }>({ name: "" });
  const [fromTypeCode, setFromTypeCode] = React.useState<string | null>(null);
  const [previewCode, setPreviewCode] = React.useState<MbtiTypeCode | null>(null);
  const [answers, setAnswers] = React.useState<
    Record<number, QuestionOption["value"]>
  >({});

  // 마운트 시 sessionStorage의 user.name 및 딥링크/미리보기 파라미터 복원
  React.useEffect(() => {
    try {
      const savedName = window.sessionStorage.getItem(USER_NAME_STORAGE_KEY);
      if (savedName) {
        setUser({ name: savedName });
      }
      const params = new URLSearchParams(window.location.search);
      const fromParam = params.get(mbtiData.uiFlow.result.shareDeepLinkParam);
      if (fromParam) {
        setFromTypeCode(fromParam.toUpperCase());
      }
      const previewParam = params.get("preview");
      if (previewParam) {
        setPreviewCode(previewParam.toUpperCase() as MbtiTypeCode);
        setStep("result");
      }
    } catch {
      // 브라우저 환경 접근 불가 시 무시
    }
  }, []);

  /** user.name 변경 시 상태와 sessionStorage 동시 동기화 */
  const handleUserNameChange = (name: string) => {
    setUser({ name });
    try {
      window.sessionStorage.setItem(USER_NAME_STORAGE_KEY, name);
    } catch {
      // 스토리지 접근 불가 환경 무시
    }
  };

  /** 시작 버튼 클릭 시 질문 화면으로 전환 */
  const handleStart = () => {
    setAnswers({});
    setStep("question");
  };

  /** 9문항 응답 완료 시 로딩 화면(2.5초)으로 전환 */
  const handleCompleteQuestions = (
    finalAnswers: Record<number, QuestionOption["value"]>
  ) => {
    setAnswers(finalAnswers);
    setStep("loading");
  };

  /** 다시 하기 클릭 시 시작 화면으로 복귀 (user.name은 유지) */
  const handleRetry = () => {
    setAnswers({});
    setStep("landing");
  };

  const questions = mbtiData.questions as MbtiQuestion[];
  const results = mbtiData.results as MbtiResult[];

  if (step === "question") {
    return (
      <QuestionScreen
        user={user}
        questions={questions}
        autoAdvanceMs={mbtiData.uiFlow.question.autoAdvanceMs}
        onComplete={handleCompleteQuestions}
        onBackToLanding={() => setStep("landing")}
      />
    );
  }

  if (step === "loading") {
    return (
      <MobileShell>
        <LoadingScreen
          user={user}
          messages={mbtiData.uiFlow.loading.rollingMessages}
          durationMs={mbtiData.uiFlow.loading.durationMs}
          onComplete={() => setStep("result")}
        />
      </MobileShell>
    );
  }

  if (step === "result") {
    const resultCode = previewCode ?? calculateMbtiCode(answers);
    const resultData = findMbtiResult(resultCode, results);

    return (
      <ResultScreen
        user={user}
        result={resultData}
        fromTypeCode={fromTypeCode}
        onRetry={handleRetry}
      />
    );
  }

  return (
    <LandingScreen
      userName={user.name}
      onUserNameChange={handleUserNameChange}
      fromTypeCode={fromTypeCode}
      onStart={handleStart}
    />
  );
}
