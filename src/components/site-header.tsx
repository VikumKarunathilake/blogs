import { ModeToggle } from "@/components/mode-toggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { siteHref, sitePath } from "@/lib/site";
import { ArrowUpRight } from "lucide-react";

export function SiteHeader({
  title,
  currentPath,
}: {
  title: string;
  currentPath: string;
}) {
  const activePath = sitePath(currentPath);

  return (
    <header className="site-header">
      <a
        className="brand-lockup"
        href={siteHref("/")}
        aria-label={`${title} — Home`}
      >
        <Avatar size="lg" className="brand-avatar">
          <AvatarImage
            src="https://github.com/VikumKarunathilake.png?size=96"
            alt=""
          />
          <AvatarFallback>VK</AvatarFallback>
        </Avatar>
        <span className="brand-name">{title}</span>
      </a>
      <nav className="site-nav" aria-label="Primary navigation">
        <a
          href={siteHref("/")}
          aria-current={activePath === "/" ? "page" : undefined}
        >
          Writing
        </a>
        <a
          href={siteHref("/about/")}
          aria-current={activePath === "/about/" ? "page" : undefined}
        >
          About
        </a>
        <Button
          render={
            <a
              href="https://github.com/VikumKarunathilake"
              target="_blank"
              rel="noopener noreferrer"
            />
          }
          className="nav-arrow"
          variant="ghost"
          size="icon"
          aria-label="GitHub profile"
        >
          <ArrowUpRight aria-hidden="true" />
        </Button>
        <ModeToggle />
      </nav>
    </header>
  );
}
