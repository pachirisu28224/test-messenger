// CONNEPT 공통 디자인 여백 정책

// 기본 Spacing Token
export const Spacing = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
  xxxl: 48,
} as const;

// 용도별 Layout Spacing Token
export const LayoutSpacing = {
  // 화면 및 헤더 여백
  screenHorizontal: Spacing.md,
  authHorizontal: Spacing.lg,
  headerHorizontal: Spacing.md,

  // 카드 내부 여백
  cardPadding: Spacing.md,

  // 콘텐츠 묶음 및 요소 간격
  sectionGap: Spacing.lg,
  itemGap: Spacing.sm,
  textGap: Spacing.xs,

  // 입력창
  inputGap: Spacing.md,
  inputHorizontal: Spacing.md,

  // 버튼
  buttonHorizontal: Spacing.md,

  // 아이콘
  iconGap: Spacing.sm,

  // Dropdown
  dropdownPadding: Spacing.sm,
  dropdownItemGap: Spacing.xs,

  // 메시지 말풍선
  messageBubbleHorizontal: Spacing.md,
  messageBubbleVertical: Spacing.sm,

  // 빈 화면 안내
  emptyStateVertical: Spacing.xxxl,
} as const;

// 터치 영역 정책
export const TouchTarget = {
  minSize: 48,
} as const;
