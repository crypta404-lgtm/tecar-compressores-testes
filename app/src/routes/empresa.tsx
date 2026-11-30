import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageFrame, ContactBand, VideoEmbed } from "@/components/site-v2";
import { CommunityGallery } from "@/components/community-gallery";
import { pageMeta } from "@/lib/page-meta";
export const Route=createFileRoute("/empresa")({head:()=>pageMeta("/empresa","Empresa | TecAr Compressores","Conheça a TecAr Compressores, sua trajetória desde 1999, o Instituto Luiz Gonzaga e as ações sociais realizadas pela empresa.","/assets/v2/tecar-service.png"),component:Page});

const STORIES=[
 {title:"Natal",text:"Entregamos presentes de Natal para crianças de comunidades ribeirinhas do Paraná."},
 {title:"Lares de idosos",text:"Apoiamos lares de idosos com doações e visitas e participamos de iniciativas de acolhimento e convivência."},
 {title:"Páscoa e Agosto Lilás",text:"Nossa equipe participa das ações de Páscoa, de campanhas como o Agosto Lilás e de outras iniciativas na comunidade."},
];

const AWARDS:Array<{year:string;items:Array<{title:string;note?:string}>}>=[
 {year:"2023",items:[{title:"Melhor performance geral"},{title:"Melhor venda de valor"},{title:"Destaque no treinamento de vendas"}]},
 {year:"2022",items:[{title:"Melhor performance pós-venda"}]},
 {year:"2017",items:[{title:"Destaque de vendas",note:"Segmento comercial e premium"},{title:"Destaque de vendas",note:"Contact Cooled"}]},
 {year:"Processos comerciais",items:[{title:"Melhores práticas do Salesforce"}]},
];

const UNITS=[
 {city:"Curitiba",address:"R. das Carmelitas, 1935, Boqueirão, Curitiba PR",phone:"(41) 3376-9966",tel:"+554133769966",mail:"tecarindustrial@tecarcompressores.com.br"},
];

function Page(){return <PageFrame>
<section className="ab-section ab-head"><div className="v2-container">
 <h1>A TecAr trabalha com ar comprimido em Curitiba desde 1999.</h1>
 <div className="ab-head-body">
  <p>Somos assistência técnica e revenda autorizada Ingersoll Rand. Trabalhamos com equipamentos, assistência, engenharia, locação e tecnologia para a indústria, e nossa equipe técnica recebe atualização sobre equipamentos, ferramentas de diagnóstico e novas tecnologias.</p>
  <a href="https://wa.me/5541996441330?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20TecAr." target="_blank" rel="noopener noreferrer" className="v2-primary">Falar com a TecAr</a>
 </div>
 <dl className="ab-facts"><div><dt>Atuação desde</dt><dd>1999</dd></div><div><dt>Clientes atendidos</dt><dd>Mais de 500</dd></div><div><dt>Sede</dt><dd>Curitiba</dd></div><div><dt>Atendimento</dt><dd>Todo o Paraná</dd></div></dl>
</div></section>

<section className="ab-section ab-purpose"><div className="v2-container">
 <dl className="ab-rows">
  <div><dt>Missão</dt><dd>Oferecer soluções confiáveis em ar comprimido com orientação técnica, suporte contínuo e foco na operação do cliente.</dd></div>
  <div><dt>Visão</dt><dd>Ser reconhecida pela capacidade técnica, proximidade e evolução constante das soluções de ar comprimido.</dd></div>
  <div><dt>Valores</dt><dd>Ética, segurança, qualidade técnica, responsabilidade, melhoria contínua e compromisso com o cliente.</dd></div>
 </dl>
</div></section>

<section className="ab-section ab-community" id="instituto"><div className="v2-container">
 <div className="ab-title"><h2>Instituto Luiz Gonzaga</h2><p>O Instituto Luiz Gonzaga e as ações mensais da TecAr conectam a empresa à sociedade e ao meio ambiente.</p></div>
 <CommunityGallery/>
 <div className="ab-stories">{STORIES.map(({title,text})=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
</div></section>

<section className="ab-section ab-awards" id="premios"><div className="v2-container">
 <div className="ab-title"><h2>Prêmios e reconhecimentos</h2><p>Reconhecimentos que a TecAr recebeu em vendas, capacitação e pós-venda.</p></div>
 <div className="ab-awards-grid">
 <figure className="ab-awards-photo"><img src="/assets/community/premios-tecar-v2.webp" width="645" height="374" loading="lazy" alt="Troféus e reconhecimentos da TecAr expostos junto às marcas TecAr e Ingersoll Rand"/></figure>
 <ol className="ab-awards-list">{AWARDS.map((group)=><li key={group.year}><span className="ab-year">{group.year}</span><ul>{group.items.map((item)=><li key={item.title+(item.note??"")}>{item.title}{item.note&&<small>{item.note}</small>}</li>)}</ul></li>)}</ol>
 </div>
</div></section>

<section className="ab-section ab-videos"><div className="v2-container">
 <h2>Vídeos</h2>
 <div className="v2-video-grid"><VideoEmbed id="vSjkXQut3jQ" title="Institucional TecAr"/><VideoEmbed id="clxX-mMdwYQ" title="Motores HPM"/></div>
</div></section>

<section className="ab-section ab-units"><div className="v2-container">
 <h2>Onde estamos</h2>
 {UNITS.map((u)=><address key={u.city} className="ab-unit"><h3>{u.city}</h3><p><MapPin aria-hidden="true" size={18}/>{u.address}</p><a href={`tel:${u.tel}`}><Phone aria-hidden="true" size={18}/>{u.phone}</a><a href={`mailto:${u.mail}`}><Mail aria-hidden="true" size={18}/>{u.mail}</a></address>)}
</div></section>
<ContactBand/></PageFrame>}
