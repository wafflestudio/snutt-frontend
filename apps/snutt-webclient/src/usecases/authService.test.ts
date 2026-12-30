import { expect, test } from 'vitest';

import { getAuthService } from './authService';

const authService = getAuthService({
  repositories: [],
  services: [{ getBaseUrl: () => '', getApiKey: () => '' }],
} as unknown as Parameters<typeof getAuthService>[0]);

test('isValidPassword', () => {
  expect(authService.isValidPassword('')).toStrictEqual(false);
  expect(authService.isValidPassword('qwer')).toStrictEqual(false);
  expect(authService.isValidPassword('qwer1')).toStrictEqual(false);
  expect(authService.isValidPassword('qwer11')).toStrictEqual(true);
  expect(authService.isValidPassword('우현민바보')).toStrictEqual(false);
  expect(authService.isValidPassword('asdfadfadfasldfjlisjdiflj1df')).toStrictEqual(false);
});

test('sendPasswordResetVerificationEmail', async () => {
  const send = (errcode: number) =>
    getAuthService({
      authRepository: {
        sendPasswordResetVerificationEmail: async () => ({ type: 'error', errcode, displayMessage: '서버 문구' }),
      },
    } as unknown as Parameters<typeof getAuthService>[0]).sendPasswordResetVerificationEmail({
      userId: 'id',
      userEmail: 'a@snu.ac.kr',
    });

  expect(await send(0x4004)).toStrictEqual({ type: 'error', message: '가입한 이메일과 일치하는지 확인해 주세요.' });
  expect(await send(40021)).toStrictEqual({ type: 'error', message: '서버 문구' });
});
