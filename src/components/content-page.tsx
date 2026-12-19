import type { BlogPost, SiteContent } from "@/content-types";
import { displayDate, siteHref } from "@/lib/site";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function AboutPage({ content }: { content: SiteContent }) {
  return (
    <article className="mx-auto max-w-[760px] w-[calc(100%-3rem)] py-12 max-md:w-[calc(100%-2rem)] max-sm:w-[calc(100%-1.5rem)] max-sm:py-11">
      <header className="pb-5 border-b border-border [&>p:first-child]:mt-0 [&_[time]]:text-[0.8rem] [&_[time]]:text-muted-foreground">
        <p className="mb-4 flex items-center gap-[0.55rem] text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
          The person behind the notes
        </p>
        <h1 className="mt-[0.7rem] mb-4 text-[clamp(2.4rem,6vw,4rem)] leading-[1.1] tracking-[-0.065em]">
          {content.aboutTitle}
        </h1>
        {content.aboutDate && (
          <time
            dateTime={content.aboutDate}
            className="text-[0.8rem] text-muted-foreground"
          >
            {displayDate(content.aboutDate)}
          </time>
        )}
      </header>
      <div
        className="markdown-content pt-5 text-[0.94rem] leading-[1.9] text-foreground [&>:first-child]:mt-0 [&_h2]:mt-6 [&_h2]:mb-2 [&_h2]:text-2xl [&_h2]:leading-[1.3] [&_h2]:tracking-[-0.045em] [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-[1.2rem] [&_h3]:leading-[1.3] [&_h3]:tracking-[-0.045em] [&_p]:mb-4 [&_a]:underline [&_a]:underline-offset-[3px] [&_ul]:pl-[1.3rem] [&_ol]:pl-[1.3rem] [&_li]:mt-[0.4rem] [&_li]:mb-[0.4rem] [&_blockquote]:mx-0 [&_blockquote]:border-l-2 [&_blockquote]:border-foreground [&_blockquote]:pl-4 [&_blockquote]:text-muted-foreground [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:border [&_pre]:border-border [&_pre]:bg-muted [&_pre]:p-4 [&_pre]:text-[0.8rem] [&_pre]:leading-[1.7] [&_code]:rounded-sm [&_code]:bg-muted [&_code]:px-[0.3rem] [&_code]:py-[0.1rem] [&_code]:text-[0.85em] [&_pre_code]:p-0 [&_pre_code]:bg-transparent [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-lg"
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
    <nav
      className="mt-8 flex justify-between gap-4 border-t border-border pt-4 max-sm:flex-wrap"
      aria-label="Post navigation"
    >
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
    <article className="mx-auto max-w-[760px] w-[calc(100%-3rem)] py-12 max-md:w-[calc(100%-2rem)] max-sm:w-[calc(100%-1.5rem)] max-sm:py-11">
      <header className="pb-5 border-b border-border [&>p:first-child]:mt-0 [&>p:first-child]:mb-3 [&>p:nth-child(2)]:mb-3 [&>p:nth-child(2)]:mt-0 [&>p:last-child]:mt-3 [&>p:last-child]:mb-0 [&>p:last-child]:text-[0.8rem] [&>p:last-child]:text-muted-foreground [&_time]:text-muted-foreground">
        <p>
          <a
            className="inline-flex items-center gap-[0.4rem] text-[0.78rem] text-muted-foreground [&_svg]:size-[14px]"
            href={siteHref("/")}
          >
            <ArrowLeft aria-hidden="true" /> All notes
          </a>
        </p>
        {post.categories.length > 0 && (
          <p>
            <Badge variant="secondary">{post.categories.join(" · ")}</Badge>
          </p>
        )}
        <h1 className="mt-1 mb-3 text-[clamp(2.4rem,6vw,4rem)] leading-[1.1] tracking-[-0.065em]">
          {post.title}
        </h1>
        <p>
          {author} · <time dateTime={post.date}>{displayDate(post.date)}</time>
        </p>
      </header>
      <div
        className="markdown-content pt-5 text-[0.94rem] leading-[1.9] text-foreground [&>:first-child]:mt-0 [&_h2]:mt-6 [&_h2]:mb-2 [&_h2]:text-2xl [&_h2]:leading-[1.3] [&_h2]:tracking-[-0.045em] [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-[1.2rem] [&_h3]:leading-[1.3] [&_h3]:tracking-[-0.045em] [&_p]:mb-4 [&_a]:underline [&_a]:underline-offset-[3px] [&_ul]:pl-[1.3rem] [&_ol]:pl-[1.3rem] [&_li]:mt-[0.4rem] [&_li]:mb-[0.4rem] [&_blockquote]:mx-0 [&_blockquote]:border-l-2 [&_blockquote]:border-foreground [&_blockquote]:pl-4 [&_blockquote]:text-muted-foreground [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:border [&_pre]:border-border [&_pre]:bg-muted [&_pre]:p-4 [&_pre]:text-[0.8rem] [&_pre]:leading-[1.7] [&_code]:rounded-sm [&_code]:bg-muted [&_code]:px-[0.3rem] [&_code]:py-[0.1rem] [&_code]:text-[0.85em] [&_pre_code]:p-0 [&_pre_code]:bg-transparent [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-lg"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />
      <PostNavigation currentPost={post} posts={posts} />
    </article>
  );
}

export function NotFoundPage() {
  return (
    <section className="mx-auto w-[calc(100%-3rem)] max-w-[960px] py-24 text-center max-md:w-[calc(100%-2rem)] max-sm:w-[calc(100%-1.5rem)]">
      <h1 className="mt-[0.7rem] mb-4 text-[clamp(2.4rem,6vw,4rem)] leading-[1.1] tracking-[-0.065em]">
        404 · Page not found
      </h1>
      <p className="leading-[1.8] text-muted-foreground">
        This page wandered off.
      </p>
      <p className="leading-[1.8] text-muted-foreground">
        The address may be incorrect, or the note may have moved.{" "}
        <a href={siteHref("/")} className="underline underline-offset-[3px]">
          Return to all notes
        </a>
      </p>
    </section>
  );
}
