"use client";

import * as React from "react";
import { Download, RotateCcw, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface ResultActionBarProps {
  /** 사원증 이미지 저장 버튼 클릭 콜백 */
  onSaveImage: () => void;
  /** 팀원에게 공유하기 버튼 클릭 콜백 */
  onShare: () => void;
  /** 다시 하기 버튼 클릭 콜백 (선택) */
  onRetry?: () => void;
  /** 이미지 저장 진행 중 상태 */
  isSaving?: boolean;
  /** 추가 스타일 클래스 */
  className?: string;
}

/**
 * 결과 화면 하단 고정 액션 바 (Sticky Footer)
 * - 스크롤 중에도 언제든 [사원증 저장] + [팀원에게 공유하기] 실행 가능
 * - 모바일 컨테이너 너비(max-w-[480px])에 맞춰 중앙 정렬됩니다.
 */
export function ResultActionBar({
  onSaveImage,
  onShare,
  onRetry,
  isSaving = false,
  className,
}: ResultActionBarProps) {
  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 backdrop-blur-md",
        className
      )}
    >
      <div className="mx-auto flex w-full max-w-[480px] items-center gap-2.5 px-5 py-3">
        {/* 사원증 이미지 저장 (보조 아웃라인 버튼) */}
        <Button
          type="button"
          variant="outline"
          size="action"
          onClick={onSaveImage}
          disabled={isSaving}
          className="flex-1"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>{isSaving ? "저장 중..." : "사원증 저장"}</span>
        </Button>

        {/* 팀원에게 공유하기 (메인 Primary 버튼) */}
        <Button
          type="button"
          variant="default"
          size="action"
          onClick={onShare}
          className="flex-1"
        >
          <Share2 className="h-4 w-4" aria-hidden="true" />
          <span>팀원에게 공유</span>
        </Button>

        {/* 다시 하기 (아이콘형 보조 네비게이션, 최소 44x44px 터치 영역) */}
        {onRetry && (
          <Button
            type="button"
            variant="ghost"
            size="nav"
            onClick={onRetry}
            aria-label="테스트 다시 하기"
            title="다시 하기"
            className="h-12 w-12 shrink-0 px-0"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
          </Button>
        )}
      </div>
    </div>
  );
}
