import test, { expect, type Page } from '@playwright/test';

import { givenUser } from '../utils/user.ts';

const testIds = {
  '비밀번호 재설정 버튼': 'login-reset-password',
  상태바: 'progress-inner',

  설명: 'login-reset-password-info',
  힌트: 'login-reset-password-email-hint',
  인풋: 'login-reset-password-input',
  오류: 'login-reset-password-error',
  버튼: 'login-reset-password-cta',
};

/* -------------------------- */
/*           STEP 1           */
/* -------------------------- */

test('Step 1: 앞뒤 공백을 뺀 아이디로 이메일을 확인한다', async ({ page }) => {
  await openDialog(page);

  // test
  await expect(page.getByTestId(testIds['설명'])).toHaveText('아래에 아이디를 입력해 주세요.');
  await expect(page.getByTestId(testIds['버튼'])).toBeDisabled();
  await page.getByTestId(testIds['인풋']).fill('   ');
  await expect(page.getByTestId(testIds['버튼'])).toBeDisabled();
  await page.getByTestId(testIds['인풋']).fill(' woohm402 ');
  await Promise.all([
    page.waitForRequest(
      (req) =>
        req.method() === 'POST' &&
        req.url().includes('/v1/auth/password/reset/email/check') &&
        req.postDataJSON().user_id === 'woohm402',
    ),
    page.getByTestId(testIds['버튼']).click(),
  ]);
});

for (const [name, id] of [
  ['존재하지 않는 아이디', 'hey'],
  ['이메일 없는 유저', 'noemail'],
]) {
  test(`Step 1: 오류가 보인다 (${name})`, async ({ page }) => {
    await openDialog(page);
    await submit(page, id);

    // test
    await expect(page.getByTestId(testIds['오류'])).toHaveText('존재하지 않는 사용자입니다.');
    await expect(page.getByTestId(testIds['설명'])).toHaveText('아래에 아이디를 입력해 주세요.');
  });
}

/* -------------------------- */
/*           STEP 2           */
/* -------------------------- */

test('Step 2: 가린 이메일은 힌트로만 보이고, 입력한 이메일과 아이디를 보낸다', async ({ page }) => {
  await openDialog(page);
  await submit(page, 'woohm402');

  // test
  await expect(page.getByTestId(testIds['설명'])).toHaveText('가입한 이메일을 입력해 주세요.');
  await expect(page.getByTestId(testIds['힌트'])).toHaveText('woo*****@snu.ac.kr');
  await expect(page.getByTestId(testIds['인풋'])).toHaveValue('');
  await expect(page.getByTestId(testIds['버튼'])).toBeDisabled();
  await page.getByTestId(testIds['인풋']).fill(' woohm402@snu.ac.kr ');
  await Promise.all([
    page.waitForRequest(
      (req) =>
        req.method() === 'POST' &&
        req.url().includes('/v1/auth/password/reset/email/send') &&
        req.postDataJSON().user_email === 'woohm402@snu.ac.kr' &&
        req.postDataJSON().user_id === 'woohm402',
    ),
    page.getByTestId(testIds['버튼']).click(),
  ]);
  await expect(page.getByTestId(testIds['설명'])).toHaveText('인증코드를 입력해주세요.');
});

test('Step 2: 이메일이 다르면 오류가 보이고, 고쳐서 진행할 수 있다', async ({ page }) => {
  await goToEmailStep(page);
  await submit(page, 'wrong@snu.ac.kr');

  // test
  await expect(page.getByTestId(testIds['오류'])).toHaveText('가입한 이메일과 일치하는지 확인해 주세요.');
  await submit(page, 'woohm402@snu.ac.kr');
  await expect(page.getByTestId(testIds['설명'])).toHaveText('인증코드를 입력해주세요.');
});

test('Step 2: 요청 자체가 실패해도 오류가 보인다', async ({ page }) => {
  // MSW 가 service worker 라 page.route 대신 fetch 를 직접 실패시킨다
  await page.addInitScript(() => {
    const originalFetch = window.fetch;
    window.fetch = (input, init) =>
      String(input).includes('/v1/auth/password/reset/email/send')
        ? Promise.reject(new TypeError('Failed to fetch'))
        : originalFetch(input, init);
  });
  await goToEmailStep(page);
  await submit(page, 'woohm402@snu.ac.kr');

  // test
  await expect(page.getByTestId(testIds['오류'])).toHaveText('오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
  await expect(page.getByTestId(testIds['버튼'])).toBeEnabled();
});

test('Step 2: 닫았다가 다시 열면 입력한 이메일이 남지 않는다', async ({ page }) => {
  await goToEmailStep(page);
  await page.getByTestId(testIds['인풋']).fill('woohm402@snu.ac.kr');
  await page.keyboard.press('Escape');
  await page.getByTestId(testIds['비밀번호 재설정 버튼']).click();
  await submit(page, 'woohm402');

  // test
  await expect(page.getByTestId(testIds['설명'])).toHaveText('가입한 이메일을 입력해 주세요.');
  await expect(page.getByTestId(testIds['인풋'])).toHaveValue('');
});

/* -------------------------- */
/*           STEP 3           */
/* -------------------------- */

test('Step 3: 앞뒤 공백을 뺀 코드를 확인한다', async ({ page }) => {
  await goToCodeStep(page);

  // test
  await expect(page.getByTestId(testIds['버튼'])).toBeDisabled();
  await page.getByTestId(testIds['인풋']).fill(' 코드 ');
  await Promise.all([
    page.waitForRequest(
      (req) =>
        req.method() === 'POST' &&
        req.url().includes('/v1/auth/password/reset/verification/code') &&
        req.postDataJSON().code === '코드' &&
        req.postDataJSON().user_id === 'woohm402',
    ),
    page.getByTestId(testIds['버튼']).click(),
  ]);
});

test('Step 3: 코드가 틀리면 오류가 보인다', async ({ page, context }) => {
  await context.addCookies([
    { name: 'TEST_AUTH_PASSWORD_RESET_STATUS', value: 'wrong', domain: 'localhost', path: '/' },
  ]);
  await goToCodeStep(page);
  await submit(page, '코드');

  // test
  await expect(page.getByTestId(testIds['오류'])).toHaveText('인증코드가 올바르지 않거나 만료되었습니다.');
  await expect(page.getByTestId(testIds['설명'])).toHaveText('인증코드를 입력해주세요.');
});

/* -------------------------- */
/*         STEP 4, 5          */
/* -------------------------- */

test('Step 4: 규칙에 맞는 비밀번호만 확인한 코드와 함께 보내고 완료한다', async ({ page }) => {
  await goToCodeStep(page);
  await submit(page, '코드');

  // test
  await expect(page.getByTestId(testIds['설명'])).toHaveText('새 비밀번호를 입력해주세요.');
  await expect(page.getByText('영문과 숫자를 모두 포함한 6~20자')).toBeVisible();
  await page.getByTestId(testIds['인풋']).fill('qwerqwer');
  await expect(page.getByTestId(testIds['버튼'])).toBeDisabled();
  await page.getByTestId(testIds['인풋']).fill('qwer1234');
  await Promise.all([
    page.waitForRequest(
      (req) =>
        req.method() === 'POST' &&
        req.url().endsWith('/v1/auth/password/reset') &&
        req.postDataJSON().password === 'qwer1234' &&
        req.postDataJSON().user_id === 'woohm402' &&
        req.postDataJSON().code === '코드',
    ),
    page.getByTestId(testIds['버튼']).click(),
  ]);

  await expect(page.getByTestId(testIds['설명'])).toHaveText('비밀번호가 재설정되었습니다.');
  await page.getByTestId(testIds['버튼']).click();
  await expect(page.getByTestId(testIds['설명'])).toBeHidden();
});

const openDialog = async (page: Page) => {
  await page.goto('/');
  await givenUser(page, { login: false });
  await page.getByTestId(testIds['비밀번호 재설정 버튼']).click();
};

const submit = async (page: Page, value: string) => {
  await page.getByTestId(testIds['인풋']).fill(value);
  await page.getByTestId(testIds['버튼']).click();
};

const goToEmailStep = async (page: Page) => {
  await openDialog(page);
  await submit(page, 'woohm402');
  await expect(page.getByTestId(testIds['설명'])).toHaveText('가입한 이메일을 입력해 주세요.');
};

const goToCodeStep = async (page: Page) => {
  await goToEmailStep(page);
  await submit(page, 'woohm402@snu.ac.kr');
  await expect(page.getByTestId(testIds['설명'])).toHaveText('인증코드를 입력해주세요.');
};
