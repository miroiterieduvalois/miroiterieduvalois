import { site, estConfirme } from '../config/site';
import { services } from '../data/services';
import { departementsIdf, villesIdf, villesOise, villesAisne } from '../data/zones';

export const ID_ENTREPRISE = `${site.url}/#entreprise`;

/** Données structurées de l'entreprise. Jamais d'aggregateRating ni de Review. */
export function schemaEntreprise() {
  const adresse: Record<string, string> = {
    '@type': 'PostalAddress',
    addressLocality: site.adresse.ville,
    postalCode: site.adresse.codePostal,
    addressRegion: 'Hauts-de-France',
    addressCountry: site.adresse.pays,
  };
  if (site.adresse.rue) adresse.streetAddress = site.adresse.rue;

  const sameAs = [site.google.ficheUrl, site.reseaux.facebook, site.reseaux.linkedin].filter(
    (v): v is string => typeof v === 'string' && estConfirme(v),
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': ID_ENTREPRISE,
    name: site.nom,
    description: 'Vitrier et miroitier à Crépy-en-Valois : bris de glace, double vitrage, vitrines, miroirs sur mesure, crédences et marquises dans l’Oise et en Île-de-France.',
    url: `${site.url}/`,
    telephone: site.contact.telephoneInternational,
    email: site.contact.email,
    logo: `${site.url}/logo.png`,
    image: `${site.url}/og-image.png`,
    address: adresse,
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Oise' },
      { '@type': 'AdministrativeArea', name: 'Île-de-France' },
      { '@type': 'AdministrativeArea', name: 'Aisne' },
      ...departementsIdf.map((d) => ({ '@type': 'AdministrativeArea', name: d.nom })),
      ...[...villesIdf, ...villesOise, ...villesAisne].map((v) => ({ '@type': 'City', name: v.nom })),
    ],
    ...(site.horaires.ouvert24h7j
      ? {
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
              opens: '00:00',
              closes: '23:59',
            },
          ],
        }
      : {}),
    sameAs,
    makesOffer: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.nom, url: `${site.url}/services/${s.slug}/` },
    })),
  };
}

export function schemaService(slug: string) {
  const s = services.find((x) => x.slug === slug)!;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.nom,
    serviceType: s.court,
    description: s.description,
    url: `${site.url}/services/${s.slug}/`,
    provider: { '@id': ID_ENTREPRISE },
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Oise' },
      { '@type': 'AdministrativeArea', name: 'Île-de-France' },
    ],
  };
}

export function schemaFaq(items: { q: string; r: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.r },
    })),
  };
}

export function schemaAriane(items: { nom: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.nom,
      item: new URL(it.url, site.url).href,
    })),
  };
}
