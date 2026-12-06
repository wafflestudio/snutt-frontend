"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";

import { ThemeInfo } from "@/app/_components/Theme/Info";
import { useAuthorizedRequest } from "@/app/_providers/UserProvider";
import { Theme } from "@/entities/Theme";
import { themeService, ThemeListType } from "@/services/ThemeService";

import styles from "./index.module.css";

interface Props {
  type: ThemeListType;
  defaultThemes: Theme[];
  /** 다음 페이지 cursor. 마지막 페이지면 null */
  defaultCursor: string | null;
}

export const ThemeListWithInifiniteScorll = ({
  type,
  defaultThemes,
  defaultCursor,
}: Props) => {
  const [themes, setThemes] = useState<Theme[]>(defaultThemes);
  const [cursor, setCursor] = useState<string | null>(defaultCursor);
  const isLoading = useRef(false);

  const request = useAuthorizedRequest();
  const { ref, inView } = useInView();

  const loadThemes = useCallback(async () => {
    if (cursor === null || isLoading.current) return;

    isLoading.current = true;
    try {
      const page = await request((credentials) =>
        themeService.getThemes(type, cursor, credentials)
      );

      setThemes((prev) => [...prev, ...page.content]);
      setCursor(page.cursor);
    } catch {
      // 실패하면 더 불러오지 않는다
      setCursor(null);
    } finally {
      isLoading.current = false;
    }
  }, [cursor, type, request]);

  useEffect(() => {
    if (inView) loadThemes();
  }, [inView, loadThemes]);

  return (
    <>
      <div className={styles.wrapper}>
        {themes.map((theme) => {
          return (
            <ThemeInfo key={theme.publishInfo?.publicationId} theme={theme} />
          );
        })}
      </div>
      <div ref={ref} />
    </>
  );
};
