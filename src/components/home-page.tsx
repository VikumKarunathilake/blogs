import { ArrowDownRight, ArrowRight, BookOpen, Sparkles } from "lucide-react";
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
    <Card className="post-card">
      <CardHeader>
        <div className="post-meta">
          <span className="post-index">
            {String(index + 1).padStart(2, "0")}
          </span>
          <time dateTime={post.date}>{displayDate(post.date)}</time>
          {post.categories[0] && (
            <Badge variant="secondary">{post.categories[0]}</Badge>
          )}
        </div>
        <CardTitle>
          <a className="post-title-link" href={siteHref(post.url)}>
            {post.title}
          </a>
        </CardTitle>
        <CardDescription>{post.excerpt}</CardDescription>
      </CardHeader>
      <CardFooter className="post-card-footer">
        <a href={siteHref(post.url)} aria-label={`Read ${post.title}`}>
          Read article <ArrowRight aria-hidden="true" />
        </a>
      </CardFooter>
    </Card>
  );
}

export function HomePage({ content }: { content: SiteContent }) {
  const [featured, ...posts] = content.posts;

  return (
    <div className="page-shell home-page">
      <section className="hero-section" aria-label="Introduction">
        <div className="hero-copy">
          <p className="eyebrow">
            <Sparkles aria-hidden="true" /> A notebook for curious builders
          </p>
          <h1>
            Thoughtful notes for <span>better software.</span>
          </h1>
          <p className="hero-description">{content.homeIntro}</p>
          <div className="hero-actions">
            <Button render={<a href="#latest-writing" />} size="lg">
              Explore the writing <ArrowDownRight data-icon="inline-end" />
            </Button>
            <a className="text-link" href={siteHref("/about/")}>
              A little about me <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
        <Card className="hero-note">
          <CardHeader>
            <div className="note-mark">
              <BookOpen aria-hidden="true" />
            </div>
            <p className="eyebrow">The idea behind this space</p>
            <CardTitle>Make the complicated feel clear.</CardTitle>
            <CardDescription>
              Practical thinking on software, tools, and the craft of building
              things well.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <span className="note-coordinate">SRI LANKA · SOFTWARE NOTES</span>
          </CardContent>
        </Card>
        <span className="hero-orbit orbit-one" aria-hidden="true" />
        <span className="hero-orbit orbit-two" aria-hidden="true" />
      </section>

      <section
        className="writing-section"
        id="latest-writing"
        aria-labelledby="latest-heading"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">From the notebook</p>
            <h2 id="latest-heading">
              Latest writing<span className="heading-period">.</span>
            </h2>
          </div>
          <p className="post-count">
            {String(content.posts.length).padStart(2, "0")}{" "}
            {content.posts.length === 1 ? "entry" : "entries"}
          </p>
        </div>
        {featured ? (
          <div className="writing-grid">
            <Card className="featured-card">
              <CardHeader>
                <div className="post-meta">
                  <Badge>Featured note</Badge>
                  <time dateTime={featured.date}>
                    {displayDate(featured.date)}
                  </time>
                </div>
                <CardTitle>
                  <a className="post-title-link" href={siteHref(featured.url)}>
                    {featured.title}
                  </a>
                </CardTitle>
                <CardDescription>{featured.excerpt}</CardDescription>
              </CardHeader>
              <CardContent className="featured-bottom">
                {featured.categories[0] && (
                  <span className="featured-category">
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
              <div className="featured-decoration" aria-hidden="true">
                01
              </div>
            </Card>
            <div className="post-list">
              {posts.length > 0 ? (
                posts.map((post, index) => (
                  <PostCard key={post.url} post={post} index={index + 1} />
                ))
              ) : (
                <Card className="next-note-card">
                  <CardHeader>
                    <Badge variant="secondary">Up next</Badge>
                    <CardTitle>More notes are taking shape.</CardTitle>
                    <CardDescription>
                      New ideas will find their way here soon. Until then,
                      explore the first entry.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <a className="text-link" href={siteHref(featured.url)}>
                      Start reading <ArrowRight aria-hidden="true" />
                    </a>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        ) : (
          <Card className="empty-card">
            <CardHeader>
              <CardTitle>The notebook is open.</CardTitle>
              <CardDescription>
                Check back soon for the first note.
              </CardDescription>
            </CardHeader>
          </Card>
        )}
      </section>
      <div className="home-signoff">
        <span>Keep asking good questions.</span>
        <span>V · {content.year}</span>
      </div>
    </div>
  );
}
