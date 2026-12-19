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
      <div id="top">
        <a href="#main-content">Skip to main content</a>
        <SiteHeader title={content.title} currentPath={initialPath} />
        <main id="main-content">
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
