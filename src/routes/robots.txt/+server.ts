// Tells search engines they may read every page, and where the page list is.
import { site } from '#lib/content.ts';

export const prerender = true;

export function GET() {
	const body = `User-agent: *\nDisallow:\n\nSitemap: ${site.url}/sitemap.xml\n`;
	return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
}
