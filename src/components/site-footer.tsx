import { ArrowUp } from "lucide-react";

export function SiteFooter({ author, year }: { author: string; year: number }) {
  return (
    <footer className="mx-auto mt-8 flex min-h-18 w-[calc(100%-3rem)] max-w-[1120px] items-center justify-between border-t border-border text-[0.72rem] text-muted-foreground max-md:w-[calc(100%-2rem)] max-sm:min-h-16 max-sm:w-[calc(100%-1.5rem)]">
      <p>
        <span className="text-foreground">© {year}</span> {author}
      </p>
      <a
        href="#top"
        className="flex items-center gap-[0.35rem] [&_svg]:size-3.5"
      >
        Back to top <ArrowUp aria-hidden="true" />
      </a>
    </footer>
  );
}
