# Agent Instructions

## Project

- This is a React, TypeScript, and Tailwind blog; posts are Markdown in `_posts/`.
- Treat `about.md` and the existing post in `_posts/` as tone and format references.
- Do not edit generated files under `src/generated/`.

## Writing Posts

- Use a filename like `_posts/YYYY-MM-DD-short-topic-slug.md`.
- Start with YAML frontmatter containing a quoted `title`, a valid `date`, and `categories` when relevant. Follow the existing post's format.
- Write clear, practical posts for software developers. Prefer a specific reader problem, concrete examples, and useful takeaways over broad introductions or filler.
- Keep the author's voice in first person only for supplied, verifiable personal experiences. Never invent anecdotes, project details, quotes, benchmarks, or citations.
- Verify factual and time-sensitive claims against user-provided material or reliable sources. Flag unsupported claims instead of guessing.
- Use standard Markdown; avoid raw HTML.

## Small-Context Workflow

- Work only from the user's brief, relevant supplied sources, and one existing post for style; do not load the whole repository into context.
- If topic, audience, or key claims are unclear, ask a focused question before drafting.
- First reduce the brief to a short topic, audience, goal, and source-facts summary. Draft a compact outline, then write one section at a time.
- Keep working notes concise. Re-read the outline and source-facts summary before each section; do not repeat earlier sections in context unless needed to edit them.
- Finish with one consistency pass: check structure, claims, repetition, title, frontmatter, and filename. Return the post and briefly note any unresolved fact checks.

## Package Manager

- Use **npm**: `npm ci`, `npm run dev`, `npm run build`.

## Content Validation

- Run `npm run prepare:content` after Markdown content changes.
- Run `npm run build` when full site validation is needed.

## Commit Attribution

- AI commits MUST include:
  ```
  Co-Authored-By: (the agent model's name and attribution byline)
  ```
