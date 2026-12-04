/**
 * Everything written on the website lives in this one file.
 * Change the words here and the whole site updates.
 *
 * Wrap words in *stars* to show them in italics, e.g. 'The *Bakhit* Framework'.
 * Lines marked PLAN come from the Visibility Plan drafts (Dec 2026).
 * Lines marked DRAFT were written for the site and still need James's approval.
 */

export const site = {
	// The web address the site will live at. Update this once the domain is confirmed.
	url: 'https://jamesbakhit.com',

	name: 'James Bakhit',
	firstName: 'James',
	monogram: 'jb',
	role: 'Registered Representative',
	firm: 'Entoro Securities, LLC',
	location: 'Houston, TX',

	email: 'jbakhit@entoro.com',
	phone: '+1 858.248.6483',
	phoneHref: 'tel:+18582486483',
	office: ['7941 Katy Freeway, Suite 516', 'Houston, TX 77024'],
	linkedin: 'https://www.linkedin.com/in/james-bakhit-b39805333',

	crd: '7875097',
	brokercheck: 'https://brokercheck.finra.org/individual/summary/7875097',

	// PLAN
	headline: {
		line1: 'Capital to grow.',
		line2: 'A market to grow into.' // shown in italics
	},
	// PLAN — the spaced-out words under the headline, and the scrolling band on Home
	focus: ['Energy', 'Data Centers', 'Water', 'Defense'],
	// PLAN
	intro:
		'We at Entoro raise capital for US companies whose technology fits what the Gulf is investing in, and help them grow into the region.',

	description:
		'James Bakhit, Registered Representative at Entoro Securities in Houston. Capital and Gulf growth for US energy, data center, water and defense companies.'
};

/**
 * Profiles linked from the site and from the search-engine "Person" information.
 * Empty ones are simply left out until they exist.
 */
export const profiles = {
	linkedin: 'https://www.linkedin.com/in/james-bakhit-b39805333/',
	brokercheck: 'https://brokercheck.finra.org/individual/summary/7875097',
	entoroBio: '', // TODO: no bio page for James on entoro.com/about/the-entoro-team yet
	crunchbase: '' // TODO: no Crunchbase profile found yet
};

/** The main menu. The BrokerCheck link is added after these automatically. */
export const nav = [
	{ href: '/', label: 'Home' },
	{ href: '/about', label: 'About' },
	{ href: '/writing', label: 'Writing' },
	{ href: '/contact', label: 'Contact' }
];

/** Browser-tab titles and search-result descriptions for each page (keep descriptions under ~155 characters). */
export const pages = {
	home: {
		title: 'James Bakhit | Registered Representative, Entoro Securities',
		// PLAN
		description:
			'James Bakhit, Registered Representative at Entoro Securities in Houston. Capital and Gulf growth for US energy, data center, water and defense companies.'
	},
	about: {
		title: 'About James Bakhit | Entoro Securities, Houston',
		description:
			'Background, FINRA licenses (Series 7 and 63, CRD #7875097) and education of James Bakhit, Registered Representative at Entoro Securities.'
	},
	writing: {
		title: 'The Bakhit Framework | Writing by James Bakhit',
		description:
			'The Bakhit Framework: a two-part playbook by James Bakhit on raising capital and building client relationships.'
	},
	contact: {
		title: 'Contact James Bakhit | Entoro Securities, Houston',
		description:
			'Contact James Bakhit, Registered Representative at Entoro Securities, LLC. 7941 Katy Freeway, Suite 516, Houston, TX 77024.'
	}
};

/** Required wording for a FINRA-registered person. Keep these unless compliance says otherwise. */
export const disclosures = {
	firm: 'Securities offered through Entoro Securities, LLC, member FINRA/SIPC.',
	notAnOffer:
		'This website is for information only. It is not an offer to sell, or a solicitation of an offer to buy, any security. Any offering is made only through its official offering documents, and only where permitted by law.'
};

export const work = {
	label: 'What we do', // PLAN
	heading: 'Capital and *a Gulf market* for US companies.', // PLAN
	// the ring graphic beside the heading
	glance: {
		label: 'Private placements',
		figure: '$20M to $150M', // PLAN
		detail: 'Reg D 506(b) · 506(c) · Reg S'
	},
	facts: [
		{ label: 'Firm', value: 'Entoro Securities, LLC' },
		{ label: 'Role', value: 'Registered Representative' },
		{ label: 'Since', value: 'December 2024' },
		{ label: 'Based', value: 'Houston, TX' }
	],
	// PLAN — the four numbered rows
	practice: [
		{
			title: 'Need first',
			summary:
				'We start with what the Gulf is investing in: power and cooling in extreme heat, water, cleaner oil and gas, and security.'
		},
		{
			title: 'Find',
			summary:
				'City by city, we look for US companies with proven technology that fits. Houston came first, then San Diego, then the rest of the country.'
		},
		{
			title: 'Raise',
			summary:
				'Private placements of $20M to $150M under Reg D and Reg S, with investors from 30+ countries, including the Gulf through our Dubai (DIFC) presence. Every investor document goes through firm compliance review before use.'
		},
		{
			title: 'Grow',
			summary:
				"With our partners in the region, we work toward each company's first Gulf order. A first order is proof that makes the next raise easier."
		}
	]
};

export const toolkit = [
	{
		title: 'Structuring',
		items: [
			'Convertible notes',
			'SAFEs',
			'Secured royalty notes',
			'Equity with warrant coverage',
			'Secured bridge loans'
		]
	},
	{
		title: 'Diligence',
		items: [
			'Financial model review and stress tests',
			'Data room builds',
			'Term sheets',
			'Issuer intake and background checks'
		]
	},
	{
		title: 'Compliance',
		items: ['Reg D 506(b) and 506(c)', 'Reg S', 'FINRA Rules 2210, 2040, 3270 and 3280']
	},
	// PLAN
	{
		title: 'Cross-border',
		items: [
			'Reg S offerings',
			'Gulf investors through our Dubai (DIFC) presence',
			'Market entry in the Gulf'
		]
	},
	{
		title: 'Tools',
		items: ['Otter, SharePoint, Microsoft 365']
	}
];

export const writing = {
	heading: 'The *Bakhit* Framework',
	summary: 'A two-part playbook on raising capital and building client relationships.',
	parts: [
		{
			numeral: 'I',
			title: 'Capital raising',
			summary: 'How a raise comes together, from the first conversation to a launched offering.' // PLAN
		},
		{
			numeral: 'II',
			title: 'Client relationships',
			summary: 'How trust is earned and kept, long after a single deal has closed.' // DRAFT
		}
	]
};

export const about = {
	// PLAN
	statement:
		'We at Entoro find US companies whose technology fits what the Gulf is investing in, raise the capital they need, and help them grow into the region. My part: reading the plan closely, testing the model, and making sure every document is clear and reviewed before anyone sees it.',
	columns: [
		{
			title: 'Licenses',
			items: [
				{ main: 'FINRA Series 7', sub: 'General Securities Representative' },
				{ main: 'FINRA Series 63', sub: 'Uniform Securities Agent State Law' },
				{
					main: 'CRD #7875097',
					sub: 'View on FINRA BrokerCheck',
					href: 'https://brokercheck.finra.org/individual/summary/7875097'
				}
			]
		},
		{
			title: 'Education',
			items: [
				{ main: 'B.S. Economics', sub: 'Arizona State University' },
				{ main: 'Also attended', sub: 'California State University San Marcos' }
			]
		},
		{
			title: 'Up next',
			items: [
				{ main: 'FINRA Series 24', sub: 'General Securities Principal' },
				{ main: 'CFA Level I', sub: 'CFA Institute' }
			]
		}
	]
};

export const contact = {
	heading: "Let's talk about *what you're building.*", // DRAFT — footer call-to-action
	pageTitle: "Let's *talk.*", // DRAFT
	lede: "Send a note about what you're building and where you want to grow, and James will get back to you.", // PLAN
	formNote:
		"Please don't include account numbers or other sensitive details. Messages go to James's Entoro email and may be reviewed and kept by the firm."
};
