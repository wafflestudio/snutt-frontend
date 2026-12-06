"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

import { BottomSheet } from "@/app/_components/BottomSheet";
import { ThemeDetail } from "@/app/_pages/BottomSheet/ThemeDetail";

import { useModalStore } from "@/app/_providers/ModalProvider";
import { useThemeStore } from "@/app/_providers/ThemeProvider";
import {
  useAuthorizedRequest,
  useUserStore,
} from "@/app/_providers/UserProvider";

import { themeService } from "@/services/ThemeService";

import { getErrorMessage } from "@/entities/Error";

export default function MainBottomSheet() {
  const router = useRouter();
  const pathname = usePathname();

  const [isAnonymous, setIsAnonymous] = useState<boolean>(false);
  const [publishName, setPublishName] = useState<string>("");

  const { theme, setTheme } = useThemeStore((state) => state);
  const user = useUserStore((state) => state.user);
  const request = useAuthorizedRequest();
  const { setModal } = useModalStore((state) => state);

  const isPublished = !!theme?.publishInfo;
  const isMyTheme = !!user && theme?.publishInfo?.authorId === user.id;

  useEffect(() => {
    setPublishName(theme?.name || "");
    document.body.style["overflow"] = !!theme ? "hidden" : "scroll";
  }, [theme]);

  const updatePublishName = (publishName: string) => {
    setPublishName(publishName);
  };

  useEffect(() => {
    setTheme(null);
  }, [pathname, setTheme]);

  const updateIsAnonymous = () => {
    setIsAnonymous((current) => !current);
  };

  const unpublishTheme = async () => {
    const publicationId = theme?.publishInfo?.publicationId;
    if (publicationId === undefined) return;

    setModal({
      isOpen: true,
      type: "CONFIRM",
      description: `'${publishName}' 테마를\n내리시겠습니까?`,
      onConfirm: async () => {
        try {
          await request((credentials) =>
            themeService.unpublishTheme(publicationId, credentials)
          );
          setModal({
            isOpen: true,
            type: "ALERT",
            description: "테마 내리기가 완료되었습니다",
            onConfirm: () => {
              router.refresh();
              setTheme(null);
            },
          });
        } catch (e) {
          setModal({
            isOpen: true,
            type: "ALERT",
            description: getErrorMessage(e),
          });
        }
      },
    });
  };

  const publishTheme = async () => {
    const themeId = theme?.themeId;
    if (themeId === undefined) return;

    setModal({
      isOpen: true,
      type: "CONFIRM",
      description: `'${publishName}' 테마를\n등록하시겠습니까?`,
      onConfirm: async () => {
        try {
          await request((credentials) =>
            themeService.publishTheme(
              themeId,
              publishName,
              isAnonymous,
              credentials
            )
          );
          setModal({
            isOpen: true,
            type: "ALERT",
            description: "테마 등록이 완료되었습니다",
            onConfirm: () => {
              router.refresh();
              setTheme(null);
            },
          });
        } catch (e) {
          setModal({
            isOpen: true,
            type: "ALERT",
            description: getErrorMessage(e),
          });
        }
      },
    });
  };

  const downloadTheme = async () => {
    const publicationId = theme?.publishInfo?.publicationId;
    if (publicationId === undefined) return;

    setModal({
      isOpen: true,
      type: "CONFIRM",
      description: `해당 테마를 다운로드 하시겠습니까?`,
      onConfirm: async () => {
        try {
          await request((credentials) =>
            themeService.downloadTheme(publicationId, credentials)
          );
          setModal({
            isOpen: true,
            type: "ALERT",
            description: "테마 다운로드가 완료되었습니다",
            onConfirm: () => {
              router.refresh();
              setTheme(null);
            },
          });
        } catch (e) {
          setModal({
            isOpen: true,
            type: "ALERT",
            description: getErrorMessage(e),
          });
        }
      },
    });
  };

  const getBottomSheetProps = () => {
    // TODO: bottomSheet 관리 형식 수정
    const isMyPage = pathname === "/my";

    if (isMyPage) {
      if (isPublished) {
        return {
          title: "내가 올린 테마",
          confirmText: "내리기",
          type: "WARN",
          onConfirm: () => unpublishTheme(),
        };
      }

      return {
        title: "내 테마 올리기",
        confirmText: "등록",
        onConfirm: () => publishTheme(),
      };
    }

    return {
      title: "테마 다운로드",
      confirmText: isMyTheme ? "" : "담기",
      onConfirm: isMyTheme ? undefined : () => downloadTheme(),
    };
  };

  return (
    <>
      <BottomSheet
        isOpen={!!theme}
        onCancel={() => setTheme(null)}
        {...getBottomSheetProps()}
      >
        {theme && (
          <ThemeDetail
            theme={theme}
            publishName={publishName || theme.name}
            isAnonymous={isAnonymous}
            isPublished={isPublished}
            updatePublishName={updatePublishName}
            updateIsAnonymous={updateIsAnonymous}
          />
        )}
      </BottomSheet>
    </>
  );
}
