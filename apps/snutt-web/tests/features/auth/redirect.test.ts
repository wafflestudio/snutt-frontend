import { describe, expect, it } from 'vitest';
import { getLoginPath, getNextPath } from '@/features/auth/redirect';

describe('getLoginPath', () => {
  it('돌아갈 곳을 next 에 담고, 메인이면 생략한다', () => {
    expect(getLoginPath('/')).toBe('/login');
    expect(getLoginPath('/friends?tab=1')).toBe('/login?next=%2Ffriends%3Ftab%3D1');
  });
});

describe('getNextPath', () => {
  it('사이트 안의 경로만 받는다', () => {
    expect(getNextPath('?next=%2Ffriends')).toBe('/friends');
    expect(getNextPath('')).toBe('/');
    expect(getNextPath('?next=friends')).toBe('/');
    expect(getNextPath('?next=%2F%2Fevil.example')).toBe('/');
    expect(getNextPath('?next=https%3A%2F%2Fevil.example')).toBe('/');
    expect(getNextPath('?next=%2F%5Cevil.example')).toBe('/');
  });

  it('브라우저가 다른 사이트로 읽는 경로도 막는다 (탭 · 줄바꿈은 지워지고 `.` 은 접힌다)', () => {
    expect(getNextPath('?next=%2F%09%2Fevil.example')).toBe('/');
    expect(getNextPath('?next=%2F%0A%2Fevil.example')).toBe('/');
    expect(getNextPath('?next=%2F%0D%5Cevil.example')).toBe('/');
    expect(getNextPath('?next=%2F.%2F%2Fevil.example')).toBe('/');
    expect(getNextPath('?next=%2F%2F%5B')).toBe('/');
  });
});
