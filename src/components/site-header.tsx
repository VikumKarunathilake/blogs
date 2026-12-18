import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { siteHref, sitePath } from "../lib/site";
import { Button } from "./ui/button";
import { cn } from "../lib/utils";

export function SiteHeader({
  title,
  currentPath,
}: {
  title: string;
  currentPath: string;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const activePath = sitePath(currentPath);

  function toggleTheme() {
    const root = document.documentElement;
    const isDark = root.classList.toggle("dark");
    window.localStorage.setItem("theme", isDark ? "dark" : "light");
  }

  return (
    <header className="sticky top-0 z-20 border-b border-transparent bg-paper/90 backdrop-blur-xl dark:bg-[#0a0a0a]/90">
      <div className="mx-auto flex h-[76px] w-[calc(100%-48px)] max-w-[1120px] items-center justify-between max-md:h-[68px] max-md:w-[calc(100%-32px)]">
        <a
          className="inline-flex items-center gap-[11px] font-bold no-underline"
          href={siteHref("/")}
          aria-label={`${title} — Home`}
        >
          <img
            className="size-[38px] rounded-full border border-[#e4e4e7] object-cover dark:border-[#27272a]"
            src="https://github.com/VikumKarunathilake.png?size=96"
            alt=""
            loading="lazy"
          />
          <span>{title}</span>
        </a>

        <Button
          className="md:hidden"
          variant="outline"
          size="icon"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <X aria-hidden="true" size={18} />
          ) : (
            <Menu aria-hidden="true" size={18} />
          )}
        </Button>

        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className={cn(
            "absolute left-4 right-4 top-[68px] gap-1 rounded-xl border border-[#e4e4e7] bg-white p-3 shadow-lg md:static md:flex md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0 md:shadow-none dark:border-[#27272a] dark:bg-[#111111] dark:md:bg-transparent",
            menuOpen ? "grid" : "hidden",
          )}
        >
          <a
            className="rounded-md px-2.5 py-3 text-sm font-semibold text-[#71717a] no-underline hover:bg-[#f4f4f5] hover:text-ink dark:text-[#a1a1aa] dark:hover:bg-[#18181b] dark:hover:text-[#fafafa]"
            href={siteHref("/")}
            aria-current={activePath === "/" ? "page" : undefined}
          >
            Writing
          </a>
          <a
            className="rounded-md px-2.5 py-3 text-sm font-semibold text-[#71717a] no-underline hover:bg-[#f4f4f5] hover:text-ink dark:text-[#a1a1aa] dark:hover:bg-[#18181b] dark:hover:text-[#fafafa]"
            href={siteHref("/about/")}
            aria-current={activePath === "/about/" ? "page" : undefined}
          >
            About
          </a>
          <Button
            variant="outline"
            size="icon"
            type="button"
            aria-label="Toggle color theme"
            onClick={toggleTheme}
          >
            <Sun className="hidden dark:block" aria-hidden="true" size={16} />
            <Moon className="dark:hidden" aria-hidden="true" size={16} />
          </Button>
        </nav>
      </div>
    </header>
  );
}
