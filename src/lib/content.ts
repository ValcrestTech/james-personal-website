/**
 * Everything written on the website lives in this one file.
 * Change the words here and the whole site updates.
 *
 * Wrap words in *stars* to show them in italics, e.g. 'The *Bakhit* Framework'.
 * Lines marked DRAFT were written for the site, not taken from the resume — check them.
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

	headline: {
		line1: 'Raising capital', // DRAFT
		line2: 'with care' // DRAFT — shown in italics
	},
	focus: ['Energy', 'Renewables', 'Defense', 'Critical Minerals'],
	intro:
		'Registered Representative at Entoro Securities in Houston, working on private placements for growth-stage companies.',

	description:
		'James Bakhit is a Registered Representative at Entoro Securities, LLC in Houston, TX, working on private placements for growth-stage companies in energy, renewables, defense and critical minerals.'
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
		description:
			'James Bakhit is a Registered Representative at Entoro Securities in Houston, working on private placements for growth-stage companies.'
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
	heading: 'Private capital for *growth-stage* companies.',
	// the ring graphic beside the heading
	glance: {
		label: 'Private placements',
		figure: '$5M–$50M',
		detail: 'Reg D 506(b) · 506(c) · Reg S'
	},
	facts: [
		{ label: 'Firm', value: 'Entoro Securities, LLC' },
		{ label: 'Role', value: 'Registered Representative' },
		{ label: 'Since', value: 'December 2024' },
		{ label: 'Based', value: 'Houston, TX' }
	],
	practice: [
		{
			title: 'Private placements',
			summary:
				'Raises of $5M to $50M under Reg D 506(b), 506(c) and Reg S for growth-stage companies in energy, renewables, defense and critical minerals.'
		},
		{
			title: 'Due diligence',
			summary: 'Close review of issuer business plans, financial models and offering documents.'
		},
		{
			title: 'Investor materials',
			summary:
				'Executive summaries, one-pagers and data rooms, prepared for firm compliance review before use.'
		},
		{
			title: 'Engagement to launch',
			summary:
				"Working with the firm's Managing Partner, compliance and operations teams on engagements, background checks and offering launch."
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
	{
		title: 'Tools',
		items: [
			'An AI deal workflow built on Claude, with custom skills for new-deal analysis, call scripts and investor materials',
			'Otter, SharePoint, Microsoft 365'
		]
	}
];

export const writing = {
	heading: 'The *Bakhit* Framework',
	summary: 'A two-part playbook on raising capital and building client relationships.',
	parts: [
		{
			numeral: 'I',
			title: 'Capital raising',
			summary: 'How a raise comes together — from the first conversation to a launched offering.' // DRAFT
		},
		{
			numeral: 'II',
			title: 'Client relationships',
			summary: 'How trust is earned and kept, long after a single deal has closed.' // DRAFT
		}
	]
};

export const about = {
	// DRAFT
	statement:
		'I work with growth-stage companies raising private capital in *energy, renewables, defense and critical minerals* — reading the plan closely, testing the model, and making sure every document is clear and reviewed before anyone sees it.',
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
	lede: "Send a note about what you're building, and James will get back to you.", // DRAFT
	formNote:
		"Please don't include account numbers or other sensitive details. Messages go to James's Entoro email and may be reviewed and kept by the firm."
};
