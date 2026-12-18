import siteContent from "./generated/site-content.json";
import type { BlogPost, SiteContent } from "./content-types";
import { AboutPage, NotFoundPage, PostPage } from "./components/content-page";
import { HomePage } from "./components/home-page";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { sitePath } from "./lib/site";

const content: SiteContent = siteContent;

export interface AppProps {
  initialPath?: string;
}

export function resolvePage(
  pathname: string,
): BlogPost | "home" | "about" | "not-found" {
  const path = sitePath(pathname);

  if (path === "/") {
    return "home";
  }
  if (path === "/about/") {
    return "about";
  }
  return content.posts.find((post) => post.url === path) ?? "not-found";
}

export function App({ initialPath = "/" }: AppProps) {
  const page = resolvePage(initialPath);

  return (
    <div
      id="top"
      className="min-h-screen bg-paper text-ink antialiased dark:bg-[#0a0a0a] dark:text-[#fafafa]"
    >
      <a
        className="fixed left-3 top-3 z-50 -translate-y-24 rounded-lg bg-ink px-4 py-3 text-sm font-semibold text-paper transition-transform focus:translate-y-0 dark:bg-[#fafafa] dark:text-[#0a0a0a]"
        href="#main-content"
      >
        Skip to main content
      </a>
      <SiteHeader title={content.title} currentPath={initialPath} />
      <main id="main-content">
        {page === "home" ? (
          <HomePage content={content} />
        ) : page === "about" ? (
          <AboutPage content={content} />
        ) : page === "not-found" ? (
          <NotFoundPage />
        ) : (
          <PostPage post={page} posts={content.posts} author={content.author} />
        )}
      </main>
      <SiteFooter author={content.author} year={content.year} />
    </div>
  );
}
