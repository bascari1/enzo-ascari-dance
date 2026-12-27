import { site, prices, istdLine } from './site.js';

const U = site.url;
export const ids = { school: `${U}/#school`, enzo: `${U}/#enzo`, site: `${U}/#website` };

const address = () => ({
  '@type': 'PostalAddress',
  ...(site.streetAddress && { streetAddress: site.streetAddress }),
  addressLocality: site.city,
  addressRegion: site.region,
  ...(site.postalCode && { postalCode: site.postalCode }),
  addressCountry: 'US',
});

export function baseGraph(areaServed = []) {
  const sameAs = Object.values(site.profiles).filter(Boolean);
  return [
    {
      '@type': 'WebSite',
      '@id': ids.site,
      url: `${U}/`,
      name: site.name,
      publisher: { '@id': ids.school },
    },
    {
      '@type': ['DanceSchool', 'LocalBusiness'],
      '@id': ids.school,
      name: site.name,
      url: `${U}/`,
      image: `${U}/enzo.jpg`,
      logo: `${U}/favicon.svg`,
      description: `Wedding first dance, ballroom and Latin dance lessons in ${site.city}, New Jersey with ${site.person}, an instructor with ${site.yearsTeaching} years of experience.`,
      address: address(),
      ...(site.phone && { telephone: site.phone }),
      ...(site.email && { email: site.email }),
      priceRange: `$${prices.private}–$${prices.signature.price}`,
      areaServed: areaServed.length
        ? areaServed
        : site.counties.map((c) => ({ '@type': 'AdministrativeArea', name: `${c} County, NJ` })),
      founder: { '@id': ids.enzo },
      ...(sameAs.length && { sameAs }),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Dance lessons',
        itemListElement: [
          { '@type': 'Offer', name: `${prices.essentials.name} wedding dance package`, price: String(prices.essentials.price), priceCurrency: 'USD', description: `${prices.essentials.lessons} private ${prices.lessonMinutes}-minute lessons with custom choreography and practice videos` },
          { '@type': 'Offer', name: `${prices.signature.name} wedding dance package`, price: String(prices.signature.price), priceCurrency: 'USD', description: `${prices.signature.lessons} private lessons with custom choreography, practice videos, a song edit and DJ cue notes` },
          { '@type': 'Offer', name: 'Private dance lesson', price: String(prices.private), priceCurrency: 'USD', description: `${prices.lessonMinutes}-minute private ballroom, Latin, salsa or bachata lesson` },
        ],
      },
    },
    {
      '@type': 'Person',
      '@id': ids.enzo,
      name: site.person,
      jobTitle: 'Ballroom and Latin dance instructor',
      image: `${U}/enzo.jpg`,
      description: `${site.person} has taught ballroom and Latin dance in New Jersey for ${site.yearsTeaching} years. ${istdLine()} for ${site.istdYears} years. Placed third at the New England State Championships and second at the Mid-Atlantic State Championships; former theatrical performer.`,
      knowsAbout: ['Wedding first dance choreography', 'Waltz', 'Foxtrot', 'Rumba', 'Cha-cha', 'Salsa', 'Bachata', 'Quinceañera vals'],
      memberOf: { '@type': 'Organization', name: 'Imperial Society of Teachers of Dancing' },
      worksFor: { '@id': ids.school },
    },
  ];
}

export function faqSchema(faqs) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
}

export function crumbsSchema(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${U}${it.href}` })),
  };
}

export function serviceSchema({ name, description, path, area }) {
  return {
    '@type': 'Service',
    name,
    description,
    url: `${U}${path}`,
    provider: { '@id': ids.school },
    areaServed: area || site.counties.map((c) => `${c} County, NJ`),
  };
}

export function videoSchema(f) {
  return {
    '@type': 'VideoObject',
    name: `${site.person}: ${f.title} (${f.yr})`,
    description: f.desc,
    ...(f.provider === 'youtube' && {
      thumbnailUrl: `https://i.ytimg.com/vi/${f.id}/hqdefault.jpg`,
      embedUrl: `https://www.youtube-nocookie.com/embed/${f.id}`,
    }),
    contentUrl: f.url,
  };
}
