import "@/app/_styles/reset.css";
import "@/app/_styles/palette.css";
import "@/app/_styles/theme.css";
import "@/app/_styles/font.css";

import type { Metadata, Viewport } from "next";
import { ReactNode } from "react";

import { cookieService } from "@/services/CookieService";
import { authService } from "@/services/AuthService";

import { ThemeStoreProvider } from "@/app/_providers/ThemeProvider";
import { SessionRefresh } from "@/app/_components/Session/SessionRefresh";
import { UserStoreProvider } from "../_providers/UserProvider";
import { ColorSchemeProvider } from "../_providers/ColorSchemeProvider";

import { isUnauthorized } from "@/entities/Error";
import { User } from "@/entities/User";

import styles from "./index.module.css";
import { ModalStoreProvider } from "../_providers/ModalProvider";

export const metadata: Metadata = {
  title: "SNUTT 테마 마켓",
};

export const viewport: Viewport = {
  initialScale: 1.0,
  maximumScale: 1.0,
  userScalable: false,
  width: "device-width",
};

interface Props {
  children: ReactNode;
  bottomsheet: ReactNode;
}

export default async function RootLayout({ children }: Props) {
  const themeMode = cookieService.get("theme", "light");
  const credentials = cookieService.getCredentials();

  // users/me 가 실패해도 화면은 그린다. 401 이면 앱에서 새 토큰을 받은 뒤 다시 그린다
  let user: User | null = null;
  let unauthorized = false;
  try {
    user = await authService.me(credentials);
  } catch (err) {
    unauthorized = isUnauthorized(err);
  }
  const buildNumber = process.env.NEXT_PUBLIC_BUILD_NUMBER;

  return (
    <html lang="ko" data-theme={themeMode}>
      <body className={styles.layout}>
        <ColorSchemeProvider>
          <UserStoreProvider user={user} credentials={credentials}>
            <ThemeStoreProvider>
              <ModalStoreProvider>
                {unauthorized ? <SessionRefresh key={Date.now()} /> : children}
              </ModalStoreProvider>
            </ThemeStoreProvider>
          </UserStoreProvider>
        </ColorSchemeProvider>
        {buildNumber && (
          <div style={{ position: "fixed", bottom: 4, right: 8, fontSize: 10, opacity: 0.4, pointerEvents: "none" }}>
            #{buildNumber}
          </div>
        )}
      </body>
    </html>
  );
}
