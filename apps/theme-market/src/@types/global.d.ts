type ThemeMode = 'dark' | 'light';

declare global {
  interface Window {
    changeTheme(theme: ThemeMode): void;
    /** 앱이 새 access token 을 줄 때 부른다. 갱신에 실패했으면 null (README 의 "앱과 주고받는 것") */
    setAccessToken(token: string | null): void;
    /** iOS: WKScriptMessageHandler 이름 snutt */
    webkit?: {
      messageHandlers?: {
        snutt?: { postMessage(message: unknown): void };
      };
    };
    /** Android: addJavascriptInterface(..., "SnuttAndroid") */
    SnuttAndroid?: { postMessage(message: string): void };
  }
}

export {};
