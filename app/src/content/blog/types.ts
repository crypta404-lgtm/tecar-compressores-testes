/*
 * Blog content model. Text may carry inline links written as [label](/path)
 * or [label](https://...). No HTML in content.
 */
export type Block =
  | { h2: string }
  | { h3: string }
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { table: { head: string[]; rows: string[][]; caption?: string } }
  | { img: Picture }
  | { chart: "leak-cost" }
  | { note: string };

export type Picture = { src: string; alt: string; caption?: string };

export type Source = { label: string; url?: string };

export type Article = {
  slug: string;
  title: string;
  /** <title> tag */
  seoTitle: string;
  /** meta description */
  description: string;
  category: string;
  cover: Picture;
  /** ISO date, yyyy-mm-dd */
  date: string;
  updated?: string;
  body: Block[];
  faq?: Array<{ q: string; a: string }>;
  sources?: Source[];
  related: { to: string; label: string };
};

export type NewsItem = {
  id: string;
  date: string;
  /** the source only states month and year */
  monthOnly?: boolean;
  image: Picture;
  title: string;
  text: string[];
  source: Required<Source>;
};
