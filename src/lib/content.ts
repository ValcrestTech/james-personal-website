/**
 * Everything written on the website lives in this one file.
 * Change the words here and the whole site updates.
 *
 * Wrap words in *stars* to show them in italics, e.g. 'The *Bakhit* Framework'.
 * Lines marked PLAN come from the Visibility Plan drafts (Dec 2026).
 * Lines marked DRAFT were written for the site and still need James's approval.
 */

export const site = {
	// The site's own web address, used for link previews and search engines.
	// Keep the www: jamesbakhit.com forwards to it. No slash at the end.
	url: 'https://www.jamesbakhit.com',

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
	focus: ['Energy', 'Water', 'Defense'],
	// PLAN
	intro:
		"We at Entoro raise capital for US companies and give them a direct line to the Gulf's largest energy and government buyers.",

	description: 'Capital and a direct line into the Gulf for US energy, water and defense companies.'
};

/**
 * PLAN — the row of big gold numbers right under the hero. Words and numbers exactly as given.
 * Each one reads top to bottom: small words before, the big part, small words after.
 */
export const numbers = [
	{ pre: 'Since', big: '1992', post: '' },
	{ pre: '', big: '200+', post: 'deals' },
	{ pre: '', big: '$14 billion', post: 'in transactions' },
	{ pre: 'Investors from', big: '30+', post: 'countries' },
	{ pre: 'A presence in', big: 'Dubai', post: '(DIFC)' }
];

/** PLAN — the "What you get" cards on Home. icon: market, partner or next */
export const gains = {
	label: 'What you get',
	items: [
		{
			icon: 'market',
			title: "A market that's investing now",
			text: 'Gulf governments and national energy companies are investing heavily in power, water, cleaner oil and gas, and security.'
		},
		{
			icon: 'partner',
			title: 'A partner on the ground',
			text: 'Our partners in the region handle registration, demos, local delivery and service.'
		},
		{
			icon: 'next',
			title: 'A stronger next raise',
			text: 'A first Gulf order is proof, and we raise the next round with investors from 30+ countries.'
		}
	]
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
		// DRAFT
		description:
			'James Bakhit, Registered Representative at Entoro Securities in Houston. Capital and a line into the Gulf for US energy, water and defense companies.'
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
	// PLAN — the four stops on the gold route line. icon: access, structure, raise or grow
	route: [
		{
			icon: 'access',
			title: 'Access',
			summary:
				"Direct relationships at the top of the Gulf's energy and government sectors, through partners who have represented international companies in the region for about 20 years."
		},
		{
			icon: 'structure',
			title: 'Structure',
			summary: 'Companies come to us. We shape the raise and the move into the region as one plan.'
		},
		{
			icon: 'raise',
			title: 'Raise',
			summary:
				'Private placements of $20M to $150M under Reg D and Reg S, with investors from 30+ countries, including the Gulf through our Dubai (DIFC) presence. Every investor document goes through firm compliance review before use.'
		},
		{
			icon: 'grow',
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
		'We at Entoro raise capital for US companies whose technology fits what the Gulf is investing in, and give them a direct line into the region. My part: reading the plan closely, testing the model, and making sure every document is clear and reviewed before anyone sees it.',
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
	emailNote:
		"Please don't include account numbers or other sensitive details. Messages go to James's Entoro email and may be reviewed and kept by the firm."
};
