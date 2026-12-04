export const siteUrl = 'https://days-until.michaelbonner.dev/';
export const websiteId = `${siteUrl}#website`;
export const author = {
	'@type': 'Person',
	name: 'Michael Bonner',
	url: 'https://michaelbonner.dev'
};

export const website = {
	'@type': 'WebSite',
	'@id': websiteId,
	name: 'Days Until',
	url: siteUrl,
	inLanguage: 'en',
	author
};

// Escapes `<` so values can never close the script tag early.
export const jsonLdScript = (data: object) =>
	`<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c')}</${'script'}>`;
