/*
 * Blog articles. They live at the root (/slug) because that is where the
 * original tecarcompressores.com.br published them, so the addresses survive
 * the domain switch. Static routes take priority over this one.
 */
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageFrame, ContactBand } from "@/components/site-v2";
import { StructuredData } from "@/components/StructuredData";
import { anchorId, ArticleBody, formatDate, Photo, readingMinutes, SERIF_LINK, Story } from "@/components/blog";
import { ARTICLES, getArticle, NEWS, type Article } from "@/content/blog";
import { pageMeta, SITE_ORIGIN } from "@/lib/page-meta";

export const Route = createFileRoute("/$slug")({
  loader: ({ params }) => {
    if (!getArticle(params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) return { meta: [{ title: "Página não encontrada | TecAr" }, { name: "robots", content: "noindex" }] };
    const base = pageMeta("/" + article.slug, article.seoTitle, article.description, article.cover.src);
    return {
      meta: [...base.meta,
        { property: "og:type", content: "article" },
        { property: "article:published_time", content: article.date },
        { property: "article:modified_time", content: article.updated ?? article.date },
      ],
      links: [...base.links, SERIF_LINK],
    };
  },
  component: Page,
});

function jsonLd(a: Article) {
  const url = `${SITE_ORIGIN}/${a.slug}`;
  const org = { "@type": "Organization", name: "TecAr Compressores", url: SITE_ORIGIN };
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BlogPosting", headline: a.title, description: a.description, image: SITE_ORIGIN + a.cover.src, datePublished: a.date, dateModified: a.updated ?? a.date, inLanguage: "pt-BR", mainEntityOfPage: url, author: org, publisher: org, articleSection: a.category },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: SITE_ORIGIN },
        { "@type": "ListItem", position: 2, name: "Blog", item: SITE_ORIGIN + "/blog" },
        { "@type": "ListItem", position: 3, name: a.title, item: url },
      ] },
      ...(a.faq ? [{ "@type": "FAQPage", mainEntity: a.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }] : []),
    ],
  });
}

function Page() {
  const { slug } = Route.useParams();
  const article = getArticle(slug);
  if (!article) return null;
  const toc = article.body.flatMap((b) => ("h2" in b ? [b.h2] : []));
  const index = ARTICLES.indexOf(article);
  const others = [...ARTICLES.slice(index + 1), ...ARTICLES.slice(0, index)].slice(0, 3);

  return <PageFrame>
    <StructuredData json={jsonLd(article)} />
    <article className="jr">
      <header className="jr-article-head"><div className="v2-container">
        <nav aria-label="Você está em"><Link to="/blog">Blog TecAr</Link><span>{article.category}</span></nav>
        <h1>{article.title}</h1>
        <p>{article.description}</p>
        <div className="jr-byline"><span>Por Equipe TecAr Compressores</span><time dateTime={article.date}>{formatDate(article.date)}</time>{article.updated && <span>Atualizado em <time dateTime={article.updated}>{formatDate(article.updated)}</time></span>}<span>{readingMinutes(article.body)} min de leitura</span></div>
        <Photo picture={article.cover} className="jr-cover" eager />
      </div></header>

      <div className="jr-band"><div className="v2-container jr-layout">
        <div className="bl-prose">
          <ArticleBody blocks={article.body} />
          {article.faq && <section><h2 id="perguntas-frequentes">Perguntas frequentes</h2>{article.faq.map((f) => <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}</section>}
          {article.sources && <section className="bl-sources"><h2>Fontes</h2><ul>{article.sources.map((s) => <li key={s.label}>{s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a> : s.label}</li>)}</ul></section>}
          <p className="bl-related"><Link to={article.related.to as "/"}>{article.related.label}</Link></p>
        </div>
        <aside className="jr-side">
          <div className="jr-toc"><h2 className="jr-label">Neste artigo</h2><ol>{toc.map((t) => <li key={t}><a href={"#" + anchorId(t)}>{t}</a></li>)}</ol></div>
          <div><h2 className="jr-label">Notícias do setor</h2><ol className="jr-side-news">{NEWS.map((n) => <li key={n.id}><time dateTime={n.monthOnly ? n.date.slice(0, 7) : n.date}>{formatDate(n.date, n.monthOnly)}</time><Link to="/blog" hash={n.id}>{n.title}</Link></li>)}</ol></div>
        </aside>
      </div></div>
    </article>

    <section className="jr jr-band jr-tint"><div className="v2-container">
      <h2 className="jr-label">Leia também</h2>
      <div className="jr-grid">{others.map((a) => <Story key={a.slug} article={a} size="small" summary={false} />)}</div>
    </div></section>
    <ContactBand />
  </PageFrame>;
}
