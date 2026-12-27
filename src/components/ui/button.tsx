import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * 프로젝트 디자인 가이드(5.1 Button)에 맞춰 커스터마이징한 버튼 변형 스타일
 * - cta: 메인 CTA (56px, 전체 너비, 눌림 인터랙션)
 * - action: 하단 액션 바 버튼 (48px)
 * - nav: 보조 네비게이션 (44px 이상 터치 영역 확보)
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 cursor-pointer",
  {
    variants: {
      variant: {
        // 메인 액션: 오피스 일렉트릭 블루 (HRD 모드에서는 트러스트 네이비)
        default:
          "bg-primary text-primary-foreground shadow-md hover:bg-primary/90",
        // 강조 액션: 도파민 라임 옐로우 (밝은 배경 위 딥 슬레이트 텍스트 고정)
        accent:
          "bg-accent text-accent-foreground shadow-sm hover:bg-accent/90",
        // 보조 액션: 아웃라인
        outline:
          "border border-border bg-card text-foreground hover:bg-secondary",
        // 소프트 배경 보조 액션
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        // 텍스트형 보조 네비게이션
        ghost:
          "text-muted-foreground hover:bg-secondary hover:text-foreground",
      },
      size: {
        // 메인 CTA (테스트 시작, 공유하기) — 높이 56px
        cta: "h-14 w-full px-6 text-base font-bold",
        // 하단 액션 바 버튼 (이미지 저장 등) — 높이 48px
        action: "h-12 px-4 text-sm font-semibold",
        // 보조 네비게이션 (< 이전, 다시 하기) — 최소 터치 영역 44px 준수
        nav: "h-11 min-w-[44px] px-3 text-sm font-medium",
        // 기본 크기
        default: "h-11 px-4 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** true일 경우 자식 요소에 버튼 스타일을 위임합니다 (예: Next.js Link) */
  asChild?: boolean;
}

/**
 * Shadcn/ui 기반 공용 Button 컴포넌트
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
