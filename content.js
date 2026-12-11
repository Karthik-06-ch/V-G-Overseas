/**
 * Central business content configuration for V&G Overseas Education and UK Tourist Visa.
 * Edit values here to update text, links, ratings, services, countries, and steps across the site.
 */
window.SITE_CONTENT = {
  previewBanner: "Preview for V&G Overseas Education. Sample design, not their live website.",

  brand: {
    fullName: "V&G Overseas Education and UK Tourist Visa",
    shortName: "V&G Overseas Education",
    // Stored in one config field as requested
    wordmark: {
      title: "V&G",
      subtitle: "Overseas Education"
    },
    footerBigText: "V&G Overseas",
    tagline: "UK-focused study abroad counselling and UK tourist visa assistance in Meerut Cantt.",
    cityLabel: "Meerut Cantt · Uttar Pradesh"
  },

  contact: {
    address: "Subhash Puri, Kanker Khera, Meerut Cantt, Meerut, Uttar Pradesh 250001",
    shortAddress: "Subhash Puri, Kanker Khera, Meerut Cantt",
    phoneDisplay: "099970 59007",
    phoneHref: "tel:+919997059007",
    whatsappNumber: "919997059007",
    whatsappHref: "https://wa.me/919997059007",
    hours: "Open today until 6 PM",
    directionsHref: "https://www.google.com/maps/search/?api=1&query=V%26G+Overseas+Education+Meerut+Cantt",
    googleReviewsHref: "https://www.google.com/maps/search/?api=1&query=V%26G+Overseas+Education+Meerut+Cantt",
    facebookHref: "https://www.facebook.com/vgoverseas/",
    justdialHref: "https://www.justdial.com/Meerut/VG-Overseas-Education-Kanker-Khera/9999PX121-X121-240418183359-R6L1_BZDET"
  },

  nav: {
    links: [
      { label: "Services", href: "#services" },
      { label: "Countries", href: "#countries" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Reviews", href: "#reviews" },
      { label: "Contact", href: "#contact" }
    ],
    ctaLabel: "Chat on WhatsApp"
  },

  hero: {
    badge: "Study abroad & UK tourist visa · Meerut",
    headlineStart: "UK-focused study abroad & tourist visa",
    headlineItalic: "guidance",
    headlineEnd: "from Meerut.",
    subtitle:
      "Clear admissions advisory for the UK, Canada, Australia and Germany, alongside dedicated UK tourist visa assistance from V&G Overseas Education.",
    primaryCta: "Chat on WhatsApp",
    secondaryCta: "Call now",
    image: {
      src: "images/hero.webp",
      width: 2048,
      height: 1152,
      alt: "Study desk with laptop, green notebook and brass globe beside a sunlit window (Illustrative photo, not our office)"
    },
    sideCard: {
      status: "Open today until 6 PM",
      title: "Visit our Meerut Cantt office",
      description: "Subhash Puri, Kanker Khera, Meerut Cantt, Meerut, Uttar Pradesh 250001",
      actionLabel: "Get directions"
    }
  },

  ratingsStripLabel: "Public ratings across directories",

  ratings: [
    { source: "Google", score: "5.0", count: "33 reviews", href: "https://www.google.com/maps/search/?api=1&query=V%26G+Overseas+Education+Meerut+Cantt" },
    { source: "Justdial", score: "4.9/5", count: "34 votes", href: "https://www.justdial.com/Meerut/VG-Overseas-Education-Kanker-Khera/9999PX121-X121-240418183359-R6L1_BZDET" },
    { source: "Likeme", score: "4.7/5", count: "6 votes", href: null },
    { source: "Facebook", score: "5/5", count: "7 votes", href: "https://www.facebook.com/vgoverseas/" }
  ],

  about: {
    eyebrow: "(01) ABOUT US",
    statementLead: "V&G Overseas Education and UK Tourist Visa is an educational and visa consultancy in Meerut Cantt.",
    statementMuted:
      "We help students shortlist overseas courses and prepare university applications, and assist visitors planning a UK tourist visa.",
    highlights: [
      {
        title: "UK First",
        text: "Primary focus on UK higher education admissions and UK tourist visa guidance."
      },
      {
        title: "Four Destinations",
        text: "Study abroad guidance covering the UK, Canada, Australia and Germany."
      },
      {
        title: "Local Access",
        text: "In-person consultations in Subhash Puri, Kanker Khera, Meerut Cantt."
      }
    ]
  },

  servicesSection: {
    eyebrow: "(02) SERVICES",
    headingStart: "Guidance built for",
    headingItalic: "clear",
    headingEnd: "applications.",
    intro: "Two dedicated services tailored for students heading abroad and travellers applying for a UK visit.",
    items: [
      {
        number: "01.",
        variant: "sage",
        title: "Study abroad counselling and admissions advisory",
        description:
          "One-to-one counselling to shortlist courses and destinations across the UK, Canada, Australia and Germany, followed by structured application and document support.",
        tags: ["Course shortlisting", "Admissions advisory", "Document support"],
        image: {
          src: "images/service-study.webp",
          width: 1792,
          height: 1344,
          alt: "World map, open notebook and laptop arranged for study planning (Illustrative photo, not our office)"
        }
      },
      {
        number: "02.",
        variant: "forest",
        title: "UK tourist visa assistance",
        description:
          "Practical assistance for UK visitor visa applicants in Meerut, helping organise supporting documents and prepare a clear, accurate visa submission.",
        tags: ["UK visitor visa", "Document checklist", "Filing guidance"],
        image: {
          src: "images/service-visa.webp",
          width: 1792,
          height: 1344,
          alt: "Dark green expanding document folder, passport booklet and stationery (Illustrative photo, not our office)"
        }
      }
    ]
  },

  countriesSection: {
    eyebrow: "(03) DESTINATIONS",
    headingStart: "UK first, alongside",
    headingMuted: "Canada, Australia and Germany.",
    footnote: "Destination scope offered by V&G Overseas Education, Meerut.",
    items: [
      {
        name: "United Kingdom",
        badge: "Primary focus",
        line: "Core focus for both UK university admissions advisory and UK tourist visa assistance.",
        featured: true,
        image: {
          src: "images/dest-uk.webp",
          width: 1408,
          height: 1760,
          alt: "Tower Bridge over the River Thames in London mist (Illustrative photo, not our office)"
        }
      },
      {
        name: "Canada",
        badge: "Study abroad",
        line: "Study abroad counselling for Canadian college and university course applications.",
        featured: false,
        image: {
          src: "images/dest-canada.webp",
          width: 1408,
          height: 1760,
          alt: "Toronto skyline and CN Tower seen across the water at dusk (Illustrative photo, not our office)"
        }
      },
      {
        name: "Australia",
        badge: "Study abroad",
        line: "Admissions advisory and application guidance for Australian study programmes.",
        featured: false,
        image: {
          src: "images/dest-australia.webp",
          width: 1408,
          height: 1760,
          alt: "Sydney Opera House beside calm harbour water in warm morning light (Illustrative photo, not our office)"
        }
      },
      {
        name: "Germany",
        badge: "Study abroad",
        line: "Course shortlisting and admissions support for higher education in Germany.",
        featured: false,
        image: {
          src: "images/dest-germany.webp",
          width: 1408,
          height: 1760,
          alt: "Heidelberg Old Bridge and hillside castle in soft mist (Illustrative photo, not our office)"
        }
      }
    ]
  },

  howItWorks: {
    eyebrow: "(04) HOW IT WORKS",
    headingStart: "Four clear",
    headingItalic: "steps",
    headingEnd: "to start.",
    intro: "A structured path from your first enquiry in Meerut to organised applications and visa guidance.",
    steps: [
      {
        label: "01 — STEP ONE",
        title: "Free counselling chat",
        description: "Speak with us at our Kanker Khera office, by phone or on WhatsApp about your goals."
      },
      {
        label: "02 — STEP TWO",
        title: "Shortlist of courses and countries",
        description: "Narrow down fitting courses and destinations across the UK, Canada, Australia or Germany."
      },
      {
        label: "03 — STEP THREE",
        title: "Application and documents support",
        description: "Organise your academic records, forms and supporting documents carefully."
      },
      {
        label: "04 — STEP FOUR",
        title: "Visa guidance",
        description: "Follow clear guidance for your student visa or UK tourist visa application."
      }
    ]
  },

  trustSection: {
    eyebrow: "(05) REVIEWS & RATINGS",
    heading: "Public ratings",
    statementLead: "Independent ratings published across Google, Justdial, Likeme and Facebook.",
    statementMuted: "View our public listings directly to read reviews shared by clients.",
    googleCta: "Read our Google reviews",
    justdialCta: "View on Justdial",
    facebookCta: "Visit Facebook page"
  },

  contactSection: {
    eyebrow: "(06) CONTACT",
    headingStart: "Let's discuss your",
    headingItalic: "plans.",
    intro: "Reach us by phone, visit our office in Meerut Cantt, or send an enquiry directly to our WhatsApp.",
    formTitle: "Send a WhatsApp enquiry",
    formSubtitle: "Fill in your details below to open WhatsApp with your message pre-filled.",
    formPrivacyNote: "No account required. Opens WhatsApp directly.",
    formSubmitLabel: "Chat on WhatsApp",
    countryOptions: [
      "United Kingdom (Study)",
      "United Kingdom (Tourist Visa)",
      "Canada",
      "Australia",
      "Germany"
    ]
  },

  ctaBanner: {
    badge: "Open today until 6 PM · Meerut Cantt",
    headingStart: "Ready to plan your",
    headingItalic: "next",
    headingEnd: "step?",
    subtitle: "Message V&G Overseas Education on WhatsApp or call 099970 59007 to arrange a free counselling chat.",
    primaryCta: "Chat on WhatsApp",
    secondaryCta: "Get directions"
  },

  stickyMobileBar: {
    callLabel: "Call",
    whatsappLabel: "WhatsApp",
    directionsLabel: "Directions"
  }
};
