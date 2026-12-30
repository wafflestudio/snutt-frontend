import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import styled from 'styled-components';

import { Button } from '@/components/button';
import { Dialog } from '@/components/dialog';
import { Progress } from '@/components/progress';
import { type AuthService } from '@/usecases/authService';

type Props = { open: boolean; onClose: () => void; authService: AuthService };

enum Step {
  ID_INPUT, //       아이디 입력
  EMAIL_INPUT, //    가입한 이메일 입력
  CODE_INPUT, //     코드 입력
  RESET_PASSWORD, // 비밀번호 초기화
  DONE, //           완료
}

export const LoginResetPasswordDialog = ({ open, onClose, authService }: Props) => {
  const [id, setId] = useState('');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [step, setStep] = useState(Step.ID_INPUT);

  const checkEmailMutation = useCheckEmail(authService);
  const sendCodeEmailMutation = useSendCodeEmail(authService);
  const verifyCodeMutation = useVerifyCode(authService);
  const resetPasswordMutation = useResetPassword(authService);

  const userId = id.trim();
  const userEmail = email.trim();
  const verificationCode = code.trim();

  const resetAll = () => {
    setId('');
    setEmail('');
    setCode('');
    setPassword('');
    setStep(Step.ID_INPUT);
    checkEmailMutation.reset();
    sendCodeEmailMutation.reset();
    verifyCodeMutation.reset();
    resetPasswordMutation.reset();
  };

  const close = () => {
    onClose();
    resetAll();
  };

  return (
    <Dialog open={open} onClose={close}>
      <Dialog.Title>비밀번호 재설정</Dialog.Title>
      <Content>
        {
          {
            [Step.ID_INPUT]: (
              <>
                <StyledProgress progress={0.2} />
                <Info data-testid="login-reset-password-info">아래에 아이디를 입력해 주세요.</Info>
                <Input
                  data-testid="login-reset-password-input"
                  value={id}
                  onChange={(e) => setId(e.target.value)}
                  disabled={checkEmailMutation.isPending}
                />
                <Error data-testid="login-reset-password-error">{getFailureMessage(checkEmailMutation)}</Error>
                <NextButton
                  disabled={!userId || checkEmailMutation.isPending}
                  data-testid="login-reset-password-cta"
                  size="small"
                  onClick={() =>
                    checkEmailMutation.mutate(
                      { userId },
                      { onSuccess: ({ type }) => type === 'success' && setStep(Step.EMAIL_INPUT) },
                    )
                  }
                >
                  다음
                </NextButton>
              </>
            ),
            [Step.EMAIL_INPUT]: (
              <>
                <StyledProgress progress={0.4} />
                <Info data-testid="login-reset-password-info">가입한 이메일을 입력해 주세요.</Info>
                <Hint data-testid="login-reset-password-email-hint">
                  {checkEmailMutation.data?.type === 'success' ? checkEmailMutation.data.data.email : ''}
                </Hint>
                <Input
                  data-testid="login-reset-password-input"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={sendCodeEmailMutation.isPending}
                />
                <Error data-testid="login-reset-password-error">{getFailureMessage(sendCodeEmailMutation)}</Error>
                <NextButton
                  disabled={!userEmail || sendCodeEmailMutation.isPending}
                  data-testid="login-reset-password-cta"
                  size="small"
                  onClick={() =>
                    sendCodeEmailMutation.mutate(
                      { userId, userEmail },
                      { onSuccess: ({ type }) => type === 'success' && setStep(Step.CODE_INPUT) },
                    )
                  }
                >
                  전송
                </NextButton>
              </>
            ),
            [Step.CODE_INPUT]: (
              <>
                <StyledProgress progress={0.6} />
                <Info data-testid="login-reset-password-info">인증코드를 입력해주세요.</Info>
                <Input
                  data-testid="login-reset-password-input"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  disabled={verifyCodeMutation.isPending}
                />
                <Error data-testid="login-reset-password-error">{getFailureMessage(verifyCodeMutation)}</Error>
                <NextButton
                  disabled={!verificationCode || verifyCodeMutation.isPending}
                  data-testid="login-reset-password-cta"
                  size="small"
                  onClick={() =>
                    verifyCodeMutation.mutate(
                      { userId, code: verificationCode },
                      { onSuccess: ({ type }) => type === 'success' && setStep(Step.RESET_PASSWORD) },
                    )
                  }
                >
                  다음
                </NextButton>
              </>
            ),
            [Step.RESET_PASSWORD]: (
              <>
                <StyledProgress progress={0.8} />
                <Info data-testid="login-reset-password-info">새 비밀번호를 입력해주세요.</Info>
                <Input
                  data-testid="login-reset-password-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={resetPasswordMutation.isPending}
                  type="password"
                  autoComplete="new-password"
                />
                <Hint>영문과 숫자를 모두 포함한 6~20자</Hint>
                <Error data-testid="login-reset-password-error">{getFailureMessage(resetPasswordMutation)}</Error>
                <NextButton
                  data-testid="login-reset-password-cta"
                  size="small"
                  disabled={!authService.isValidPassword(password) || resetPasswordMutation.isPending}
                  onClick={() =>
                    resetPasswordMutation.mutate(
                      { userId, password, code: verificationCode },
                      { onSuccess: ({ type }) => type === 'success' && setStep(Step.DONE) },
                    )
                  }
                >
                  완료
                </NextButton>
              </>
            ),
            [Step.DONE]: (
              <>
                <StyledProgress progress={1} />
                <Info data-testid="login-reset-password-info">비밀번호가 재설정되었습니다.</Info>
                <Info>새로운 비밀번호로 로그인해 주세요.</Info>
                <Error data-testid="login-reset-password-error" />
                <NextButton data-testid="login-reset-password-cta" onClick={close}>
                  닫기
                </NextButton>
              </>
            ),
          }[step]
        }
      </Content>
    </Dialog>
  );
};

/** 서버가 거절한 이유, 또는 요청 자체가 실패(네트워크 오류 등)했을 때의 일반 문구 */
const getFailureMessage = ({
  data,
  isError,
}: {
  data?: { type: 'success' } | { type: 'error'; message: string };
  isError: boolean;
}) => {
  if (isError) return '오류가 발생했습니다. 잠시 후 다시 시도해 주세요.';
  return data?.type === 'error' ? data.message : '';
};

const useCheckEmail = (authService: AuthService) => {
  return useMutation({ mutationFn: (body: { userId: string }) => authService.passwordResetCheckEmail(body) });
};

const useSendCodeEmail = (authService: AuthService) => {
  return useMutation({
    mutationFn: (body: { userId: string; userEmail: string }) => authService.sendPasswordResetVerificationEmail(body),
  });
};

const useVerifyCode = (authService: AuthService) => {
  return useMutation({
    mutationFn: (body: { userId: string; code: string }) => authService.verifyPasswordResetCode(body),
  });
};

const useResetPassword = (authService: AuthService) => {
  return useMutation({
    mutationFn: (body: { userId: string; password: string; code: string }) => authService.resetPassword(body),
  });
};

const Content = styled(Dialog.Content)`
  width: 300px;
`;

const Info = styled.p`
  margin: 0;
  font-size: 14px;
  height: 40px;
  line-height: 40px;
`;

const Hint = styled.p`
  margin: 4px 0 8px;
  font-size: 12px;
  line-height: 18px;
  overflow-wrap: anywhere;
  color: #666;
`;

const Input = styled.input`
  width: 100%;
  padding: 8px 12px;
  height: 40px;
  outline: none;
`;

const NextButton = styled(Button).attrs({ size: 'small' })`
  margin-top: 10px;
  width: 100%;
`;

const Error = styled.p`
  margin: 0;
  padding: 10px 0;
  min-height: 40px;
  font-size: 14px;
  line-height: 20px;
  word-break: keep-all;
  overflow-wrap: anywhere;
  color: #d30000;
`;

const StyledProgress = styled(Progress)`
  margin-bottom: 10px;
`;
