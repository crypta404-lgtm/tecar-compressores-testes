import { createFileRoute, Link } from "@tanstack/react-router";
import { PageFrame, ContactBand } from "@/components/site-v2";
import { StructuredData } from "@/components/StructuredData";
import { formatDate, LeakChart, Photo, SERIF_LINK, Story } from "@/components/blog";
import { ARTICLES, NEWS } from "@/content/blog";
import { pageMeta, SITE_ORIGIN } from "@/lib/page-meta";

const TITLE = "Blog: Engenharia e Manutenção de Ar Comprimido | TecAr";
const DESCRIPTION = "Guias e notícias sobre ar comprimido industrial: manutenção de compressores, engenharia para grandes plantas, vazamentos, NR-13 e eficiência energética.";

/* Newest date among everything published, so the masthead never goes stale by hand. */
const UPDATED = [...ARTICLES.map((a) => a.updated ?? a.date), ...NEWS.map((n) => n.date)].sort().at(-1) as string;
const [LEAD, SECOND, THIRD, ...MORE] = ARTICLES;
const LEAKS = ARTICLES.find((a) => a.slug.startsWith("vazamentos"));

const JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Blog TecAr",
  url: SITE_ORIGIN + "/blog",
  description: DESCRIPTION,
  inLanguage: "pt-BR",
  blogPost: ARTICLES.map((a) => ({ "@type": "BlogPosting", headline: a.title, url: `${SITE_ORIGIN}/${a.slug}`, image: SITE_ORIGIN + a.cover.src, datePublished: a.date, dateModified: a.updated ?? a.date })),
});

export const Route = createFileRoute("/blog")({
  head: () => {
    const base = pageMeta("/blog", TITLE, DESCRIPTION, LEAD.cover.src);
    return { ...base, links: [...base.links, SERIF_LINK] };
  },
  component: Page,
});

function Page() {
  return <PageFrame>
    <StructuredData json={JSON_LD} />
    <div className="jr">
      <header className="jr-mast"><div className="v2-container">
        <div className="jr-mast-line"><span>Curitiba, Paraná</span><span>Atualizado em <time dateTime={UPDATED}>{formatDate(UPDATED)}</time></span></div>
        <h1><span>Blog TecAr</span> <small>Engenharia, manutenção e notícias de ar comprimido</small></h1>
        <nav aria-label="Seções do blog"><a href="#destaques">Destaques</a><a href="#numeros">Em números</a><a href="#guias">Guias</a><a href="#noticias">Notícias do setor</a></nav>
      </div></header>

      <section className="jr-band" id="destaques" aria-label="Destaques"><div className="v2-container jr-front">
        <div className="jr-front-lead"><Story article={LEAD} size="lead" /></div>
        <div className="jr-front-mid"><Story article={SECOND} size="medium" summary={false} /><Story article={THIRD} size="medium" summary={false} /></div>
        <aside className="jr-front-rail">
          <h2 className="jr-label">Últimas notícias</h2>
          <ol>{NEWS.map((n) => <li key={n.id}><time dateTime={n.monthOnly ? n.date.slice(0, 7) : n.date}>{formatDate(n.date, n.monthOnly)}</time><a href={"#" + n.id}>{n.title}</a></li>)}</ol>
        </aside>
      </div></section>

      <section className="jr-band jr-tint" id="numeros"><div className="v2-container jr-numbers">
        <div>
          <h2 className="jr-label">Em números</h2>
          <p className="jr-big">Quanto custa um furo na rede de ar comprimido</p>
          <p>A perda cresce com o quadrado do diâmetro: dobrar o furo multiplica o desperdício por cerca de quatro.</p>
          {LEAKS && <Link to="/$slug" params={{ slug: LEAKS.slug }} className="jr-more">Ler o guia sobre vazamentos</Link>}
        </div>
        <LeakChart />
      </div></section>

      <section className="jr-band" id="guias"><div className="v2-container">
        <h2 className="jr-label">Guias</h2>
        <div className="jr-grid">{MORE.map((a) => <Story key={a.slug} article={a} size="small" />)}</div>
      </div></section>

      <section className="jr-band jr-tint" id="noticias"><div className="v2-container">
        <h2 className="jr-label">Notícias do setor</h2>
        <div className="jr-news">{NEWS.map((n) => <article key={n.id} id={n.id}>
          <Photo picture={n.image} />
          <time dateTime={n.monthOnly ? n.date.slice(0, 7) : n.date}>{formatDate(n.date, n.monthOnly)}</time>
          <h3>{n.title}</h3>
          {n.text.map((t) => <p key={t}>{t}</p>)}
          <p className="jr-source">Fonte: <a href={n.source.url} target="_blank" rel="noopener noreferrer">{n.source.label}</a></p>
        </article>)}</div>
      </div></section>
    </div>

    <ContactBand title="Precisa de engenharia ou manutenção de ar comprimido?" text="Conte o que acontece na sua planta. A equipe TecAr direciona o atendimento." />
  </PageFrame>;
}
