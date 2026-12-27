/**
 * 오피스 생존 본캐 테스트 도메인 타입 정의
 * mbti_data.json 구조와 1:1로 매칭됩니다.
 */

/** 3자리 오피스 본캐 유형 코드 (8종) */
export type MbtiTypeCode =
  | "IHF"
  | "AHP"
  | "ALP"
  | "ILF"
  | "ALF"
  | "ILP"
  | "AHF"
  | "IHP";

/** 결과 화면 표시 모드: B급 밈 모드 또는 HRD 진지 모드 */
export type DisplayMode = "meme" | "hrd";

/** 질문 축 ID */
export type AxisId = "IA" | "HL" | "PF";

/** 개별 선택지 데이터 */
export interface QuestionOption {
  /** 선택지 라벨 (A 또는 B) */
  label: "A" | "B";
  /** 선택지 본문 텍스트 */
  text: string;
  /** 점수 합산용 알파벳 코드 */
  value: "I" | "A" | "H" | "L" | "P" | "F";
}

/** 개별 질문 문항 데이터 */
export interface MbtiQuestion {
  /** 문항 번호 (1 ~ 9) */
  id: number;
  /** 측정 축 (IA, HL, PF) */
  axis: AxisId;
  /** 상황 설명 질문 텍스트 */
  situation: string;
  /** A/B 선택지 목록 */
  options: [QuestionOption, QuestionOption];
}

/** HRD 전문가의 고급 번역기 데이터 */
export interface HrdTranslation {
  /** 핵심 역량명 */
  competency: string;
  /** 이력서/자기소개서 활용 문구 */
  resumePhrase: string;
}

/** 궁합 유형 정보 (찰떡 / 혐관) */
export interface MatchInfo {
  /** 상대 유형 코드 */
  code: MbtiTypeCode;
  /** 상대 유형명 */
  name: string;
  /** 궁합 설명 문구 */
  reason: string;
}

/** 최종 결과 유형 데이터 */
export interface MbtiResult {
  code: MbtiTypeCode;
  name: string;
  nickname: string;
  memeQuote: string;
  oneLiner: string;
  description: string;
  hrdTranslation: HrdTranslation;
  strengths: string[];
  workplaceEmpathy: string;
  officeSurvivalItem: string;
  growthTip: string;
  recommendedLearning: string[];
  bestMatch: MatchInfo;
  cautionMatch: MatchInfo;
}
