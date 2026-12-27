import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Tailwind CSS 클래스를 안전하게 병합하는 유틸리티 함수입니다.
 * Shadcn/ui 컴포넌트 전반에서 조건부 클래스 및 외부 className 오버라이드에 사용됩니다.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
