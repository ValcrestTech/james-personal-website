/**
 * The shapes each wave breathes between.
 * Every wave has a front shape ("main"), a lighter fold behind it ("back"),
 * and the top edge of the front shape ("crest") where the rim light sits.
 * Within one list, every shape uses the same drawing commands so they blend smoothly.
 */

export type Wave = { back: string[]; main: string[]; crest: string[] };

/** top-left corner behind the logo (viewBox 0 0 300 250) */
const cornerMain = [
	'M0 0 H232 C 214 6 198 30 180 54 C 152 90 108 98 72 120 C 38 142 18 176 0 212 Z',
	'M0 0 H248 C 228 14 210 46 188 72 C 156 108 106 114 66 140 C 32 164 14 198 0 236 Z',
	'M0 0 H218 C 204 2 190 20 174 42 C 148 76 110 86 76 106 C 42 126 20 158 0 190 Z'
];

export const corner: Wave = {
	main: cornerMain,
	back: [
		'M0 0 H274 C 256 10 240 38 220 64 C 188 104 138 112 98 138 C 58 164 30 200 0 242 Z',
		'M0 0 H286 C 266 6 248 30 228 56 C 196 96 148 106 106 130 C 64 154 34 190 0 226 Z',
		'M0 0 H262 C 246 16 228 46 206 74 C 174 112 124 122 86 148 C 50 172 26 206 0 248 Z'
	],
	crest: cornerMain.map((d) => d.replace(/^M0 0 H(\d+) /, 'M$1 0 ').replace(/ Z$/, ''))
};

/** big dune along the bottom of the hero (viewBox 0 0 1440 320); the front always ends at the bottom-left corner */
const duneMain = [
	'M0 320 C 110 306 210 246 410 232 C 600 218 760 296 960 270 C 1110 250 1180 128 1300 96 C 1360 80 1410 76 1440 75 L 1440 320 Z',
	'M0 320 C 140 290 250 210 450 192 C 640 176 790 258 990 234 C 1140 216 1210 80 1324 52 C 1376 40 1416 36 1440 36 L 1440 320 Z',
	'M0 320 C 90 314 180 270 370 262 C 560 254 720 320 930 300 C 1090 284 1160 172 1280 134 C 1346 114 1404 108 1440 108 L 1440 320 Z'
];

export const dune: Wave = {
	main: duneMain,
	back: [
		'M0 300 C 160 262 300 196 500 190 C 700 184 830 240 1030 214 C 1170 196 1236 84 1344 56 C 1392 44 1422 40 1440 40 L 1440 320 L 0 320 Z',
		'M0 312 C 150 284 280 232 470 228 C 670 224 800 280 1000 256 C 1140 238 1214 124 1326 92 C 1380 78 1416 74 1440 74 L 1440 320 L 0 320 Z',
		'M0 288 C 180 240 330 166 540 160 C 740 154 860 214 1060 188 C 1196 170 1256 52 1360 24 C 1402 14 1426 10 1440 10 L 1440 320 L 0 320 Z'
	],
	crest: duneMain.map((d) => d.replace(/ L 1440 320 Z$/, ''))
};

/** dark wave rising out of a light section, e.g. the top of the footer (viewBox 0 0 1440 150) */
const riseMain = [
	'M0 150 L0 96 C 180 40 360 18 560 50 C 760 82 900 128 1120 98 C 1260 78 1360 42 1440 30 L1440 150 Z',
	'M0 150 L0 74 C 200 22 380 34 590 70 C 790 104 920 112 1140 78 C 1280 58 1370 22 1440 12 L1440 150 Z',
	'M0 150 L0 114 C 160 62 340 10 540 34 C 740 58 880 140 1100 116 C 1240 100 1350 62 1440 50 L1440 150 Z'
];

export const rise: Wave = {
	main: riseMain,
	back: [
		'M0 150 L0 70 C 220 20 420 6 640 30 C 860 54 1000 96 1200 70 C 1320 54 1390 20 1440 8 L1440 150 Z',
		'M0 150 L0 92 C 200 40 400 26 620 50 C 840 74 980 112 1180 88 C 1300 74 1380 38 1440 26 L1440 150 Z',
		'M0 150 L0 56 C 240 12 440 2 660 22 C 880 42 1020 84 1220 58 C 1340 42 1400 12 1440 2 L1440 150 Z'
	],
	crest: riseMain.map((d) => d.replace(/^M0 150 L/, 'M').replace(/ L1440 150 Z$/, ''))
};

/** light wave rising out of a dark section (viewBox 0 0 1440 170) */
export const paperRise: Wave = {
	main: [
		'M0 170 L0 118 C 220 50 470 40 720 96 C 930 142 1120 150 1290 96 C 1360 74 1410 52 1440 40 L1440 170 Z',
		'M0 170 L0 94 C 240 32 490 62 750 116 C 950 156 1140 132 1310 76 C 1376 54 1416 34 1440 22 L1440 170 Z',
		'M0 170 L0 138 C 200 72 450 20 700 76 C 910 124 1100 164 1270 114 C 1346 92 1404 70 1440 60 L1440 170 Z'
	],
	back: [
		'M0 170 L0 88 C 240 28 500 24 760 68 C 970 104 1150 118 1310 70 C 1376 50 1414 32 1440 22 L1440 170 Z',
		'M0 170 L0 108 C 220 50 480 44 740 90 C 950 128 1130 136 1296 88 C 1366 68 1410 48 1440 38 L1440 170 Z',
		'M0 170 L0 70 C 260 16 520 8 780 50 C 990 84 1170 102 1326 56 C 1386 38 1420 20 1440 10 L1440 170 Z'
	],
	crest: []
};

/** fine light grain painted inside the dark shapes */
export const grainUri =
	"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1.3 -.42'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E";
