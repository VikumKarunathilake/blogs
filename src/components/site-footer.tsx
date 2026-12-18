import { ArrowUp } from "lucide-react";
import { siteHref } from "../lib/site";

export function SiteFooter({ author, year }: { author: string; year: number }) {
  return (
    <footer className="border-t border-[#e4e4e7] dark:border-[#27272a]">
      <div className="mx-auto flex h-[110px] w-[calc(100%-48px)] max-w-[1120px] items-center justify-between text-[13px] text-[#71717a] max-md:h-[90px] max-md:w-[calc(100%-32px)] dark:text-[#a1a1aa]">
        <p>
          © {year} {author}
        </p>
        <a
          className="inline-flex items-center gap-1 no-underline hover:text-ink dark:hover:text-[#fafafa]"
          href="#top"
        >
          Back to top <ArrowUp aria-hidden="true" size={14} />
        </a>
      </div>
    </footer>
  );
}
