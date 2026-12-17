// Blog de miPOS: un artículo por archivo Markdown en src/blog/<slug>.md (frontmatter: titulo, descripcion, fecha, resumen, faqs, borrador opcional).
// Las páginas, el índice, el sitemap, llms.txt y llms-full.txt salen de aquí.
export type Faq = { p: string; r: string };
export type Articulo = {
  slug: string; titulo: string; descripcion: string; fecha: string; resumen: string; faqs: Faq[];
  tituloSeo?: string; // <title> corto cuando el título pasa de 60 caracteres
  actualizado?: string; // fecha de la última revisión de fondo
  foto?: string; fotoAlt?: string; // foto real del artículo (ruta en cdn/img); sin ella queda el marcador
  Content: any; texto: string;
};

const modulos = import.meta.glob<{ frontmatter: Omit<Articulo, 'slug' | 'Content' | 'texto'>; Content: any }>('../blog/*.md', { eager: true });
const crudos = import.meta.glob<string>('../blog/*.md', { eager: true, query: '?raw', import: 'default' });

const sinFrontmatter = (md: string) => md.replace(/^---[\s\S]*?---\s*/, '');

export const ARTICULOS: Articulo[] = Object.entries(modulos)
  .map(([ruta, m]) => ({
    slug: ruta.split('/').pop()!.replace(/\.md$/, ''),
    ...m.frontmatter,
    faqs: m.frontmatter.faqs ?? [],
    Content: m.Content,
    texto: sinFrontmatter(crudos[ruta] ?? ''),
  }))
  .filter((a) => !(a as any).borrador) // `borrador: true` en el frontmatter lo deja sin publicar
  .sort((a, b) => (a.fecha < b.fecha ? 1 : -1));

// Autor de todos los artículos por ahora (su foto: marcador en cada artículo).
export const AUTOR = 'Alfredo';

export const fechaLarga = (iso: string) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('es-CR', { day: 'numeric', month: 'long', year: 'numeric' });
