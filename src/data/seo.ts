import { BUSINESS } from "./business";

export function buildStructuredData(
  siteOrigin: string,
  pathname: string,
  title: string,
  description: string
) {
  const canonical = `${siteOrigin}${pathname}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NailSalon",
        "@id": `${siteOrigin}/#nailsalon`,
        name: BUSINESS.name,
        description,
        url: siteOrigin,
        image: `${siteOrigin}/og-image.jpg`,
        priceRange: "$$",
        telephone: BUSINESS.phoneE164,
        paymentAccepted: "Cash, Credit Card, Debit Card",
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS.street,
          addressLocality: BUSINESS.city,
          addressRegion: BUSINESS.state,
          postalCode: BUSINESS.zip,
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: BUSINESS.lat,
          longitude: BUSINESS.lng,
        },
        hasMap: BUSINESS.mapsUrl,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "10:00",
            closes: "19:00",
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: BUSINESS.rating,
          reviewCount: String(BUSINESS.reviewCount),
        },
        amenityFeature: [
          {
            "@type": "LocationFeatureSpecification",
            name: "Wheelchair accessible entrance",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Wheelchair accessible parking lot",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Wheelchair accessible restroom",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Accepts walk-ins",
            value: true,
          },
        ],
        makesOffer: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Sculpted Acrylic Nails & Fills" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "SNS & OPI Dip Powder Manicures" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Signature & Deluxe Spa Pedicures" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Eyebrow & Facial Waxing" } },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
        about: { "@id": `${siteOrigin}/#nailsalon` },
      },
    ],
  };
}
