import type { AxisId, MbtiTypeCode } from "@/types/mbti";

/**
 * 8종 결과 유형별 시그니처 컬러 및 다크 모드 대응 클래스 맵
 * 디자인 가이드 2.3 및 8.3의 토큰을 그대로 반영합니다.
 */
export interface TypeThemeStyle {
  /** 유형 포인트 HEX 컬러 */
  accentHex: string;
  /** 라이트 모드 배경 틴트 HEX */
  tintHex: string;
  /** 사원증 카드 컨테이너 배경·테두리 클래스 (라이트 + 다크) */
  cardClass: string;
  /** 유형 코드 배지 배경·텍스트 클래스 */
  badgeClass: string;
  /** 포인트 텍스트 클래스 */
  textClass: string;
}

export const TYPE_THEME_MAP: Record<MbtiTypeCode, TypeThemeStyle> = {
  IHF: {
    accentHex: "#7C3AED",
    tintHex: "#F5F3FF",
    cardClass:
      "bg-[#F5F3FF] border-violet-200 dark:bg-violet-950/50 dark:border-violet-500/30",
    badgeClass:
      "bg-[#7C3AED] text-white dark:bg-violet-500 dark:text-white",
    textClass: "text-[#7C3AED] dark:text-violet-300",
  },
  AHP: {
    accentHex: "#0D9488",
    tintHex: "#F0FDFA",
    cardClass:
      "bg-[#F0FDFA] border-teal-200 dark:bg-teal-950/50 dark:border-teal-500/30",
    badgeClass: "bg-[#0D9488] text-white dark:bg-teal-500 dark:text-white",
    textClass: "text-[#0D9488] dark:text-teal-300",
  },
  ALP: {
    accentHex: "#16A34A",
    tintHex: "#F0FDF4",
    cardClass:
      "bg-[#F0FDF4] border-green-200 dark:bg-green-950/50 dark:border-green-500/30",
    badgeClass: "bg-[#16A34A] text-white dark:bg-green-500 dark:text-white",
    textClass: "text-[#16A34A] dark:text-green-300",
  },
  ILF: {
    accentHex: "#2563EB",
    tintHex: "#EFF6FF",
    cardClass:
      "bg-[#EFF6FF] border-blue-200 dark:bg-blue-950/50 dark:border-blue-500/30",
    badgeClass: "bg-[#2563EB] text-white dark:bg-blue-500 dark:text-white",
    textClass: "text-[#2563EB] dark:text-blue-300",
  },
  ALF: {
    accentHex: "#EA580C",
    tintHex: "#FFF7ED",
    cardClass:
      "bg-[#FFF7ED] border-orange-200 dark:bg-orange-950/50 dark:border-orange-500/30",
    badgeClass: "bg-[#EA580C] text-white dark:bg-orange-500 dark:text-white",
    textClass: "text-[#EA580C] dark:text-orange-300",
  },
  ILP: {
    accentHex: "#4F46E5",
    tintHex: "#EEF2FF",
    cardClass:
      "bg-[#EEF2FF] border-indigo-200 dark:bg-indigo-950/50 dark:border-indigo-500/30",
    badgeClass: "bg-[#4F46E5] text-white dark:bg-indigo-500 dark:text-white",
    textClass: "text-[#4F46E5] dark:text-indigo-300",
  },
  AHF: {
    accentHex: "#DB2777",
    tintHex: "#FDF2F8",
    cardClass:
      "bg-[#FDF2F8] border-pink-200 dark:bg-pink-950/50 dark:border-pink-500/30",
    badgeClass: "bg-[#DB2777] text-white dark:bg-pink-500 dark:text-white",
    textClass: "text-[#DB2777] dark:text-pink-300",
  },
  IHP: {
    accentHex: "#D97706",
    tintHex: "#FFFBEB",
    cardClass:
      "bg-[#FFFBEB] border-amber-200 dark:bg-amber-950/50 dark:border-amber-500/30",
    badgeClass: "bg-[#D97706] text-white dark:bg-amber-500 dark:text-white",
    textClass: "text-[#D97706] dark:text-amber-300",
  },
};

/** 질문 축 ID에 대응하는 한글 라벨 맵 */
export const AXIS_LABEL_MAP: Record<AxisId, string> = {
  IA: "업무 뇌 구조",
  HL: "오피스 소통법",
  PF: "회사 생존 리듬",
};
