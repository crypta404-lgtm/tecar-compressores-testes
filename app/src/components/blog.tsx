import { Link } from "@tanstack/react-router";
import { Fragment, type ReactNode } from "react";
import type { Block } from "@/content/blog";

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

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

export function ArticleBody({ blocks }: { blocks: Block[] }) {
  return <>{blocks.map((b, i) => {
    if ("h2" in b) return <h2 key={i} id={anchorId(b.h2)}>{b.h2}</h2>;
    if ("h3" in b) return <h3 key={i}>{b.h3}</h3>;
    if ("p" in b) return <p key={i}><RichText text={b.p} /></p>;
    if ("note" in b) return <p key={i} className="bl-note"><RichText text={b.note} /></p>;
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
