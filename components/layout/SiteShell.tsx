"use client";

import { usePathname } from "next/navigation";
import { routeTheme } from "@/lib/route-theme";
import { cn } from "@/lib/utils";
import AmbientFilm from "./AmbientFilm";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

function sectionFor(path: string) {
  const area = path.split("/")[1];
  if (!area || area === "cinema") return "cover";
  if (area === "courses" && path !== "/courses") return "syllabus";
  if (["login", "signup", "forgot-password", "auth"].includes(area)) return "access";
  if (area === "privacy" || area === "terms") return "legal";
  return area;
}

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "/";
  const theme = routeTheme(pathname);
  const section = sectionFor(pathname);

  return (
    <div
      data-edition="coast"
      data-section={section}
      className={cn(
        "site-shell",
        theme === "light" ? "ops-theme-light" : "site-shell-dark",
      )}
    >
      <SiteHeader />
      <main className="site-main" id="main">
        {section === "access" && <div className="access-film"><AmbientFilm name="coast" /></div>}
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
