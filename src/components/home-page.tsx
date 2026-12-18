import { ArrowRight } from "lucide-react";
import type { BlogPost, SiteContent } from "../content-types";
import { displayDate, siteHref } from "../lib/site";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";

function PostCard({ post }: { post: BlogPost }) {
  return (
    <article>
      <Card className="group overflow-hidden transition duration-200 hover:-translate-y-1 hover:border-accent hover:shadow-lg dark:hover:border-[#e4e4e7]">
        <a
          className="flex min-h-[330px] flex-col p-8 no-underline max-md:min-h-[290px] max-md:p-[26px]"
          href={siteHref(post.url)}
          aria-label={`Read ${post.title}`}
        >
          <div className="flex items-center justify-between gap-4 text-xs text-[#71717a] dark:text-[#a1a1aa]">
            <time dateTime={post.date}>{displayDate(post.date)}</time>
            {post.categories[0] && (
              <Badge variant="outline">
                {post.categories[0].charAt(0).toUpperCase() +
                  post.categories[0].slice(1)}
              </Badge>
            )}
          </div>
          <h3 className="mt-[54px] text-balance font-serif text-[34px] leading-[1.05] max-md:mt-[42px] max-md:text-[30px]">
            {post.title}
          </h3>
          <p className="mt-3 text-pretty leading-[1.65] text-[#71717a] dark:text-[#a1a1aa]">
            {post.excerpt}
          </p>
          <span className="mt-auto inline-flex items-center gap-1 pt-7 text-sm font-bold text-accent dark:text-[#e4e4e7]">
            Read article
            <ArrowRight
              className="transition-transform group-hover:translate-x-1"
              aria-hidden="true"
              size={16}
            />
          </span>
        </a>
      </Card>
    </article>
  );
}

export function HomePage({ content }: { content: SiteContent }) {
  return (
    <>
      <section className="flex min-h-[430px] items-center border-b border-[#e4e4e7] bg-paper max-md:min-h-0 dark:border-[#27272a] dark:bg-[#0a0a0a]">
        <div className="mx-auto grid w-[calc(100%-48px)] max-w-[1120px] grid-cols-[minmax(0,2fr)_minmax(220px,1fr)] items-end gap-16 py-20 max-md:w-[calc(100%-32px)] max-md:grid-cols-1 max-md:gap-[38px] max-md:py-[58px]">
          <div>
            <p className="mb-[18px] text-xs font-bold uppercase tracking-[0.14em] text-accent dark:text-[#e4e4e7]">
              Software · Technology · Learning
            </p>
            <h1 className="m-0 max-w-[760px] text-balance font-serif text-[clamp(52px,7vw,82px)] leading-[0.98] max-md:text-[clamp(46px,15vw,64px)]">
              Ideas, lessons, and notes from the craft.
            </h1>
            <p className="mt-7 max-w-[590px] text-pretty text-lg leading-[1.7] text-[#71717a] max-md:text-base dark:text-[#a1a1aa]">
              {content.homeIntro}
            </p>
          </div>
          <div
            className="flex min-h-[150px] flex-col justify-between border-l border-[#e4e4e7] p-[22px] max-md:min-h-[110px] dark:border-[#27272a]"
            aria-label="Blog introduction"
          >
            <span className="text-[13px] text-[#71717a] dark:text-[#a1a1aa]">
              Latest thinking
            </span>
            <strong className="max-w-[180px] font-serif text-[25px] leading-[1.15]">
              One useful idea at a time.
            </strong>
          </div>
        </div>
      </section>

      <section
        className="py-[84px] pb-[100px] max-md:py-[58px] max-md:pb-[72px]"
        aria-labelledby="latest-writing"
      >
        <div className="mx-auto w-[calc(100%-48px)] max-w-[1120px] max-md:w-[calc(100%-32px)]">
          <div className="mb-7 flex items-baseline justify-between border-b border-[#e4e4e7] pb-4 dark:border-[#27272a]">
            <h2
              className="m-0 text-[19px] font-bold tracking-tight"
              id="latest-writing"
            >
              Latest writing
            </h2>
            <span className="text-[13px] text-[#71717a] dark:text-[#a1a1aa]">
              {content.posts.length}{" "}
              {content.posts.length === 1 ? "post" : "posts"}
            </span>
          </div>

          {content.posts.length > 0 ? (
            <div className="grid grid-cols-2 gap-5 max-md:grid-cols-1">
              {content.posts.map((post) => (
                <PostCard key={post.url} post={post} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-[#e4e4e7] p-[60px] text-center dark:border-[#27272a]">
              <h3 className="mb-2 mt-0">New notes are on the way.</h3>
              <p className="m-0 text-[#71717a] dark:text-[#a1a1aa]">
                Check back soon for fresh writing.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
