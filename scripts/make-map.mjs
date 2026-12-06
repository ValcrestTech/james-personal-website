/**
 * Draws the Houston → Gulf map once and saves it, so the website doesn't load map tools.
 * Run with:  npm run map
 *
 * Writes:
 *   src/lib/assets/world-dots.svg  the land, as a soft dot pattern (no borders, no names)
 *   src/lib/map.ts                 where Houston and Dubai sit on that picture, and the curved route
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';

const W = 1200;
const H = 560;

const topo = JSON.parse(readFileSync('node_modules/world-atlas/land-110m.json', 'utf8'));
const land = feature(topo, topo.objects.land);

// frame the map from the western US to just past the Gulf
const projection = geoNaturalEarth1()
	.fitExtent(
		[
			[10, 10],
			[W - 10, H - 10]
		],
		{
			type: 'MultiPoint',
			coordinates: [
				[-122, 8],
				[72, 8],
				[-122, 60],
				[72, 60],
				[-25, 64]
			]
		}
	)
	.clipExtent([
		[0, 0],
		[W, H]
	]);

const path = geoPath(projection);
const landPath = path(land);

const round = (n) => Math.round(n * 10) / 10;
const houston = projection([-95.37, 29.76]).map(round);
const dubai = projection([55.27, 25.2]).map(round);

// a gentle curve from Houston to Dubai, lifted above the straight line between them
const mid = [(houston[0] + dubai[0]) / 2, (houston[1] + dubai[1]) / 2];
const lift = Math.hypot(dubai[0] - houston[0], dubai[1] - houston[1]) * 0.24;
const control = [round(mid[0]), round(mid[1] - lift)];
const route = `M${houston[0]} ${houston[1]} Q${control[0]} ${control[1]} ${dubai[0]} ${dubai[1]}`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">
<defs><pattern id="d" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.3" fill="#ebeae6" fill-opacity="0.32"/></pattern></defs>
<path d="${landPath}" fill="url(#d)"/>
</svg>
`;

writeFileSync('src/lib/assets/world-dots.svg', svg);
writeFileSync(
	'src/lib/map.ts',
	`// Made by scripts/make-map.mjs — run "npm run map" to redraw.
export const map = {
	width: ${W},
	height: ${H},
	houston: [${houston}] as [number, number],
	dubai: [${dubai}] as [number, number],
	route: '${route}'
};
`
);

console.log('map saved', { houston, dubai, bytes: svg.length });
