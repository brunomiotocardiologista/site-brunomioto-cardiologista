import { renderToStaticMarkup } from "react-dom/server";
import KairosMentoria, { KAIROS_TITULO } from "../client/src/pages/KairosMentoria";
import {
  KairosArtigo,
  KairosArtigosLista,
  TITULO_LISTA,
  artigosKairos,
} from "../client/src/pages/KairosArtigos";

/**
 * HTML e meta tags das páginas da Kairós, no servidor, para o Google ler sem
 * JavaScript. Usa os mesmos componentes do navegador: não existe segunda cópia
 * do texto para manter. Devolve null quando o endereço não existe (vira 404).
 */
export type PaginaKairos = {
  title: string;
  description: string;
  body: string;
  artigo?: { publicado: string; revisado: string; title: string; slug: string };
};

const FRASE_ANCORA =
  "Mentoria para o profissional de saúde que já entendeu que ser bom tecnicamente não é suficiente. Consultório, carreira e inteligência artificial na prática.";

export function paginaKairos(caminho: string): PaginaKairos | null {
  if (caminho === "/kairosmentoria") {
    return { title: KAIROS_TITULO, description: FRASE_ANCORA, body: renderToStaticMarkup(<KairosMentoria />) };
  }
  if (caminho === "/kairosmentoria/artigos") {
    if (!artigosKairos.length) return null;
    return {
      title: TITULO_LISTA,
      description:
        "Artigos do Dr. Bruno Mioto sobre gestão de consultório, carreira e inteligência artificial para médicos e outros profissionais de saúde.",
      body: renderToStaticMarkup(<KairosArtigosLista />),
    };
  }
  const slug = caminho.match(/^\/kairosmentoria\/artigos\/([^/]+)$/)?.[1];
  const artigo = artigosKairos.find((a) => a.slug === slug);
  if (!artigo) return null;
  return {
    title: `${artigo.title} | Kairós Mentoria`,
    description: artigo.description,
    body: renderToStaticMarkup(<KairosArtigo slug={artigo.slug} />),
    artigo,
  };
}

export { artigosKairos };
