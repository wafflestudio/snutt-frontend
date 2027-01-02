import type { ReactNode } from 'react';
import { TextField } from '@/shared/ui/TextField';

// 내 계정의 모달(비밀번호 변경, 아이디 · 비밀번호 등록)이 함께 쓰는 입력칸과 문구

/** Figma `모달` (비밀번호 변경)의 새 비밀번호 · 확인 칸 안내 문구 */
export const PASSWORD_MESSAGES = {
  next: '영문과 숫자 포함 6~20자 내외여야 합니다.',
  confirm: '비밀번호가 일치하지 않습니다.',
};

type DialogFieldProps = {
  id: string;
  label: ReactNode;
  type: 'text' | 'password';
  placeholder: string;
  autoComplete: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
};

/** 라벨 · 입력칸 · 칸 아래 빨간 안내 */
export function DialogField({ id, label, type, placeholder, autoComplete, value, onChange, error }: DialogFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-13-regular text-plain">
        {label}
      </label>
      <TextField
        id={id}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && (
        <p id={`${id}-error`} className="text-12-regular text-warning">
          {error}
        </p>
      )}
    </div>
  );
}
