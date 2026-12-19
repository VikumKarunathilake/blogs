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
    <header className="mx-auto flex min-h-20 w-[calc(100%-3rem)] max-w-[1120px] items-center justify-between border-b border-border max-md:w-[calc(100%-2rem)] max-sm:w-[calc(100%-1.5rem)]">
      <a
        className="inline-flex items-center gap-[0.7rem] font-bold"
        href={siteHref("/")}
        aria-label={`${title} — Home`}
      >
        <Avatar
          size="lg"
          className="outline outline-1 outline-offset-2 outline-border transition-transform duration-[180ms] hover:scale-[1.04]"
        >
          <AvatarImage
            src="https://github.com/VikumKarunathilake.png?size=96"
            alt=""
          />
          <AvatarFallback>VK</AvatarFallback>
        </Avatar>
        <span className="text-[0.94rem] tracking-[-0.025em] max-sm:text-[0.76rem]">
          {title}
        </span>
      </a>
      <nav
        className="flex items-center gap-[0.45rem] max-sm:gap-1"
        aria-label="Primary navigation"
      >
        <a
          href={siteHref("/")}
          className="rounded-md px-[0.65rem] py-2 text-[0.85rem] text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:text-foreground max-sm:px-2 max-sm:text-[0.76rem]"
          aria-current={activePath === "/" ? "page" : undefined}
        >
          Notes
        </a>
        <a
          href={siteHref("/about/")}
          className="rounded-md px-[0.65rem] py-2 text-[0.85rem] text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:text-foreground max-sm:px-2 max-sm:text-[0.76rem]"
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
          className="grid size-8 place-items-center rounded-md [&_svg]:size-4 max-sm:size-7"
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
