import { createFileRoute, Link } from "@tanstack/react-router";
import { PageFrame, PageHero, ContactBand } from "@/components/site-v2";
import { StructuredData } from "@/components/StructuredData";
import { formatDate, readingMinutes } from "@/components/blog";
import { ARTICLES, NEWS } from "@/content/blog";
import { pageMeta, SITE_ORIGIN } from "@/lib/page-meta";

const HERO = "/assets/unique/generated/catalog-hero.webp";
const TITLE = "Blog: Engenharia e Manutenção de Ar Comprimido | TecAr";
const DESCRIPTION = "Guias e notícias sobre ar comprimido industrial: manutenção de compressores, engenharia para grandes plantas, vazamentos, NR-13 e eficiência energética.";

const JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Blog TecAr",
  url: SITE_ORIGIN + "/blog",
  description: DESCRIPTION,
  inLanguage: "pt-BR",
  blogPost: ARTICLES.map((a) => ({ "@type": "BlogPosting", headline: a.title, url: `${SITE_ORIGIN}/${a.slug}`, datePublished: a.date, dateModified: a.updated ?? a.date })),
});

export const Route = createFileRoute("/blog")({ head: () => pageMeta("/blog", TITLE, DESCRIPTION, HERO), component: Page });

function Page() {
  return <PageFrame>
    <StructuredData json={JSON_LD} />
    <PageHero kicker="BLOG" title="Engenharia e manutenção de ar comprimido." text="Guias práticos sobre manutenção de compressores, projetos para plantas de grande porte, vazamentos, NR-13 e consumo de energia, além das notícias do setor com a fonte de cada uma." image={HERO}><a href="#noticias" className="v2-primary">Ver notícias do setor</a></PageHero>

    <section className="bl-section" id="guias"><div className="v2-container">
      <span className="v2-kicker">CONTEÚDO TÉCNICO</span><h2>Guias de ar comprimido</h2>
      <ol className="bl-list">{ARTICLES.map((a) => <li key={a.slug}>
        <div className="bl-meta"><span>{a.category}</span><time dateTime={a.date}>{formatDate(a.date)}</time><span>{readingMinutes(a.body)} min de leitura</span></div>
        <div><h3><Link to="/$slug" params={{ slug: a.slug }}>{a.title}</Link></h3><p>{a.description}</p></div>
      </li>)}</ol>
    </div></section>

    <section className="bl-section bl-news" id="noticias"><div className="v2-container">
      <span className="v2-kicker">O QUE ACONTECEU</span><h2>Notícias do setor</h2>
      <ol className="bl-list">{NEWS.map((n) => <li key={n.id} id={n.id}>
        <div className="bl-meta"><time dateTime={n.monthOnly ? n.date.slice(0, 7) : n.date}>{formatDate(n.date, n.monthOnly)}</time></div>
        <article><h3>{n.title}</h3>{n.text.map((t) => <p key={t}>{t}</p>)}<p className="bl-source">Fonte: <a href={n.source.url} target="_blank" rel="noopener noreferrer">{n.source.label}</a></p></article>
      </li>)}</ol>
    </div></section>

    <ContactBand title="Precisa de engenharia ou manutenção de ar comprimido?" text="Conte o que acontece na sua planta. A equipe TecAr direciona o atendimento." />
  </PageFrame>;
}
