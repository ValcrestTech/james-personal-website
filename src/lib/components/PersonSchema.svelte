<script lang="ts">
	/**
	 * Tells search engines who James is and which profiles belong to him (schema.org "Person").
	 * Profiles left empty in content.ts are skipped.
	 */
	import portrait from '#lib/assets/portrait.jpg';
	import { profiles, site } from '#lib/content.ts';

	const schema = {
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: site.name,
		url: site.url,
		image: new URL(portrait, site.url).href,
		jobTitle: site.role,
		worksFor: {
			'@type': 'Organization',
			name: site.firm,
			url: 'https://www.entoro.com'
		},
		email: `mailto:${site.email}`,
		telephone: '+1-858-248-6483',
		address: {
			'@type': 'PostalAddress',
			streetAddress: site.office[0],
			addressLocality: 'Houston',
			addressRegion: 'TX',
			postalCode: '77024',
			addressCountry: 'US'
		},
		alumniOf: { '@type': 'CollegeOrUniversity', name: 'Arizona State University' },
		hasCredential: [
			{ '@type': 'EducationalOccupationalCredential', name: 'FINRA Series 7' },
			{ '@type': 'EducationalOccupationalCredential', name: 'FINRA Series 63' }
		],
		identifier: { '@type': 'PropertyValue', propertyID: 'FINRA CRD', value: site.crd },
		sameAs: [profiles.linkedin, profiles.entoroBio, profiles.brokercheck, profiles.crunchbase].filter(
			Boolean
		)
	};

	// "<" is escaped so the data can never close the tag early
	const tag = `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}<` + '/script>';
</script>

<svelte:head>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html tag}
</svelte:head>
