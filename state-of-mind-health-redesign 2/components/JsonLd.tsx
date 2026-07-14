import { site } from "@/lib/site";
import { faqs } from "@/lib/faqs";

/**
 * Structured data. Only verified facts are included — no ratings, reviews,
 * or invented attributes.
 */
export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": `${site.domain}/#organization`,
    name: site.name,
    url: site.domain,
    telephone: "+1-845-653-7300",
    email: site.email,
    medicalSpecialty: "Psychiatric",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.zip,
      addressCountry: "US",
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Rockland County, NY" },
      { "@type": "State", name: "New York" },
    ],
    employee: {
      "@type": "Person",
      name: site.provider.name,
      jobTitle: site.provider.title,
      alumniOf: "Hunter-Bellevue School of Nursing",
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function FaqJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs
      .filter((f) => !f.review) // only publish approved answers as structured data
      .map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
