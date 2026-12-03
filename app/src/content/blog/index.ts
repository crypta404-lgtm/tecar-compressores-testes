import { engenharia, manutencao, nr13 } from "./guias";
import { curiosidades, escolherCompressor, vazamentos } from "./originais";
import type { Article, NewsItem } from "./types";

export type { Article, Block, NewsItem, Picture, Source } from "./types";

/** Display order on /blog: main guides first. */
export const ARTICLES: Article[] = [manutencao, engenharia, vazamentos, nr13, escolherCompressor, curiosidades];

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);

/* Each item was checked against the linked primary or official source. Newest first. */
export const NEWS: NewsItem[] = [
  {
    id: "bandeira-verde-dezembro-2026",
    image: { src: "/assets/unique/generated/rental-hero.webp", alt: "Compressor industrial em um galpão" },
    date: "2026-11-27",
    title: "Energia: Aneel mantém bandeira verde em dezembro",
    text: [
      "A Aneel manteve a bandeira tarifária verde para dezembro, o terceiro mês seguido sem cobrança extra, depois da bandeira amarela entre maio e setembro. A decisão vale para o Sistema Interligado Nacional.",
      "Para quem usa ar comprimido: a bandeira não muda a eficiência do sistema. Compressores com vazamentos, pressão acima do necessário ou muito tempo em alívio continuam gastando energia sem entregar produção.",
    ],
    source: { label: "Agência Brasil", url: "https://agenciabrasil.ebc.com.br/radioagencia-nacional/economia/audio/2026-11/aneel-mantem-bandeira-tarifaria-verde-para-dezembro" },
  },
  {
    id: "nr13-tanques-julho-2026",
    image: { src: "/assets/v2/free-port.jpg", alt: "Tanques de armazenamento em uma área portuária" },
    date: "2026-07-04",
    title: "NR-13: item sobre tanques metálicos de armazenamento passa a valer",
    text: [
      "Entrou em vigor em 4 de julho de 2026 o enquadramento, no item 13.2.1 da NR-13, de tanques metálicos de armazenamento com diâmetro externo maior que três metros, capacidade nominal acima de 20 mil litros e fluidos de classe A ou B.",
      "Atenção para não confundir: o ar comprimido é fluido de classe C. Os reservatórios de ar continuam sendo avaliados pelas regras de vasos de pressão.",
    ],
    source: { label: "Ministério do Trabalho e Emprego: texto da NR-13", url: "https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/nr-13-atualizada-2023-b.pdf" },
  },
  {
    id: "ingersoll-rand-garrett-isento-de-oleo-2026",
    image: { src: "/assets/v2/nirvana.jpg", alt: "Compressor Ingersoll Rand", caption: "Imagem de arquivo de um compressor Ingersoll Rand. Não mostra a tecnologia anunciada." },
    date: "2026-05-12",
    title: "Ingersoll Rand e Garrett anunciam parceria em tecnologia de ar isento de óleo",
    text: [
      "As duas empresas anunciaram uma parceria de vários anos para desenvolver uma nova geração de tecnologia de ar isento de óleo, combinando a experiência da Ingersoll Rand em compressão com módulos centrífugos isentos de óleo da Garrett. O foco inclui os setores de alimentos e bebidas e de ciências da vida.",
      "No comunicado, a previsão é apresentar os primeiros produtos a clientes selecionados em 2026 e ampliar a oferta comercial a partir de 2027. O texto não informa disponibilidade para o Brasil.",
    ],
    source: { label: "Ingersoll Rand: comunicado a investidores", url: "https://investors.irco.com/news/news-details/2026/Ingersoll-Rand-and-Garrett-Motion-Announce-Strategic-Partnership-to-Introduce-a-New-Era-for-OilFree-Industrial-Innovation/default.aspx" },
  },
  {
    id: "compressed-air-challenge-vazamentos-2026",
    image: { src: "/assets/unique/generated/diagnostic-hero.webp", alt: "Instrumento de medição ao lado de um compressor" },
    date: "2026-05-01",
    monthOnly: true,
    title: "Compressed Air Challenge atualiza material técnico sobre vazamentos",
    text: [
      "A revisão de maio de 2026 da ficha sobre vazamentos informa que uma planta típica sem boa manutenção provavelmente perde cerca de 20% da capacidade de produção de ar, e que a detecção e o reparo ativos podem levar a perda para menos de 10%.",
      "O material também descreve como estimar o vazamento sem consumo e recomenda repetir os testes a cada três meses. Os métodos estão no nosso guia sobre vazamentos.",
    ],
    source: { label: "Compressed Air Challenge: Fact Sheet #7", url: "https://www.compressedairchallenge.org/data/sites/1/media/library/factsheets2026/fact-sheet-7-compressed-air-system-leaks_updated2026.pdf" },
  },
];
