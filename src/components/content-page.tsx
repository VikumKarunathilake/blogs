import type { BlogPost, SiteContent } from "../content-types";
import { displayDate, siteHref } from "../lib/site";

export function AboutPage({ content }: { content: SiteContent }) {
  return (
    <article className="py-[82px] pb-[110px] max-md:py-[58px] max-md:pb-[80px]">
      <div className="mx-auto w-[calc(100%-48px)] max-w-[720px] max-md:w-[calc(100%-32px)]">
        <header className="pb-[54px]">
          <p className="mb-[18px] text-xs font-bold uppercase tracking-[0.14em] text-accent dark:text-[#e4e4e7]">
            Vikum's Blog
          </p>
          <h1 className="m-0 text-balance text-[clamp(48px,8vw,78px)] leading-[0.98] max-md:text-[48px]">
            {content.aboutTitle}
          </h1>
          {content.aboutDate && (
            <time
              className="mt-6 block text-sm text-[#71717a] dark:text-[#a1a1aa]"
              dateTime={content.aboutDate}
            >
              {displayDate(content.aboutDate)}
            </time>
          )}
        </header>
        <div
          className="mb-[100px] mt-[58px] text-[21px] leading-[1.75] max-md:mt-[42px] max-md:mb-[72px] max-md:text-[19px] [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4 dark:[&_a]:text-[#e4e4e7] [&_blockquote]:my-9 [&_blockquote]:border-l-[3px] [&_blockquote]:border-accent [&_blockquote]:py-2 [&_blockquote]:pl-7 [&_blockquote]:text-[#71717a] dark:[&_blockquote]:border-[#e4e4e7] dark:[&_blockquote]:text-[#a1a1aa] [&_code]:rounded-[5px] [&_code]:bg-[#f4f4f5] [&_code]:px-[6px] [&_code]:py-[3px] [&_code]:font-mono [&_code]:text-[0.82em] dark:[&_code]:bg-[#18181b] [&_h2]:mb-[14px] [&_h2]:mt-[42px] [&_h2]:text-[38px] [&_h2]:leading-[1.15] [&_h3]:mb-[14px] [&_h3]:mt-[42px] [&_h3]:text-[29px] [&_h3]:leading-[1.15] [&_li]:mb-2 [&_ol]:pl-6 [&_p]:mb-6 [&_p]:text-pretty [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-[#f4f4f5] [&_pre]:p-5 dark:[&_pre]:bg-[#18181b] [&_pre_code]:p-0 [&_ul]:pl-6"
          dangerouslySetInnerHTML={{ __html: content.aboutHtml }}
        />
      </div>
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
      className="mb-[100px] mt-12 grid grid-cols-2 gap-4 border-t border-[#e4e4e7] pt-6 max-md:grid-cols-1 dark:border-[#27272a]"
      aria-label="Post navigation"
    >
      {older && (
        <a
          className="flex flex-col gap-2 font-bold no-underline"
          href={siteHref(older.url)}
        >
          <span className="text-xs uppercase tracking-[0.08em] text-[#71717a] dark:text-[#a1a1aa]">
            Older
          </span>
          {older.title}
        </a>
      )}
      {newer && (
        <a
          className="col-start-2 flex flex-col gap-2 text-right font-bold no-underline max-md:col-start-1 max-md:text-left"
          href={siteHref(newer.url)}
        >
          <span className="text-xs uppercase tracking-[0.08em] text-[#71717a] dark:text-[#a1a1aa]">
            Newer
          </span>
          {newer.title}
        </a>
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
    <article>
      <header className="border-b border-[#e4e4e7] bg-paper pb-[54px] pt-[62px] max-md:pt-[42px] dark:border-[#27272a] dark:bg-[#0a0a0a]">
        <div className="mx-auto w-[calc(100%-48px)] max-w-[720px] max-md:w-[calc(100%-32px)]">
          <a
            className="mb-[52px] inline-flex gap-2 text-[13px] font-semibold text-[#71717a] no-underline hover:text-ink max-md:mb-[38px] dark:text-[#a1a1aa] dark:hover:text-[#fafafa]"
            href={siteHref("/")}
          >
            <span aria-hidden="true">&larr;</span> All writing
          </a>
          {post.categories.length > 0 && (
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-accent dark:text-[#e4e4e7]">
              {post.categories.join(" · ")}
            </p>
          )}
          <h1 className="m-0 text-balance text-[clamp(48px,8vw,78px)] leading-[0.98] max-md:text-[48px]">
            {post.title}
          </h1>
          <div className="mt-6 flex gap-2 text-sm text-[#71717a] dark:text-[#a1a1aa]">
            <span>{author}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.date}>{displayDate(post.date)}</time>
          </div>
        </div>
      </header>

      <div className="mx-auto w-[calc(100%-48px)] max-w-[720px] max-md:w-[calc(100%-32px)]">
        <div
          className="my-[58px] mb-[100px] text-[21px] leading-[1.75] max-md:my-[42px] max-md:mb-[72px] max-md:text-[19px] [&_a]:text-accent [&_a]:underline [&_a]:decoration-from-font [&_a]:underline-offset-4 dark:[&_a]:text-[#e4e4e7] [&_blockquote]:my-9 [&_blockquote]:border-l-[3px] [&_blockquote]:border-accent [&_blockquote]:py-2 [&_blockquote]:pl-7 [&_blockquote]:text-[#71717a] dark:[&_blockquote]:border-[#e4e4e7] dark:[&_blockquote]:text-[#a1a1aa] [&_code]:rounded-[5px] [&_code]:bg-[#f4f4f5] [&_code]:px-[6px] [&_code]:py-[3px] [&_code]:font-mono [&_code]:text-[0.82em] dark:[&_code]:bg-[#18181b] [&_h2]:mb-[14px] [&_h2]:mt-[42px] [&_h2]:text-[38px] [&_h2]:leading-[1.15] [&_h3]:mb-[14px] [&_h3]:mt-[42px] [&_h3]:text-[29px] [&_h3]:leading-[1.15] [&_li]:mb-2 [&_ol]:pl-6 [&_p]:mb-6 [&_p]:text-pretty [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-[#f4f4f5] [&_pre]:p-5 dark:[&_pre]:bg-[#18181b] [&_pre_code]:p-0 [&_ul]:pl-6"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />
        <PostNavigation currentPost={post} posts={posts} />
      </div>
    </article>
  );
}

export function NotFoundPage() {
  return (
    <section className="py-[82px] pb-[110px] max-md:py-[58px] max-md:pb-[80px]">
      <div className="mx-auto w-[calc(100%-48px)] max-w-[720px] max-md:w-[calc(100%-32px)]">
        <header className="pb-[54px]">
          <p className="mb-[18px] text-xs font-bold uppercase tracking-[0.14em] text-accent dark:text-[#e4e4e7]">
            404 · Page not found
          </p>
          <h1 className="m-0 text-balance text-[clamp(48px,8vw,78px)] leading-[0.98] max-md:text-[48px]">
            This page wandered off.
          </h1>
        </header>
        <p className="mb-[100px] mt-[58px] text-[21px] leading-[1.75] text-pretty max-md:mt-[42px] max-md:mb-[72px] max-md:text-[19px]">
          The address may be incorrect, or the article may have moved.{" "}
          <a
            className="text-accent underline underline-offset-4 dark:text-[#e4e4e7]"
            href={siteHref("/")}
          >
            Return to all writing →
          </a>
        </p>
      </div>
    </section>
  );
}
