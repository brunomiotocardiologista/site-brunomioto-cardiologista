import { useEffect } from "react";
import { marked } from "marked";
import ARTIGOS from "@shared/kairos-artigos.json";

/* =====================================================================
   KAIRÓS: artigos de gestão, carreira e IA
     /kairosmentoria/artigos          lista
     /kairosmentoria/artigos/:slug    artigo
   Separados do blog de pacientes de propósito: não entram no banco, na
   lista do blog nem em "Outros artigos".

   Os mesmos componentes são renderizados no servidor (server/kairos-html.tsx)
   para o Google ler o texto sem JavaScript. Por isso nada aqui pode usar
   window ou document fora de useEffect.

   OS TEXTOS NÃO SE EDITAM AQUI NEM NO JSON. A fonte são os .md em
   "Kairós Mentoria/Site/Artigos/"; o JSON sai de scripts/gerar-kairos-artigos.mjs.
   ===================================================================== */

export type ArtigoKairos = {
  slug: string;
  title: string;
  description: string;
  publicado: string;
  revisado: string;
  podcastTitulo: string;
  podcastUrl: string;
  content: string;
};

export const artigosKairos = ARTIGOS as ArtigoKairos[];

const CREDENCIAIS =
  "Dr. Bruno Mahler Mioto · CRM 112.007-SP · RQE 89316 (Cardiologia) · RQE 89317 (Clínica Médica)";

/** Desenho do artigo, sem título, no mesmo navy do topo. Gerado por
    "Kairós Mentoria/Site/Artigos/Capas/_gerador-capas-artigos.py". */
const arteDe = (slug: string) => `/kairos-artigo-${slug}-arte.webp`;

export const TITULO_LISTA = "Artigos sobre consultório e carreira | Kairós Mentoria";

function dataPorExtenso(iso: string): string {
  return new Date(`${iso}T12:00:00-03:00`).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Sao_Paulo",
  });
}

function usarFontesETitulo(titulo: string) {
  useEffect(() => {
    document.title = titulo;
    window.scrollTo(0, 0);
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;1,9..144,400&family=Manrope:wght@300;400;500;600;700&display=swap";
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, [titulo]);
}

function Moldura({ children }: { children: React.ReactNode }) {
  return (
    <div className="kairos-art">
      <style>{cssString}</style>
      <nav className="kar-nav">
        <div className="kar-wrap">
          <a className="kar-brand" href="/kairosmentoria">
            <svg width="46" height="30" viewBox="0 0 140 84" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M 10 62 L 60 62" stroke="#6B768D" strokeWidth="7" strokeLinecap="round" fill="none" />
              <path d="M 60 62 L 130 14" stroke="#F7F5F1" strokeWidth="7" strokeLinecap="round" fill="none" />
              <circle cx="60" cy="62" r="8.5" fill="#B8955F" />
            </svg>
            <span>KAIRÓS</span>
          </a>
          <a className="kar-navlink" href="/kairosmentoria/artigos">Artigos</a>
        </div>
      </nav>
      <main>{children}</main>
      <footer className="kar-footer">
        <div className="kar-wrap">{CREDENCIAIS}</div>
      </footer>
    </div>
  );
}

export function KairosArtigosLista() {
  usarFontesETitulo(TITULO_LISTA);
  return (
    <Moldura>
      <header className="kar-topo">
        <div className="kar-wrap">
          <h1>Artigos sobre consultório e carreira</h1>
        </div>
      </header>
      <div className="kar-wrap kar-lista">
        {artigosKairos.map((a) => (
          <a className="kar-item" href={`/kairosmentoria/artigos/${a.slug}`} key={a.slug}>
            <img src={arteDe(a.slug)} alt="" width="640" height="640" />
            <div>
              <h2>{a.title}</h2>
              <p>{a.description}</p>
            </div>
          </a>
        ))}
      </div>
    </Moldura>
  );
}

export function KairosArtigo({ slug }: { slug: string }) {
  const artigo = artigosKairos.find((a) => a.slug === slug);
  usarFontesETitulo(artigo ? `${artigo.title} | Kairós Mentoria` : "Artigo não encontrado | Kairós Mentoria");

  if (!artigo) {
    return (
      <Moldura>
        <header className="kar-topo">
          <div className="kar-wrap">
            <h1>Artigo não encontrado</h1>
            <p><a href="/kairosmentoria">Voltar para a Kairós</a></p>
          </div>
        </header>
      </Moldura>
    );
  }

  const outros = artigosKairos.filter((a) => a.slug !== slug);
  const html = marked.parse(artigo.content, { breaks: true, gfm: true }) as string;

  return (
    <Moldura>
      <article>
        <header className="kar-topo kar-topo-arte">
          <div className="kar-wrap">
            <img src={arteDe(artigo.slug)} alt="" width="640" height="640" />
            <h1>{artigo.title}</h1>
            <p>
              {CREDENCIAIS}
              <br />
              Publicado em {dataPorExtenso(artigo.publicado)}
              {artigo.revisado !== artigo.publicado && ` · Revisado em ${dataPorExtenso(artigo.revisado)}`}
            </p>
          </div>
        </header>
        <div className="kar-wrap">
          <div className="kar-texto" dangerouslySetInnerHTML={{ __html: html }} />
          {artigo.podcastUrl && (
            <aside className="kar-podcast">
              <img src="/kairos-podcast-capa.webp" alt="Capa do podcast Kairós" width="96" height="96" loading="lazy" />
              <div>
                <h2>Ouça no podcast</h2>
                <p>{artigo.podcastTitulo}</p>
                <a href={artigo.podcastUrl} target="_blank" rel="noopener noreferrer">Abrir no Spotify</a>
              </div>
            </aside>
          )}
          {outros.length > 0 && (
            <nav className="kar-outros" aria-label="Outros artigos">
              <h2>Outros artigos</h2>
              <ul>
                {outros.map((o) => (
                  <li key={o.slug}><a href={`/kairosmentoria/artigos/${o.slug}`}>{o.title}</a></li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </article>
    </Moldura>
  );
}

const cssString = `
.kairos-art{--navy:#0D1B35; --gold:#B8955F; --gold-soft:#D9C4A3; --osso:#F7F5F1; --gold-texto:#7D6136;
  --sans:'Manrope',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif; --serif:'Fraunces',Georgia,serif;
  font-family:var(--sans); background:var(--osso); color:#2B3342; line-height:1.7; min-height:100vh; -webkit-font-smoothing:antialiased;}
.kairos-art *{box-sizing:border-box; margin:0; padding:0;}
.kairos-art h1,.kairos-art h2,.kairos-art h3{font-family:var(--serif); font-weight:400; letter-spacing:-.01em; line-height:1.2; color:var(--navy);}
.kar-wrap{max-width:760px; margin:0 auto; padding:0 24px;}
.kar-nav{background:var(--navy); border-bottom:1px solid rgba(247,245,241,.12);}
.kar-nav .kar-wrap{display:flex; align-items:center; justify-content:space-between; padding-top:16px; padding-bottom:16px;}
.kar-brand{display:flex; align-items:center; gap:12px; text-decoration:none; font-family:var(--serif); font-size:20px; letter-spacing:.14em; color:var(--osso);}
.kar-navlink{color:var(--gold-soft); font-size:15px; font-weight:600; text-decoration:none; padding:8px 0;}
.kar-topo{background:var(--navy); padding:64px 0 56px;}
.kairos-art .kar-topo h1{color:var(--osso); font-size:46px; font-weight:300;}
.kar-topo p{color:rgba(247,245,241,.75); font-size:14.5px; margin-top:24px;}
.kar-topo a{color:var(--gold-soft);}
.kar-topo-arte .kar-wrap{display:grid; grid-template-columns:1fr 250px; column-gap:36px;}
.kar-topo-arte h1{grid-column:1; align-self:end;}
.kar-topo-arte p{grid-column:1; align-self:start;}
.kar-topo-arte img{grid-column:2; grid-row:1 / span 2; align-self:center; width:100%; height:auto; display:block;}
.kar-texto{padding-top:48px; font-size:18px;}
.kar-texto>*+*{margin-top:20px;}
.kar-texto h2{font-size:30px; margin-top:52px;}
.kar-texto h3{font-size:22px; margin-top:36px;}
.kar-texto ul{list-style:disc; padding-left:24px;}
.kar-texto ol{list-style:decimal; padding-left:26px;}
.kar-texto li::marker{color:var(--gold-texto);}
.kar-texto li+li{margin-top:10px;}
.kar-texto strong{font-weight:700; color:var(--navy);}
.kar-texto a,.kar-outros a{color:var(--gold-texto); text-underline-offset:3px;}
.kar-texto table{display:block; overflow-x:auto; border-collapse:collapse; font-size:16px;}
.kar-texto th,.kar-texto td{text-align:left; vertical-align:top; padding:14px 18px 14px 0; border-bottom:1px solid rgba(13,27,53,.16); min-width:150px;}
.kar-texto th{color:var(--navy); font-weight:700; border-bottom:2px solid var(--gold);}
.kar-podcast{display:flex; gap:22px; align-items:center; background:var(--navy); color:var(--osso); padding:26px; margin-top:56px; border-radius:3px;}
.kar-podcast img{width:96px; height:96px; flex-shrink:0; border-radius:3px;}
.kairos-art .kar-podcast h2{color:var(--osso); font-size:22px;}
.kar-podcast p{font-size:15.5px; margin:4px 0 8px; color:rgba(247,245,241,.85);}
.kar-podcast a{color:var(--gold-soft); font-weight:600; font-size:15px; text-underline-offset:3px;}
.kar-outros{margin-top:56px;}
.kar-outros h2{font-size:24px;}
.kar-outros ul{list-style:none; margin-top:14px;}
.kar-outros li{border-top:1px solid rgba(13,27,53,.14);}
.kar-outros a{display:block; padding:14px 0; font-size:17px;}
.kar-lista{padding-top:24px;}
.kar-item{display:grid; grid-template-columns:140px 1fr; gap:28px; align-items:center; text-decoration:none; padding:32px 0; border-bottom:1px solid rgba(13,27,53,.14);}
.kar-item img{width:140px; height:140px; border-radius:3px; display:block;}
.kar-item h2{font-size:28px;}
.kar-item p{color:#4A5364; margin-top:10px; font-size:17px;}
.kar-item:hover h2{color:var(--gold-texto);}
.kar-footer{background:#091223; color:rgba(247,245,241,.7); font-size:13px; padding:36px 0; margin-top:80px; text-align:center;}
@media(max-width:640px){
  .kar-topo{padding:44px 0 40px;}
  .kar-topo-arte{padding-top:12px;}
  .kar-topo-arte .kar-wrap{display:block;}
  .kar-topo-arte img{width:220px; margin:0 auto 12px;}
  .kar-item{grid-template-columns:84px 1fr; gap:18px; align-items:start;}
  .kar-item img{width:84px; height:84px;}
  .kairos-art .kar-topo h1{font-size:34px;}
  .kar-texto{font-size:17px; padding-top:36px;}
  .kar-texto h2{font-size:26px; margin-top:42px;}
  .kar-texto table{font-size:15px;}
  .kar-texto th,.kar-texto td{min-width:124px; padding-right:14px;}
  .kar-item h2{font-size:24px;}
  .kar-podcast{align-items:flex-start; padding:20px; gap:16px;}
  .kar-podcast img{width:72px; height:72px;}
}
`;
