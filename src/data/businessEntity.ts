/**
 * Centralized Business Entity, NAP (Name, Address, Phone) & Google Business Profile (GBP) Configuration
 * Single source of truth for Local SEO & Schema.org consistency across all pages.
 */

export const BUSINESS_ENTITY = {
  name: "Optiverse IT Solution Pvt. Ltd.",
  shortName: "Optiverse IT Solution",
  alternateNames: [
    "Optiverse IT Solution",
    "OptiverseIT",
    "OptiverseITSolution",
    "Optiverse ITS",
    "Optiverse IT Solutions",
    "Optiverse IT",
    "Optiverse I.T. Solution Pvt. Ltd.",
    "IT Solution Nepal",
  ],
  url: "https://optiverseits.com.np",
  logo: "https://optiverseits.com.np/images/optiverseitsolutioniconlogo.png",
  ogImage: "https://optiverseits.com.np/og-image.jpg",
  foundingDate: "2025",
  registration: {
    legalName: "Optiverse I.T. Solution Pvt. Ltd.",
    legalNameNepali: "ओप्टिभर्स आइ.टि. सोलुसन प्रा. लि.",
    registrationNo: "379341/82/83",
    panNo: "622486583",
    incorporationDate: "2025",
    incorporationDateBS: "2082 B.S.",
    act: "Companies Act, 2006 (Section 5, Sub-section 1)",
    issuingAuthority:
      "Office of the Company Registrar, Ministry of Industry, Commerce & Supplies, Government of Nepal",
    registeredOffice: "Lalitpur Metropolitan City - 04, Lalitpur, Bagmati Province, Nepal",
  },
  email: "optiverseitsolution@gmail.com",
  telephonePrimary: "+977-9803713931",
  telephonePrimaryHref: "+9779803713931",
  telephoneSecondary: "+977-9824790012",
  telephoneSecondaryHref: "+9779824790012",
  address: {
    streetAddress: "Pulchowk - Dhobighat Rd, Jawalakhel",
    addressLocality: "Lalitpur",
    addressRegion: "Bagmati Province",
    postalCode: "44700",
    addressCountry: "NP",
    fullDisplay: "Pulchowk - Dhobighat Rd, Jawalakhel, Lalitpur 44700, Nepal",
  },
  geo: {
    latitude: 27.6758637,
    longitude: 85.3077192,
  },
  openingHours: {
    days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
    display: "9:00 AM to 6:00 PM (Sunday to Friday)",
  },
  areaServed: [
    { "@type": "City", "name": "Lalitpur", "containedInPlace": { "@type": "Country", "name": "Nepal" } },
    { "@type": "City", "name": "Kathmandu", "containedInPlace": { "@type": "Country", "name": "Nepal" } },
    { "@type": "City", "name": "Bhaktapur", "containedInPlace": { "@type": "Country", "name": "Nepal" } },
    { "@type": "Country", "name": "Nepal" },
    { "@type": "AdministrativeArea", "name": "Bagmati Province" },
  ],
  targetLocationsText: "Lalitpur, Kathmandu, Bhaktapur & across Nepal",
  /**
   * Verified Google Business Profile (GBP) & Google Maps Links
   */
  gbp: {
    mapsUrl: "https://maps.app.goo.gl/FFD6Kj2N1bFB2dMi8",
    placeUrl:
      "https://www.google.com/maps/place/Optiverse+IT+Solution/@27.6758635,85.2981705,16z/data=!4m10!1m2!2m1!1sOptiverse+IT+Solution+Pvt.+Ltd.!3m6!1s0x39eb197b9b24a9dd:0xdeeb481255d59f1c!8m2!3d27.6758637!4d85.3077192!15sCh9PcHRpdmVyc2UgSVQgU29sdXRpb24gUHZ0LiBMdGQuWh8iHW9wdGl2ZXJzZSBpdCBzb2x1dGlvbiBwdnQgbHRkkgEUaW5mb3JtYXRpb25fc2VydmljZXPgAQA!16s%2Fg%2F11ypr76f59",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=27.6758637,85.3077192+(Optiverse%20IT%20Solution)&t=&z=17&ie=UTF8&iwloc=&output=embed",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=27.6758637,85.3077192",
  },
  social: {
    facebook:
      "https://www.facebook.com/people/Optiverse-IT-Solution-Pvt-Ltd/61583595820792/",
    instagram: "https://www.instagram.com/optiverseitsolution/",
    linkedin: "https://np.linkedin.com/company/optiverse-it-solution",
  },
} as const;

export function getLocalBusinessReference() {
  return {
    "@type": ["LocalBusiness", "ProfessionalService", "ITService"],
    "@id": `${BUSINESS_ENTITY.url}/#business`,
    "name": BUSINESS_ENTITY.name,
    "legalName": BUSINESS_ENTITY.registration.legalName,
    "taxID": BUSINESS_ENTITY.registration.panNo,
    "identifier": {
      "@type": "PropertyValue",
      "name": "Company Registration No. (Office of the Company Registrar, Nepal)",
      "value": BUSINESS_ENTITY.registration.registrationNo,
    },
    "foundingDate": BUSINESS_ENTITY.foundingDate,
    "url": BUSINESS_ENTITY.url,
    "telephone": BUSINESS_ENTITY.telephonePrimary,
    "email": BUSINESS_ENTITY.email,
    "image": BUSINESS_ENTITY.ogImage,
    "hasMap": BUSINESS_ENTITY.gbp.mapsUrl,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": BUSINESS_ENTITY.address.streetAddress,
      "addressLocality": BUSINESS_ENTITY.address.addressLocality,
      "addressRegion": BUSINESS_ENTITY.address.addressRegion,
      "postalCode": BUSINESS_ENTITY.address.postalCode,
      "addressCountry": BUSINESS_ENTITY.address.addressCountry,
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": BUSINESS_ENTITY.geo.latitude,
      "longitude": BUSINESS_ENTITY.geo.longitude,
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": BUSINESS_ENTITY.openingHours.days,
        "opens": BUSINESS_ENTITY.openingHours.opens,
        "closes": BUSINESS_ENTITY.openingHours.closes,
      },
    ],
    "areaServed": BUSINESS_ENTITY.areaServed,
  };
}
