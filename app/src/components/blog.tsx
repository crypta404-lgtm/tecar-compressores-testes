import { Link } from "@tanstack/react-router";
import { Fragment, type ReactNode } from "react";
import { ARTICLES, type Article, type Block, type Picture } from "@/content/blog";

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Serif used for newspaper headlines; added to the head of blog pages only. */
export const SERIF_LINK = { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,400;8..60,600;8..60,700&display=swap" };

/** Renders text with inline [label](url) links. */
export function RichText({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    const [raw, label, url] = m;
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    out.push(url.startsWith("/")
      ? <Link key={at} to={url as "/"}>{label}</Link>
      : <a key={at} href={url} target="_blank" rel="noopener noreferrer">{label}</a>);
    last = at + raw.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out.map((part, i) => <Fragment key={i}>{part}</Fragment>)}</>;
}

export const anchorId = (text: string) =>
  text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Every picture says what it is: AI illustration or file image. */
const captionFor = (p: Picture) =>
  p.caption ?? (p.src.includes("/unique/generated/") ? "Imagem ilustrativa criada por IA" : "Imagem de arquivo");

export function Photo({ picture, className, eager = false, caption = true }: { picture: Picture; className?: string; eager?: boolean; caption?: boolean }) {
  return <figure className={"jr-photo" + (className ? " " + className : "")}>
    <div><img src={picture.src} alt={picture.alt} loading={eager ? "eager" : "lazy"} /></div>
    {caption && <figcaption>{captionFor(picture)}</figcaption>}
  </figure>;
}

/** Yearly cost per leak size, read from the table in the leaks article so there is one source. */
export function LeakChart() {
  const article = ARTICLES.find((a) => a.slug.startsWith("vazamentos"));
  const block = article?.body.find((b) => "table" in b);
  if (!article || !block || !("table" in block)) return null;
  const rows = block.table.rows.map((r) => ({ size: r[0], label: r[3], value: Number(r[3].replace(/[^0-9,]/g, "").replace(",", ".")) }));
  const max = Math.max(...rows.map((r) => r.value));
  return <figure className="jr-chart">
    <ul>{rows.map((r) => <li key={r.size}><span>Furo de {r.size}</span><i aria-hidden="true"><b style={{ width: `${(r.value / max) * 100}%` }} /></i><strong>{r.label}</strong></li>)}</ul>
    <figcaption>Custo estimado por ano a cerca de 6,9 bar, 4.000 horas de operação e energia a R$ 0,70/kWh, para orifício arredondado. Base: tabela do Departamento de Energia dos EUA.</figcaption>
  </figure>;
}

export function ArticleBody({ blocks }: { blocks: Block[] }) {
  return <>{blocks.map((b, i) => {
    if ("h2" in b) return <h2 key={i} id={anchorId(b.h2)}>{b.h2}</h2>;
    if ("h3" in b) return <h3 key={i}>{b.h3}</h3>;
    if ("p" in b) return <p key={i}><RichText text={b.p} /></p>;
    if ("note" in b) return <p key={i} className="bl-note"><RichText text={b.note} /></p>;
    if ("img" in b) return <Photo key={i} picture={b.img} className="jr-inline" />;
    if ("chart" in b) return <LeakChart key={i} />;
    if ("ul" in b) return <ul key={i}>{b.ul.map((t) => <li key={t}><RichText text={t} /></li>)}</ul>;
    if ("ol" in b) return <ol key={i}>{b.ol.map((t) => <li key={t}><RichText text={t} /></li>)}</ol>;
    return <figure key={i} className="bl-table">
      <div><table>
        <thead><tr>{b.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{b.table.rows.map((row) => <tr key={row.join("|")}>{row.map((cell, c) => <td key={c}>{cell}</td>)}</tr>)}</tbody>
      </table></div>
      {b.table.caption && <figcaption>{b.table.caption}</figcaption>}
    </figure>;
  })}</>;
}

/** Dates are stored as yyyy-mm-dd; formatted without time zone shifts. */
export function formatDate(iso: string, monthOnly = false) {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: "UTC", month: "long", year: "numeric", ...(monthOnly ? {} : { day: "numeric" }),
  }).format(new Date(iso + "T00:00:00Z"));
}

export function readingMinutes(blocks: Block[]) {
  const words = JSON.stringify(blocks).split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
}

/** A story on the front page: picture, section, headline, optional summary and byline. */
export function Story({ article, size, summary = true }: { article: Article; size: "lead" | "medium" | "small"; summary?: boolean }) {
  return <article className="jr-story" data-size={size}>
    <Link to="/$slug" params={{ slug: article.slug }} tabIndex={-1} aria-hidden="true"><Photo picture={article.cover} eager={size === "lead"} caption={size === "lead"} /></Link>
    <span className="jr-section">{article.category}</span>
    <h3><Link to="/$slug" params={{ slug: article.slug }}>{article.title}</Link></h3>
    {summary && <p>{article.description}</p>}
    <div className="jr-byline"><time dateTime={article.date}>{formatDate(article.date)}</time><span>{readingMinutes(article.body)} min de leitura</span></div>
  </article>;
}
