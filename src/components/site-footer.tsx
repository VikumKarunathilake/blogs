import { ArrowUp } from "lucide-react";

export function SiteFooter({ author, year }: { author: string; year: number }) {
  return (
    <footer className="site-footer">
      <p>
        <span>© {year}</span> {author}
      </p>
      <a href="#top">
        Back to top <ArrowUp aria-hidden="true" />
      </a>
    </footer>
  );
}
