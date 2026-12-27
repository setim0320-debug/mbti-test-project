import type { MbtiResult, MbtiTypeCode, QuestionOption } from "@/types/mbti";

/**
 * 9문항 응답 결과를 바탕으로 3자리 오피스 본캐 유형 코드(예: IHF, AHP)를 계산합니다.
 * - IA 축(3문항): I vs A 중 다수 선택
 * - HL 축(3문항): H vs L 중 다수 선택
 * - PF 축(3문항): P vs F 중 다수 선택
 */
export function calculateMbtiCode(
  answers: Record<number, QuestionOption["value"]>
): MbtiTypeCode {
  const counts: Record<QuestionOption["value"], number> = {
    I: 0,
    A: 0,
    H: 0,
    L: 0,
    P: 0,
    F: 0,
  };

  Object.values(answers).forEach((val) => {
    if (val in counts) {
      counts[val] += 1;
    }
  });

  const ia = counts.I >= counts.A ? "I" : "A";
  const hl = counts.H >= counts.L ? "H" : "L";
  const pf = counts.P >= counts.F ? "P" : "F";

  return `${ia}${hl}${pf}` as MbtiTypeCode;
}

/**
 * 유형 코드에 해당하는 결과 객체를 mbti_data.json 목록에서 찾아 반환합니다.
 */
export function findMbtiResult(
  code: MbtiTypeCode,
  results: MbtiResult[]
): MbtiResult {
  return results.find((item) => item.code === code) ?? results[0];
}
