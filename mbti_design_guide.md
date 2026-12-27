# 🎨 오피스 생존 본캐 테스트 — UI/UX 디자인 가이드

본 문서는 [mbti_content.md](file:///c:/Users/setim/Documents/AI/Antigravity/mbti_test_project/mbti_content.md)의 **「2030 직장인 B급 감성 × HRD 강점 테스트」** 기획안과 [shadcn_guide.md](file:///c:/Users/setim/Documents/AI/Antigravity/mbti_test_project/shadcn_guide.md)의 Shadcn/ui 컴포넌트 시스템을 기반으로 작성된 디자인 가이드입니다.

---

## 1. 디자인 콘셉트 & 톤앤매너

- **핵심 키워드:** `오피스 밈(Meme)`, `도파민 팝(Pop)`, `HRD 신뢰감`, `90초 컷 모바일 퍼스트`
- **비주얼 전략 (B급 70% + HRD 30%):**
  - **기본(B급 밈 모드):** 2030 직장인이 출근길에 밈처럼 즐길 수 있도록 **선명한 포인트 컬러 + 굵은 타이포그래피 + 사원증(ID Card) 모티프**를 활용합니다.
  - **전환(HRD 진지 모드):** 결과 화면의 모드 토글(`🤪 B급 밈 모드 ↔ 💼 HRD 진지 모드`) 전환 시, 팀장/임원에게 공유해도 손색없는 **차분한 네이비/슬레이트 기반의 리포트 톤**으로 스타일을 전환합니다.

---

## 2. 컬러 시스템 (Color Palette)

Shadcn/ui의 CSS 변수(`globals.css`) 체계를 그대로 활용하여 테마 전환과 다크/진지 모드 확장이 쉽도록 설계합니다.

### 2.1 메인 & 서브 컬러 (B급 밈 모드 — 기본)
| 역할 | 컬러명 | HEX | Tailwind / Shadcn 토큰 | 주요 사용처 |
| :--- | :--- | :---: | :--- | :--- |
| **Main (Primary)** | **오피스 일렉트릭 블루** | `#3B5BFF` | `--primary` (`bg-primary`) | 메인 CTA 버튼, 진행률 바, 선택된 답변 강조 |
| **Sub (Accent)** | **도파민 라임 옐로우** | `#D9F99D` / `#C6F63D` | `--accent` / 커스텀 | 밈 대사 하이라이트, 배지, 사원증 포인트 |
| **Secondary** | **소프트 라벤더 그레이** | `#F1F5F9` | `--secondary` | 보조 버튼, HRD 번역기 카드 배경 |
| **Background** | **클린 오피스 화이트** | `#F8FAFC` | `--background` | 전체 페이지 배경 (눈 피로도 최소화) |
| **Surface (Card)** | **퓨어 화이트** | `#FFFFFF` | `--card` | 질문 카드, 결과 리포트 카드 |
| **Text Primary** | **딥 슬레이트** | `#0F172A` | `--foreground` | 본문, 질문 텍스트, 타이틀 |
| **Text Muted** | **쿨 그레이** | `#64748B` | `--muted-foreground` | 진행률 힌트(*"퇴근까지 6문항 남음..."*), 부가 설명 |
| **Border** | **라이트 슬레이트** | `#E2E8F0` | `--border` | 카드 외곽선, 선택지 기본 테두리 |

### 2.2 시맨틱 컬러 (궁합 & 피드백)
| 역할 | 컬러명 | HEX | 주요 사용처 |
| :--- | :--- | :---: | :--- |
| **Best Match (찰떡 궁합)** | **에메랄드 그린** | `#10B981` (배경 `#ECFDF5`) | 찰떡 궁합 카드 배지 및 강조선 |
| **Caution Match (혐관 궁합)** | **코랄 레드** | `#F43F5E` (배경 `#FFF1F2`) | 혐관 궁합 카드 배지 및 주의 표시 |
| **HRD 진지 모드 Primary** | **트러스트 네이비** | `#1E293B` | `💼 HRD 진지 모드` 토글 시 메인 컬러 대체 |

### 2.3 8종 결과 유형별 시그니처 컬러 (사원증 & 스토리 카드용)
| 유형 코드 | 유형명 | 포인트 컬러 (HEX) | 배경 틴트 (HEX) |
| :---: | :--- | :---: | :---: |
| `IHF` | 맑은 눈의 광인형 | `#7C3AED` (바이올렛) | `#F5F3FF` |
| `AHP` | 해탈한 오피스 부처형 | `#0D9488` (틸 그린) | `#F0FDFA` |
| `ALP` | 인간 엑셀 매크로형 | `#16A34A` (엑셀 그린) | `#F0FDF4` |
| `ILF` | 핵심만 패는 팩트폭격기형 | `#2563EB` (로열 블루) | `#EFF6FF` |
| `ALF` | 노빠꾸 오피스 불도저형 | `#EA580C` (불도저 오렌지) | `#FFF7ED` |
| `ILP` | 방구석 3년 로드맵 설계자형 | `#4F46E5` (인디고) | `#EEF2FF` |
| `AHF` | 유관부서 프리패스 인싸소방수형 | `#DB2777` (핫 핑크) | `#FDF2F8` |
| `IHP` | 디테일에 미친 감성 큐레이터형 | `#D97706` (앰버 골드) | `#FFFBEB` |

---

## 3. 타이포그래피 (Typography)

- **기본 폰트:** `Pretendard` (웹폰트) — 한글 가독성과 숫자/영문 밸런스가 뛰어나 2030 모바일 환경에 최적화
- **강조/밈 타이틀 폰트(선택):** `Pretendard ExtraBold (800)` 또는 `Gmarket Sans Bold` (히어로 카드·사원증 유형명)

| 스타일 용도 | 크기 / 행간 | 굵기 | Tailwind 클래스 |
| :--- | :--- | :---: | :--- |
| **랜딩 메인 타이틀** | `28px` / `1.3` | `800` | `text-[28px] font-extrabold leading-tight tracking-tight` |
| **결과 유형명 (Hero)** | `24px` / `1.3` | `800` | `text-2xl font-extrabold tracking-tight` |
| **질문 텍스트 (Q1~Q9)** | `20px` / `1.5` | `700` | `text-xl font-bold leading-snug` |
| **카드 섹션 제목** | `16px` / `1.4` | `700` | `text-base font-bold` |
| **선택지 / 본문** | `15px` / `1.6` | `500` / `400` | `text-[15px] leading-relaxed` |
| **캡션 / 진행률 힌트** | `13px` / `1.4` | `500` | `text-[13px] text-muted-foreground` |

---

## 4. 레이아웃 & 여백 규칙 (Layout & Spacing)

출근길 스마트폰 한 손 조작을 고려해 **모바일 퍼스트 단일 컬럼**을 기본으로 합니다.

- **컨테이너 최대 너비:** `max-w-[480px] mx-auto min-h-dvh px-5 py-6`
- **데스크톱 뷰 대응:** 중앙 정렬된 `480px` 앱 프레임 형태 유지 + 바깥 배경에 은은한 그레이(`bg-slate-100`) 적용
- **요소 간 수직 간격 (Spacing):**
  - 섹션 간 간격: `24px` (`space-y-6`)
  - 카드 내부 패딩: `20px` (`p-5`)
  - 선택지 버튼 간 간격: `12px` (`space-y-3`)
- **모서리 둥글기 (Border Radius):**
  - 카드 / 결과 박스: `16px` (`rounded-2xl`)
  - 버튼 / 선택지 카드: `12px` (`rounded-xl`)
  - 배지 / 태그 / 프로그레스 바: `9999px` (`rounded-full`)

---

## 5. Shadcn/ui 컴포넌트별 디자인 가이드

[shadcn_guide.md](file:///c:/Users/setim/Documents/AI/Antigravity/mbti_test_project/shadcn_guide.md)의 4대 필수 컴포넌트를 기획서의 화면 흐름에 맞춰 커스터마이징합니다.

### 5.1 Button (버튼)
터치 미스를 방지하고 행동의 중요도를 명확히 구분하기 위해 3가지 크기 체계를 사용합니다.

| 용도 | 높이 / 너비 | Variant | 권장 Tailwind 클래스 |
| :--- | :--- | :--- | :--- |
| **메인 CTA** (테스트 시작, 공유하기) | `56px` / `100%` | `default` | `h-14 w-full rounded-xl text-base font-bold shadow-md active:scale-[0.98] transition-transform` |
| **하단 액션 바 버튼** (이미지 저장 등) | `48px` / `flex-1` | `outline` / `default` | `h-12 flex-1 rounded-xl text-sm font-semibold` |
| **보조 네비게이션** (`< 이전`, `다시 하기`) | `40px` / `auto` | `ghost` | `h-10 px-3 text-sm text-muted-foreground hover:text-foreground` |

### 5.2 Card (카드)
- **질문 카드 (Q1 ~ Q9):**
  - 깔끔한 화이트 배경 + 얇은 테두리 + 부드러운 그림자 (`rounded-2xl border bg-card p-5 shadow-sm`)
  - 상단에 `Q3 / 9` 배지와 축 정보(예: `업무 뇌 구조`)를 작게 배치
- **결과 히어로 카드 (사원증 / 스토리 저장용):**
  - 상단에 사원증 펀칭 홀/스트랩 디테일 + 유형별 시그니처 컬러 배경 틴트 적용
  - **인스타 스토리 저장 시:** `9:16` 비율 (`aspect-[9/16]`) 레이아웃으로 캡처 가능하도록 전용 컨테이너 분리
- **HRD 전문가의 고급 번역기 카드:**
  - B급 밈 영역과 시각적으로 구분되도록 `bg-slate-900 text-white` (다크 카드) 또는 `bg-slate-50 border-l-4 border-primary` 스타일 적용하여 **"저장하고 싶은 전문성"** 강조

### 5.3 Progress (진행률 표시 바)
- **위치:** 질문 화면 최상단 고정 (`sticky top-0 z-10 bg-background/80 backdrop-blur-sm py-3`)
- **스타일:** 높이 `10px` (`h-2.5 rounded-full`), 채워지는 바는 `--primary` (`#3B5BFF`) + 부드러운 전환 애니메이션 (`transition-all duration-300`)
- **텍스트 조합:** 좌측 `Q3 / 9` (Bold) + 우측 `"퇴근까지 6문항 남음..."` (`text-xs text-muted-foreground`)

### 5.4 Radio Group (A/B 답변 선택지)
기획서의 **넓은 터치 영역 + 선택 시 자동 전환(300ms)** UX를 구현하기 위해 기본 라디오 버튼 대신 **카드형 Radio Group**으로 스타일링합니다.

- **최소 높이:** `min-h-[76px]` (2~3줄 텍스트가 여유롭게 들어가도록)
- **기본 상태:** `rounded-xl border-2 border-border bg-card p-4 text-left transition-all`
- **Hover / Selected 상태:** `border-primary bg-primary/5 ring-2 ring-primary/20`
- **라벨 구성:** 좌측에 원형 `A` / `B` 배지(`w-7 h-7 rounded-full bg-secondary font-bold`)를 두고 우측에 선택지 텍스트 배치

---

## 6. 마이크로 인터랙션 & 화면별 포인트

1. **질문 자동 전환 (`autoAdvanceMs: 300`):**
   - A/B 선택지 클릭 시 즉시 테두리가 `--primary`로 강조되고 살짝 눌리는 효과(`scale-[0.98]`)를 준 뒤, `300ms` 후 다음 문항으로 부드럽게 슬라이드 전환합니다.
2. **로딩 화면 (`durationMs: 2500`):**
   - 중앙에 빙글빙글 도는 서류/게이지 아이콘 + `0.8초` 간격으로 롤링되는 B급 카피 3종을 페이드 인/아웃으로 노출합니다.
3. **모드 전환 토글 (`🤪 B급 밈 모드 ↔ 💼 HRD 진지 모드`):**
   - 결과 화면 최상단에 알약 형태(Segmented Control)의 토글을 고정 배치하여, 탭 한 번으로 컬러 톤과 텍스트 버전이 즉시 바뀌도록 구현합니다.
4. **하단 고정 액션 바 (Sticky Footer):**
   - 결과 화면 스크롤 중에도 언제든 공유/저장할 수 있도록 `fixed bottom-0` 영역에 `[사원증 저장]` + `[팀원에게 공유하기]` 버튼을 배치합니다.

---

## 7. UI/UX 접근성 가이드 (Accessibility / A11y)

모든 사용자가 기기·시각·운동 능력에 관계없이 90초 컷 테스트를 쾌적하게 완료할 수 있도록 **WCAG 2.1 AA** 기준과 Shadcn/ui(Radix UI) 접근성 원칙을 준수합니다.

### 7.1 색상 대비 & 비색상 단서 (Color Contrast)
- **명도 대비 준수:** 일반 본문 텍스트는 **4.5:1 이상**, 큰 제목(18px Bold 이상) 및 UI 컴포넌트 테두리는 **3:1 이상**의 명도 대비를 유지합니다.
- **라임 옐로우(`#D9F99D` / `#C6F63D`) 주의:** 밝은 포인트 컬러 위에는 흰색 텍스트 사용을 금지하고, 반드시 **딥 슬레이트(`#0F172A`)** 텍스트를 배치합니다.
- **색상 외 보조 단서 제공:** 선택된 A/B 답변, 찰떡/혐관 궁합 배지 등은 색상만으로 상태를 구분하지 않고 **체크 아이콘, 테두리 굵기 변화(`border-2`), 텍스트 라벨**을 함께 제공합니다.

### 7.2 키보드 내비게이션 & 포커스 표시
- **키보드 완주 지원:** 마우스나 터치 없이도 `Tab`(요소 이동), `↑ / ↓`(Radio Group 선택지 이동), `Enter / Space`(버튼 실행)만으로 전체 테스트를 완료할 수 있어야 합니다.
- **포커스 링 유지:** `outline-none`으로 포커스 표시를 지우지 않고, Shadcn/ui 기본 패턴인 `focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`를 모든 인터랙티브 요소에 유지합니다.

### 7.3 스크린 리더 & ARIA 속성
- **시맨틱 연결 (`Label`):** `RadioGroup`의 각 A/B 선택지는 반드시 `<Label htmlFor="...">`로 연결해 스크린 리더가 선택지 전체 문장을 읽어주도록 합니다.
- **진행률 & 로딩 안내:**
  - `Progress` 컴포넌트에 `aria-label="테스트 진행률"` 및 현재/전체 문항 정보를 제공합니다.
  - 2.5초 로딩 화면의 롤링 카피 영역에는 `aria-live="polite"`를 적용해 분석 진행 상태를 음성으로 안내합니다.
- **장식용 이모지 숨김:** `🤪`, `💼`, `👇` 등 장식 목적의 이모지에는 `aria-hidden="true"`를 적용해 스크린 리더의 불필요한 낭독을 방지합니다.
- **모드 전환 토글:** `B급 밈 모드 ↔ HRD 진지 모드` 스위치에는 `role="switch"` 또는 `aria-pressed` 속성을 명시하여 현재 활성 모드를 전달합니다.

### 7.4 터치 영역 & 모션 배려 (Reduced Motion)
- **최소 터치 영역:** `< 이전` 버튼, 모드 토글 등 모든 클릭/터치 요소는 최소 **`44×44px`** 이상의 히트 영역을 확보합니다. (A/B 선택지는 `min-h-[76px]` 권장)
- **오선택 복구 지원:** 선택지 클릭 후 `300ms` 자동 전환 시 실수로 잘못 눌렀을 때 즉시 되돌아갈 수 있도록 `< 이전` 버튼을 항상 접근 가능한 위치에 고정합니다.
- **모션 최소화 대응:** OS에서 '동작 줄이기'를 켠 사용자를 위해 Tailwind의 `motion-reduce:transition-none`, `motion-reduce:animate-none` 클래스를 슬라이드 전환 및 로딩 애니메이션에 적용합니다.

---

## 8. 다크 모드 디자인 가이드 (Dark Mode)

야근 중이거나 어두운 환경(퇴근길·취침 전)에서 테스트를 즐기는 2030 직장인을 위해 Shadcn/ui의 `.dark` 클래스(`next-themes` 연동) 기반 다크 모드를 지원합니다.

### 8.1 다크 모드 기본 원칙
- **순수 검정(`#000000`) 지양:** 할레이션(빛 번짐)과 눈 피로를 줄이기 위해 딥 슬레이트(`#090D16`)를 기본 배경으로 사용합니다.
- **그림자 대신 명도·테두리 계층:** 다크 모드에서는 `shadow-sm`이 잘 보이지 않으므로, 배경(`#090D16`) → 카드(`#111827`) → 강조 박스(`#1E293B`) 순으로 명도를 미세하게 올리고 `1px` 테두리(`#1E293B`)로 경계를 구분합니다.
- **채도 및 명도 보정:** 메인 컬러(`#3B5BFF`)는 어두운 배경 위에서 가독성이 떨어지므로 명도를 한 단계 높인 **`#5B7BFF`**로 보정합니다.

### 8.2 다크 모드 컬러 토큰 (`.dark`)
| 역할 | 컬러명 | HEX | Tailwind / Shadcn 토큰 |
| :--- | :--- | :---: | :--- |
| **Background** | **미드나잇 슬레이트** | `#090D16` | `--background` (`dark:bg-[#090D16]`) |
| **Surface (Card)** | **다크 슬레이트** | `#111827` | `--card` (`dark:bg-slate-900`) |
| **Main (Primary)** | **브라이트 일렉트릭 블루** | `#5B7BFF` | `--primary` |
| **Sub (Accent)** | **네온 라임 옐로우** | `#C6F63D` | `--accent` (위 텍스트는 `#0F172A` 유지) |
| **Text Primary** | **소프트 화이트** | `#F8FAFC` | `--foreground` |
| **Text Muted** | **미스트 그레이** | `#94A3B8` | `--muted-foreground` |
| **Border** | **다크 보더** | `#1E293B` | `--border` (`dark:border-slate-800`) |

### 8.3 컴포넌트별 다크 모드 대응
- **질문 카드 & A/B Radio Group:**
  - 기본 선택지: `dark:bg-slate-900 dark:border-slate-800`
  - 선택된 상태: `dark:border-[#5B7BFF] dark:bg-[#5B7BFF]/15`
- **결과 히어로 카드 (사원증):**
  - 8종 유형별 시그니처 배경 틴트를 어두운 반투명 톤으로 전환합니다. (예: `IHF` 바이올렛 → `dark:bg-violet-950/50 dark:border-violet-500/30`)
- **HRD 전문가의 고급 번역기 카드:**
  - 라이트 모드에서 다크 카드(`#0F172A`)였던 영역이 배경에 묻히지 않도록, 다크 모드에서는 **`dark:bg-slate-800/80 dark:border-[#5B7BFF]/40`**로 차별화하여 전문 리포트 영역임을 강조합니다.
- **찰떡 / 혐관 궁합 카드:**
  - 찰떡 궁합: `dark:bg-emerald-950/40 dark:border-emerald-500/30 dark:text-emerald-300`
  - 혐관 궁합: `dark:bg-rose-950/40 dark:border-rose-500/30 dark:text-rose-300`
- **이미지 저장(사원증 / 스토리) 예외 규칙:**
  - 다크 모드에서 결과를 보더라도 **사원증·인스타 스토리 이미지 저장 시**에는 SNS 공유 가독성을 위해 현재 테마 그대로 저장하거나, 밝은 기본 사원증 프리셋을 선택할 수 있도록 구성합니다.


