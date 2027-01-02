import { themeService, ThemeListType } from "@/services/ThemeService";
import { cookieService } from "@/services/CookieService";

import { MainHeader } from "@/app/_pages/Main/Header/MainHeader";
import { ThemeListWithInifiniteScorll } from "@/app/_components/Theme/List/ThemeListWithInfiniteScroll";
import { Back } from "@/app/_components/Common/Back";
import { withSession } from "@/app/_components/Session/withSession";

import styles from "./index.module.css";

interface Props {
  type: ThemeListType;
}

export const ThemeListPage = async ({ type }: Props) => {
  const credentials = cookieService.getCredentials();

  return (
    <>
      <MainHeader menu="DOWNLOAD" />
      <section className={styles.main}>
        <Back className={styles.prev} />
        <div className={styles.themes}>
          {await withSession(async () => {
            const { content: themes, cursor } = await themeService.getThemes(
              type,
              undefined,
              credentials
            );

            return (
              <ThemeListWithInifiniteScorll
                type={type}
                defaultThemes={themes}
                defaultCursor={cursor}
              />
            );
          })}
        </div>
      </section>
    </>
  );
};
