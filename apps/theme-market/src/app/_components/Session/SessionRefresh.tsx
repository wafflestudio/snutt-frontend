"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { NotFound } from "@/app/_components/Error/NotFound";

import { requestAccessToken } from "@/clients/NativeBridge";
import { getErrorMessage, SessionExpiredError } from "@/entities/Error";

// 새 토큰을 받았는데도 서버가 계속 401 이면(쿠키가 바뀌지 않았을 때) 계속 다시 받지 않도록 막는다
const MAX_ATTEMPTS = 3;
const ATTEMPT_WINDOW_MS = 30_000;
let attempts: number[] = [];

/**
 * 서버에서 API 가 401 을 받았을 때 그리는 화면.
 * 앱에서 새 access token 을 받고(앱이 x-access-token 쿠키도 바꾼다) 서버 컴포넌트를 다시 그린다.
 */
export const SessionRefresh = () => {
  const router = useRouter();
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    const now = Date.now();
    attempts = attempts.filter((time) => now - time < ATTEMPT_WINDOW_MS);

    if (attempts.length >= MAX_ATTEMPTS) {
      setError(new SessionExpiredError());
      return;
    }
    attempts.push(now);

    requestAccessToken()
      .then(() => router.refresh())
      .catch(setError);
  }, [router]);

  if (!error) return null;

  return <NotFound message={getErrorMessage(error)} />;
};
