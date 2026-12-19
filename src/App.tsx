import siteContent from "./generated/site-content.json";
import type { BlogPost, SiteContent } from "./content-types";
import { AboutPage, NotFoundPage, PostPage } from "./components/content-page";
import { HomePage } from "./components/home-page";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { ThemeProvider } from "./components/theme-provider";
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
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      <div id="top" className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="absolute left-4 top-[-4rem] z-10 px-4 py-[0.7rem] bg-primary text-primary-foreground focus:top-4"
        >
          Skip to main content
        </a>
        <SiteHeader title={content.title} currentPath={initialPath} />
        <main id="main-content" className="flex-1">
          {page === "home" ? (
            <HomePage content={content} />
          ) : page === "about" ? (
            <AboutPage content={content} />
          ) : page === "not-found" ? (
            <NotFoundPage />
          ) : (
            <PostPage
              post={page}
              posts={content.posts}
              author={content.author}
            />
          )}
        </main>
        <SiteFooter author={content.author} year={content.year} />
      </div>
    </ThemeProvider>
  );
}
