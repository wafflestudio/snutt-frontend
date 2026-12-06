import { themeService } from "@/services/ThemeService";
import { cookieService } from "@/services/CookieService";

import { withSession } from "@/app/_components/Session/withSession";

import { ThemeListPreview } from "./ThemeListPreview";

export const ThemeDownload = () =>
  withSession(async () => {
    const credentials = cookieService.getCredentials();

    const [{ content: bestThemes }, { content: friendsThemes }] =
      await Promise.all([
        themeService.getThemes("BEST", undefined, credentials),
        themeService.getThemes("FRIENDS", undefined, credentials),
      ]);

    return (
      <>
        <ThemeListPreview title="Best" type="BEST" themes={bestThemes} />
        <ThemeListPreview
          title="친구가 쓰고있어요"
          type="FRIENDS"
          themes={friendsThemes}
        />
      </>
    );
  });
