'use client';

import { Select as BaseSelect } from '@base-ui/react/select';
import { clsx } from 'clsx';
import type { ReactNode } from 'react';
import { IconChevronDown, IconSemesterArrow } from './icons';
import { POPUP_CLASSES, POPUP_ITEM_CLASSES } from './popup';

export type SelectOption<Value extends string | number> = {
  value: Value;
  label: string;
  /** 글자 오른쪽에 붙는 것 (색상 견본 등). 버튼과 목록에 함께 보인다. */
  trailing?: ReactNode;
};

/**
 * - field: 테두리 있는 입력칸 (직접 추가의 요일 · 시간, 색상)
 * - title: 테두리 없는 제목 글자 (패널 위의 학기 선택, Figma `연도 선택`)
 * - compact: 글자와 화살표 없이 trailing 만 보이는 버튼 (강의 상세의 색상 견본). 글자는 스크린 리더만 읽는다
 */
export type SelectVariant = 'field' | 'title' | 'compact';

const TRIGGER_CLASSES: Record<SelectVariant, string> = {
  // Figma (직접 추가의 요일 · 시간): 높이 36, 둥글기 5, 여백 왼쪽 6 · 오른쪽 7~9. 요일 칸이 50px 이라 여백이 좁다
  field: clsx(
    'flex h-9 min-w-0 justify-between gap-1 rounded-[5px] border border-line-light bg-normal pr-2 pl-1.5 text-14-regular text-plain',
    'focus-visible:border-snutt-mint data-popup-open:border-snutt-mint',
  ),
  // Figma `Header/SemesterSelector`: 22/Bold, 화살표(Text/Normal, 14 × 9)와 간격 10px
  title:
    'inline-flex gap-2.5 rounded-sm text-22-bold text-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-snutt-mint',
  compact:
    'inline-flex rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-snutt-mint',
};

const ICON_CLASSES: Record<SelectVariant, string> = {
  field: 'text-alternative [&>svg]:size-3',
  title: 'text-normal [&>svg]:size-3.5',
  compact: 'hidden',
};

export type SelectProps<Value extends string | number> = {
  options: readonly SelectOption<Value>[];
  /** null 이면 placeholder 를 보여 준다. (목록에 없는 값일 때) */
  value: Value | null;
  onValueChange: (value: Value) => void;
  placeholder?: ReactNode;
  /** `<label htmlFor>` 로 이름을 붙일 때 */
  id?: string;
  'aria-label'?: string;
  disabled?: boolean;
  variant?: SelectVariant;
  /** 버튼의 너비 같은 배치. field 도 너비를 정하지 않으므로 `w-full`, `flex-1` 처럼 넘긴다 */
  className?: string;
};

/**
 * 목록에서 하나를 고르는 입력칸 (직접 추가의 요일 · 시간, 색상, 학기). field 모양은 TextField 와 같다.
 * 키보드: Enter / Space / 방향키로 열고, 방향키로 이동, Enter 로 선택, Esc 로 닫기. 글자를 치면 그 글자로 시작하는 항목으로 간다.
 */
export function Select<Value extends string | number>({
  options,
  value,
  onValueChange,
  placeholder,
  id,
  'aria-label': ariaLabel,
  disabled,
  variant = 'field',
  className,
}: SelectProps<Value>) {
  const selected = options.find((option) => option.value === value);

  return (
    <BaseSelect.Root
      value={value}
      // 목록에는 options 의 값만 있으므로 Value 로 좁혀도 안전하다
      onValueChange={(next) => {
        if (next !== null) onValueChange(next as Value);
      }}
      disabled={disabled}
    >
      <BaseSelect.Trigger
        id={id}
        aria-label={ariaLabel}
        className={clsx(
          'items-center outline-none data-disabled:cursor-not-allowed data-disabled:opacity-40',
          TRIGGER_CLASSES[variant],
          className,
        )}
      >
        <BaseSelect.Value className="flex min-w-0 items-center gap-2 truncate">
          {() =>
            selected ? (
              <>
                <span className={variant === 'compact' ? 'sr-only' : 'truncate'}>{selected.label}</span>
                {selected.trailing}
              </>
            ) : (
              <span className="text-assistive">{placeholder}</span>
            )
          }
        </BaseSelect.Value>
        <BaseSelect.Icon className={clsx('shrink-0', ICON_CLASSES[variant])}>
          {variant === 'title' ? <IconSemesterArrow /> : <IconChevronDown />}
        </BaseSelect.Icon>
      </BaseSelect.Trigger>
      <BaseSelect.Portal>
        {/* 목록이 버튼을 덮지 않고 아래로 펼쳐진다 (Figma `드롭다운`) */}
        <BaseSelect.Positioner alignItemWithTrigger={false} sideOffset={4} align="start" className="z-50">
          <BaseSelect.Popup className={clsx(POPUP_CLASSES, 'min-w-(--anchor-width)')}>
            <BaseSelect.List>
              {options.map((option) => (
                <BaseSelect.Item
                  key={option.value}
                  value={option.value}
                  label={option.label}
                  className={POPUP_ITEM_CLASSES}
                >
                  <BaseSelect.ItemText>{option.label}</BaseSelect.ItemText>
                  {option.trailing}
                </BaseSelect.Item>
              ))}
            </BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
}
