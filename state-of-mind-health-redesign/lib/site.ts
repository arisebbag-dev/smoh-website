/** Single source of truth for verified practice facts. */
export const site = {
  name: "State of Mind Health",
  domain: "https://www.stateofmindhealth.com",
  tagline: "Let us bring out the real you.",
  // CONFIRMED by owner 2026-07-13: 7300 is correct (legacy site displayed 7330 in error).
  phoneDisplay: "(845) 653-7300",
  phoneHref: "tel:+18456537300",
  email: "office@stateofmindhealth.com",
  address: {
    street: "222 NY-59, Suite 304",
    building: "Ramapo Medical & Professional Building",
    city: "Suffern",
    state: "NY",
    zip: "10901",
  },
  // CONFIRMED by owner 2026-07-13: telehealth for patients located in New York only.
  telehealth: "Telehealth for patients located in New York",
  provider: {
    name: "Nechama Keller-Sabel",
    credential: "PMHNP-BC",
    title: "Board Certified Psychiatric Mental Health Nurse Practitioner",
    minAge: 7,
  },
  hours: "Flexible scheduling, including options around school and work — call for current availability.",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=State+of+Mind+Health+222+NY-59+Suite+304+Suffern+NY+10901",
  reviewUrl: "https://www.google.com/maps/search/State+of+Mind+Health+Suffern+NY",
} as const;

export const ctas = {
  primary: { label: "Request a New Patient Consultation", href: "/request-consultation" },
  call: { label: "Call the Office", href: site.phoneHref },
  approach: { label: "Explore Our Approach", href: "/approach" },
  expect: { label: "Learn What to Expect", href: "/new-patients/what-to-expect" },
  resources: { label: "View Patient Resources", href: "/patient-resources" },
  refer: { label: "Refer a Patient", href: "/for-professionals" },
} as const;
