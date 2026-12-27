"use client";

import * as React from "react";
import { Briefcase, Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { HrdTranslation } from "@/types/mbti";

export interface HrdTranslatorCardProps {
  /** HRD 역량 및 이력서 문구 데이터 */
  translation: HrdTranslation;
  /** 추가 스타일 클래스 */
  className?: string;
}

/**
 * HRD 전문가의 고급 번역기 카드
 * - 라이트 모드: 딥 슬레이트 다크 카드(bg-slate-900 text-white)로 B급 영역과 명확히 차별화
 * - 다크 모드: 배경에 묻히지 않도록 dark:bg-slate-800/80 + 프라이머리 테두리로 강조
 * - 이력서/자소서 문구 원클릭 복사 기능 포함
 */
export function HrdTranslatorCard({
  translation,
  className,
}: HrdTranslatorCardProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(translation.resumePhrase);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // 클립보드 접근 불가 환경에서는 조용히 무시
    }
  };

  return (
    <section
      aria-label="HRD 전문가의 고급 번역기"
      className={cn(
        "rounded-2xl border border-slate-800 bg-slate-900 p-5 text-white shadow-sm dark:border-[#5B7BFF]/40 dark:bg-slate-800/80",
        className
      )}
    >
      {/* 상단 헤더 */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#C6F63D] text-[#0F172A]"
          >
            <Briefcase className="h-4 w-4" />
          </span>
          <h2 className="text-base font-bold tracking-tight text-white">
            HRD 전문가의 고급 번역기
          </h2>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="nav"
          onClick={handleCopy}
          aria-label="이력서 활용 문구 복사하기"
          className="h-9 px-2.5 text-xs text-slate-300 hover:bg-slate-800 hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#C6F63D]" aria-hidden="true" />
              <span>복사됨</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>문구 복사</span>
            </>
          )}
        </Button>
      </div>

      {/* 핵심 역량 배지 */}
      <div className="mb-3">
        <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#D9F99D]">
          핵심 역량 · {translation.competency}
        </span>
      </div>

      {/* 이력서/자기소개서 활용 문구 */}
      <blockquote className="rounded-xl border-l-4 border-[#C6F63D] bg-white/5 p-3.5 text-[15px] leading-relaxed text-slate-100">
        “{translation.resumePhrase}”
      </blockquote>
    </section>
  );
}
