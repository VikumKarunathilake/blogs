export interface BlogPost {
  title: string;
  date: string;
  url: string;
  categories: string[];
  excerpt: string;
  contentHtml: string;
}

export interface SiteContent {
  title: string;
  description: string;
  author: string;
  year: number;
  homeIntro: string;
  aboutTitle: string;
  aboutDate: string;
  aboutHtml: string;
  posts: BlogPost[];
}
