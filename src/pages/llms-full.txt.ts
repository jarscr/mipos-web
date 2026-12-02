// /llms-full.txt: el contenido del sitio en un solo Markdown para asistentes de IA (ver src/data/llms.ts).
import { llmsFullTxt } from '../data/llms';
export const GET = () => new Response(llmsFullTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
