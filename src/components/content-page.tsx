import type { BlogPost, SiteContent } from "@/content-types";
import { displayDate, siteHref } from "@/lib/site";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function AboutPage({ content }: { content: SiteContent }) {
  return (
    <article className="page-shell prose-page about-page">
      <header className="article-header">
        <p className="eyebrow">The person behind the notes</p>
        <h1>{content.aboutTitle}</h1>
        {content.aboutDate && (
          <time dateTime={content.aboutDate}>
            {displayDate(content.aboutDate)}
          </time>
        )}
      </header>
      <div
        className="prose-content"
        dangerouslySetInnerHTML={{ __html: content.aboutHtml }}
      />
    </article>
  );
}

function PostNavigation({
  currentPost,
  posts,
}: {
  currentPost: BlogPost;
  posts: BlogPost[];
}) {
  const index = posts.findIndex((post) => post.url === currentPost.url);
  const newer = index > 0 ? posts[index - 1] : undefined;
  const older = index >= 0 ? posts[index + 1] : undefined;
  return (
    <nav className="post-navigation" aria-label="Post navigation">
      {older && (
        <Button render={<a href={siteHref(older.url)} />} variant="outline">
          <ArrowLeft data-icon="inline-start" />
          Older note
        </Button>
      )}
      {newer && (
        <Button render={<a href={siteHref(newer.url)} />} variant="outline">
          Newer note
          <ArrowRight data-icon="inline-end" />
        </Button>
      )}
    </nav>
  );
}

export function PostPage({
  post,
  posts,
  author,
}: {
  post: BlogPost;
  posts: BlogPost[];
  author: string;
}) {
  return (
    <article className="page-shell prose-page post-page">
      <header className="article-header">
        <p>
          <a className="back-link" href={siteHref("/")}>
            <ArrowLeft aria-hidden="true" /> All writing
          </a>
        </p>
        {post.categories.length > 0 && (
          <p>
            <Badge variant="secondary">{post.categories.join(" · ")}</Badge>
          </p>
        )}
        <h1>{post.title}</h1>
        <p>
          {author} · <time dateTime={post.date}>{displayDate(post.date)}</time>
        </p>
      </header>
      <div
        className="prose-content"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />
      <PostNavigation currentPost={post} posts={posts} />
    </article>
  );
}

export function NotFoundPage() {
  return (
    <section className="page-shell not-found-page">
      <h1>404 · Page not found</h1>
      <p>This page wandered off.</p>
      <p>
        The address may be incorrect, or the article may have moved.{" "}
        <a href={siteHref("/")}>Return to all writing</a>
      </p>
    </section>
  );
}
