# 강점 테스트 프로젝트를 위한 Shadcn/ui 사용 가이드

본 문서는 **강점 테스트(Strengths Test)** 웹 애플리케이션의 일관된 UI/UX와 빠른 프런트엔드 개발을 위해 [Shadcn/ui](https://ui.shadcn.com/docs/components)의 초기 설정 방법과 필수 컴포넌트 사용법을 정리한 가이드입니다.

---

## 1. 설치 방법 (Next.js 초기 설정)

Next.js 프로젝트 루트 디렉터리에서 아래 CLI 명령어를 실행하여 Shadcn/ui를 초기화합니다.

```bash
# npm
npx shadcn@latest init

# pnpm
pnpm dlx shadcn@latest init

# yarn
yarn shadcn@latest init

# bun
bunx --bun shadcn@latest init
```

> **초기화 시 설정 항목:**
> 명령어 실행 후 스타일(Style), 기본 색상(Base Color), CSS 변수 사용 여부 등을 선택하는 프롬프트가 표시됩니다. 완료되면 루트 경로에 `components.json` 설정 파일과 `lib/utils.ts` 유틸리티 파일이 생성됩니다.

### 필수 컴포넌트 한 번에 설치하기 (권장)
강점 테스트에 필요한 4가지 필수 컴포넌트(및 Radio Group과 함께 쓰이는 `label`)를 한 번에 설치할 수 있습니다.

```bash
npx shadcn@latest add button card progress radio-group label
```

---

## 2. 필수 컴포넌트 사용법

### 2.1 Button (버튼)
테스트 시작, 이전/다음 문항 이동, 결과 확인 및 공유 등 핵심 액션에 사용합니다.

#### 설치 명령어
```bash
npx shadcn@latest add button
```

#### 기본 사용 예제
```tsx
import { Button } from "@/components/ui/button"

export function TestActionButtons() {
  return (
    <div className="flex items-center gap-3">
      {/* 보조 액션: 이전 문항 */}
      <Button variant="outline">이전</Button>

      {/* 주요 액션: 다음 문항 / 결과 보기 */}
      <Button variant="default">다음 문항</Button>

      {/* 텍스트 형태 액션: 처음으로 */}
      <Button variant="ghost">처음으로</Button>
    </div>
  )
}
```

> **UI/UX 팁:** 주요 행동(CTA)에는 `variant="default"`, 보조 행동에는 `variant="outline"` 또는 `variant="secondary"`를 사용하여 시각적 위계를 명확히 구분하세요.

---

### 2.2 Card (카드)
각 테스트 질문 영역이나 최종 강점 분석 결과 리포트를 깔끔하게 구조화하여 보여줄 때 사용합니다.

#### 설치 명령어
```bash
npx shadcn@latest add card
```

#### 기본 사용 예제
```tsx
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function QuestionCard() {
  return (
    <Card className="w-full max-w-lg mx-auto">
      <CardHeader>
        <CardDescription>문항 01 / 20</CardDescription>
        <CardTitle className="text-xl leading-relaxed">
          새로운 문제를 마주했을 때, 나는 여러 가지 해결책을 떠올리는 편이다.
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* 답변 선택지(RadioGroup 등)가 들어갈 영역 */}
        <p className="text-sm text-muted-foreground">
          가장 자신과 가까운 항목을 선택해 주세요.
        </p>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline">이전</Button>
        <Button>다음</Button>
      </CardFooter>
    </Card>
  )
}
```

> **UI/UX 팁:** 모바일 환경에서도 가독성이 유지되도록 `w-full max-w-lg mx-auto`와 같은 반응형 너비 클래스를 함께 지정하는 것이 좋습니다.

---

### 2.3 Progress (진행률 표시 바)
사용자가 현재 테스트의 어느 지점에 있는지 직관적으로 알려주어 중도 이탈을 줄이는 데 도움을 줍니다.

#### 설치 명령어
```bash
npx shadcn@latest add progress
```

#### 기본 사용 예제
```tsx
"use client"

import { Progress } from "@/components/ui/progress"

interface TestProgressProps {
  currentStep: number
  totalSteps: number
}

export function TestProgress({ currentStep, totalSteps }: TestProgressProps) {
  const progressValue = Math.round((currentStep / totalSteps) * 100)

  return (
    <div className="w-full max-w-lg mx-auto space-y-2">
      <div className="flex justify-between text-sm text-muted-foreground">
        <span>진행률</span>
        <span>
          {currentStep} / {totalSteps} ({progressValue}%)
        </span>
      </div>
      <Progress value={progressValue} className="h-2" />
    </div>
  )
}
```

> **UI/UX 팁:** 상태 변화에 따라 값이 동적으로 바뀌므로 클라이언트 컴포넌트(`"use client"`)에서 사용하며, 수치 텍스트(`currentStep / totalSteps`)를 함께 표기하면 접근성과 명확성이 높아집니다.

---

### 2.4 Radio Group (답변 선택지)
강점 테스트의 단일 선택 문항(예: 5점 척도 또는 A/B 선택지)을 구현할 때 사용합니다. 접근성을 위해 `Label` 컴포넌트와 함께 사용하는 것을 권장합니다.

#### 설치 명령어
```bash
npx shadcn@latest add radio-group label
```

#### 기본 사용 예제
```tsx
"use client"

import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const OPTIONS = [
  { value: "5", label: "매우 그렇다" },
  { value: "4", label: "그렇다" },
  { value: "3", label: "보통이다" },
  { value: "2", label: "그렇지 않다" },
  { value: "1", label: "전혀 그렇지 않다" },
]

export function AnswerRadioGroup({
  value,
  onValueChange,
}: {
  value: string
  onValueChange: (val: string) => void
}) {
  return (
    <RadioGroup
      value={value}
      onValueChange={onValueChange}
      className="space-y-3"
    >
      {OPTIONS.map((option) => (
        <div
          key={option.value}
          className="flex items-center space-x-3 rounded-lg border p-3 hover:bg-accent cursor-pointer"
        >
          <RadioGroupItem value={option.value} id={`option-${option.value}`} />
          <Label
            htmlFor={`option-${option.value}`}
            className="flex-1 cursor-pointer font-normal"
          >
            {option.label}
          </Label>
        </div>
      ))}
    </RadioGroup>
  )
}
```

> **UI/UX 팁:** 라디오 버튼 자체만 누르기보다 행 전체(`Label` 포함)를 클릭 영역으로 넓히고 `hover:bg-accent`를 추가하면 모바일과 데스크톱 모두에서 훨씬 쾌적한 선택 경험을 제공할 수 있습니다.

---

## 3. 참고 링크
- 공식 컴포넌트 문서: [https://ui.shadcn.com/docs/components](https://ui.shadcn.com/docs/components)
- Next.js 설치 공식 가이드: [https://ui.shadcn.com/docs/installation/next](https://ui.shadcn.com/docs/installation/next)
