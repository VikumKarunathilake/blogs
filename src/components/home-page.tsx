import { ArrowDownRight, ArrowRight } from "lucide-react";
import type { BlogPost, SiteContent } from "@/content-types";
import { displayDate, siteHref } from "@/lib/site";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function PostCard({ post, index }: { post: BlogPost; index: number }) {
  return (
    <Card className="min-h-0 shadow-none transition-[border-color,box-shadow,transform] duration-[180ms] hover:-translate-y-0.5 hover:border-foreground hover:shadow-md">
      <CardHeader>
        <div className="flex flex-wrap items-center gap-[0.65rem] text-[0.7rem] text-muted-foreground [&_[data-slot=badge]]:text-[0.62rem]">
          <span className="font-bold text-foreground">
            {String(index + 1).padStart(2, "0")}
          </span>
          <time dateTime={post.date}>{displayDate(post.date)}</time>
          {post.categories[0] && (
            <Badge variant="secondary">{post.categories[0]}</Badge>
          )}
        </div>
        <CardTitle className="mt-[0.45rem] text-[1.2rem] leading-[1.3] tracking-[-0.04em]">
          <a
            className="hover:underline hover:underline-offset-[0.15em]"
            href={siteHref(post.url)}
          >
            {post.title}
          </a>
        </CardTitle>
        <CardDescription className="mt-[0.3rem] leading-[1.65]">
          {post.excerpt}
        </CardDescription>
      </CardHeader>
      <CardFooter className="justify-start rounded-none border-0 bg-transparent p-[0.65rem_1rem]">
        <a
          href={siteHref(post.url)}
          aria-label={`Read ${post.title}`}
          className="inline-flex items-center gap-[0.45rem] text-[0.82rem] text-foreground [&_svg]:size-[15px]"
        >
          Read note <ArrowRight aria-hidden="true" />
        </a>
      </CardFooter>
    </Card>
  );
}

export function HomePage({ content }: { content: SiteContent }) {
  const [featured, ...posts] = content.posts;

  return (
    <div className="mx-auto w-[calc(100%-3rem)] max-w-[960px] pt-12 max-md:w-[calc(100%-2rem)] max-sm:w-[calc(100%-1.5rem)] max-sm:pt-6">
      <section
        className="relative grid min-h-[385px] grid-cols-[1.15fr_0.85fr] items-center gap-12 border-b border-border pt-10 pb-16 max-md:min-h-0 max-md:grid-cols-1 max-md:gap-8 max-md:pt-10 max-md:pb-12 max-sm:pt-8"
        aria-label="Introduction"
      >
        <div>
          <h1 className="max-w-[640px] my-5 text-[clamp(2.7rem,6vw,5rem)] leading-[1.08] tracking-[-0.07em] max-md:max-w-[570px] max-md:text-[clamp(2.8rem,11vw,4.7rem)] max-sm:text-[clamp(2.55rem,13vw,3.7rem)]">
            Thoughts worth{" "}
            <span className="underline decoration-primary decoration-2 underline-offset-[0.12em]">
              remembering.
            </span>
          </h1>
          <p className="max-w-[520px] text-[0.95rem] leading-[1.8] text-muted-foreground max-sm:text-[0.88rem]">
            {content.homeIntro}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-5 max-sm:flex-col max-sm:items-start max-sm:gap-4">
            <Button render={<a href="#latest-writing" />} size="lg">
              Explore the notes <ArrowDownRight data-icon="inline-end" />
            </Button>
            <a
              className="inline-flex items-center gap-[0.45rem] text-[0.82rem] [&_svg]:size-[15px]"
              href={siteHref("/about/")}
            >
              A little about me <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section
        className="pt-14 pb-6 max-md:pt-11"
        id="latest-writing"
        aria-labelledby="latest-heading"
      >
        <div className="mb-6 flex items-end justify-between max-sm:flex-col max-sm:items-start max-sm:gap-[0.6rem]">
          <div>
            <p className="mb-[0.6rem] flex items-center gap-[0.55rem] text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              From the notebook
            </p>
            <h2
              id="latest-heading"
              className="m-0 text-[clamp(1.8rem,4vw,2.5rem)] tracking-[-0.06em]"
            >
              Latest notes<span className="text-primary">.</span>
            </h2>
          </div>
          <p className="m-0 text-[0.7rem] uppercase text-muted-foreground">
            {String(content.posts.length).padStart(2, "0")}{" "}
            {content.posts.length === 1 ? "entry" : "entries"}
          </p>
        </div>
        {featured ? (
          <div className="grid grid-cols-[1.1fr_0.9fr] gap-4 max-md:grid-cols-1">
            <Card className="relative min-h-[300px] justify-between border border-primary/20 bg-primary text-primary-foreground shadow-sm max-md:min-h-[275px] max-sm:min-h-[285px]">
              <CardHeader>
                <div className="flex flex-wrap items-center gap-[0.65rem] text-[0.7rem] text-primary-foreground [&_[data-slot=badge]]:border-primary-foreground [&_[data-slot=badge]]:bg-transparent [&_[data-slot=badge]]:text-primary-foreground">
                  <Badge>Featured note</Badge>
                  <time dateTime={featured.date}>
                    {displayDate(featured.date)}
                  </time>
                </div>
                <CardTitle className="relative z-10 mt-[1.1rem] max-w-[460px] text-[clamp(1.8rem,3.5vw,2.6rem)] leading-[1.15] tracking-[-0.055em]">
                  <a
                    className="hover:underline hover:underline-offset-[0.15em]"
                    href={siteHref(featured.url)}
                  >
                    {featured.title}
                  </a>
                </CardTitle>
                <CardDescription className="relative z-10 mt-[0.6rem] max-w-[410px] leading-[1.7] text-primary-foreground">
                  {featured.excerpt}
                </CardDescription>
              </CardHeader>
              <CardContent className="relative z-10 flex items-center justify-between gap-4 max-sm:flex-col max-sm:items-start">
                {featured.categories[0] && (
                  <span className="text-[0.68rem]">
                    Filed under / {featured.categories[0]}
                  </span>
                )}
                <Button
                  render={<a href={siteHref(featured.url)} />}
                  variant="outline"
                >
                  Read the note <ArrowRight data-icon="inline-end" />
                </Button>
              </CardContent>
              <div
                className="pointer-events-none absolute right-4 bottom-8 text-[9rem] font-bold leading-[0.8] text-primary-foreground opacity-10 max-sm:right-[0.6rem] max-sm:bottom-12 max-sm:text-[7rem]"
                aria-hidden="true"
              >
                01
              </div>
            </Card>
            <div className="flex flex-col gap-4 max-md:grid max-md:grid-cols-2 max-md:gap-4 max-sm:grid-cols-1">
              {posts.length > 0 ? (
                posts.map((post, index) => (
                  <PostCard key={post.url} post={post} index={index + 1} />
                ))
              ) : (
                <Card className="justify-center border border-dashed shadow-none">
                  <CardHeader>
                    <Badge variant="secondary">Up next</Badge>
                    <CardTitle className="my-2 text-[1.4rem]">
                      More notes are taking shape.
                    </CardTitle>
                    <CardDescription className="leading-[1.7]">
                      New ideas will find their way here soon. Until then,
                      explore the first entry.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="mt-[1.2rem]">
                    <a
                      className="inline-flex items-center gap-[0.45rem] text-[0.82rem] [&_svg]:size-[15px]"
                      href={siteHref(featured.url)}
                    >
                      Start reading <ArrowRight aria-hidden="true" />
                    </a>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        ) : (
          <Card className="border border-dashed shadow-none">
            <CardHeader>
              <CardTitle>The notebook is open.</CardTitle>
              <CardDescription>
                Check back soon for the first note.
              </CardDescription>
            </CardHeader>
          </Card>
        )}
      </section>
      <div className="mt-8 mb-8 flex justify-between border-t border-border pt-4 text-[0.72rem] text-muted-foreground">
        <span>Keep asking good questions.</span>
        <span>V · {content.year}</span>
      </div>
    </div>
  );
}
