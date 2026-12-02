// /llms.txt: índice del sitio para asistentes de IA (ver src/data/llms.ts).
import { llmsTxt } from '../data/llms';
export const GET = () => new Response(llmsTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
