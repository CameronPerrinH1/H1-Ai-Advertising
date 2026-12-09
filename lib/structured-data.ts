import type { FaqItem } from "@/components/home/faq-data";

/*
 * JSON-LD for every page: the business and the website on all of them, plus each page's own
 * nodes. The home page's FAQPage is built from the same list as the FAQ section.
 */

type Node = Record<string, unknown>;

const ORGANIZATION: Node = {
  "@type": "ProfessionalService",
  "@id": "https://h1aiadvertising.com/#organization",
  name: "H1 AI Advertising",
  url: "https://h1aiadvertising.com/",
  logo: {
    "@type": "ImageObject",
    url: "https://h1aiadvertising.com/assets/img/h1-ai-advertising-logo.svg",
  },
  image: "https://h1aiadvertising.com/og-image.jpg",
  description:
    "Google and Meta advertising and custom AI Community Concierges that turn local families into booked tours for senior living communities.",
  email: "hello@h1aiconsulting.com",
  telephone: "+1-303-225-9372",
  address: {
    "@type": "PostalAddress",
    streetAddress: "201 Columbine Street, Suite 300",
    addressLocality: "Denver",
    addressRegion: "CO",
    postalCode: "80206",
    addressCountry: "US",
  },
  founder: {
    "@type": "Person",
    name: "Erin Silva",
    jobTitle: "President & Founder",
  },
  parentOrganization: {
    "@type": "Organization",
    name: "H1 AI Consulting",
    url: "https://www.h1aiconsulting.com/",
  },
};

const WEBSITE: Node = {
  "@type": "WebSite",
  "@id": "https://h1aiadvertising.com/#website",
  url: "https://h1aiadvertising.com/",
  name: "H1 AI Advertising",
  publisher: {
    "@id": "https://h1aiadvertising.com/#organization",
  },
  inLanguage: "en-US",
};

export const graph = (...nodes: Node[]) => ({ "@context": "https://schema.org", "@graph": [ORGANIZATION, WEBSITE, ...nodes] });

export const faqPage = (items: FaqItem[]): Node => ({
  ...{
    "@type": "FAQPage",
    "@id": "https://h1aiadvertising.com/#faq",
    isPartOf: {
      "@id": "https://h1aiadvertising.com/#webpage",
    },
  },
  mainEntity: items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: typeof item.a === "string" ? item.a : item.a.join("; ") + "." },
  })),
});

export const HOME: Node[] = [
  {
    "@type": "WebPage",
    "@id": "https://h1aiadvertising.com/#webpage",
    url: "https://h1aiadvertising.com/",
    name: "AI Resident Acquisition for Senior Living — H1 AI Advertising",
    description:
      "Google and Meta ads that bring local families to your community, and a custom AI Community Concierge that gives them a guided tour and books qualified tours 24/7.",
    isPartOf: {
      "@id": "https://h1aiadvertising.com/#website",
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: "https://h1aiadvertising.com/og-image.jpg",
    },
    inLanguage: "en-US",
    about: {
      "@id": "https://h1aiadvertising.com/#organization",
    },
  },
  {
    "@type": "Service",
    "@id": "https://h1aiadvertising.com/#service",
    name: "AI Resident Acquisition System",
    serviceType: "Google and Meta advertising and AI community concierge for senior living",
    provider: {
      "@id": "https://h1aiadvertising.com/#organization",
    },
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Senior living communities",
    },
    description:
      "Targeted Google and Meta campaigns that bring local families to a custom AI Community Concierge on your website, which guides them through an immersive tour of your community and books tours in your existing CRM or calendar.",
  },
];

export const BOOK: Node[] = [
  {
    "@type": ["WebPage", "ContactPage"],
    "@id": "https://h1aiadvertising.com/book#webpage",
    url: "https://h1aiadvertising.com/book",
    name: "Book a Discovery Call — H1 AI Advertising",
    description:
      "Book a 30-minute discovery call with H1 AI Advertising. We’ll review your Google and Meta ads, website and tour booking, and show where families drop off.",
    isPartOf: {
      "@id": "https://h1aiadvertising.com/#website",
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: "https://h1aiadvertising.com/og-image.jpg",
    },
    inLanguage: "en-US",
    breadcrumb: {
      "@id": "https://h1aiadvertising.com/book#breadcrumb",
    },
  },
  {
    "@type": "BreadcrumbList",
    "@id": "https://h1aiadvertising.com/book#breadcrumb",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://h1aiadvertising.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Book a Discovery Call",
        item: "https://h1aiadvertising.com/book",
      },
    ],
  },
];

export const TERMS: Node[] = [
  {
    "@type": "WebPage",
    "@id": "https://h1aiadvertising.com/terms#webpage",
    url: "https://h1aiadvertising.com/terms",
    name: "Terms & Conditions — H1 AI Advertising",
    description:
      "The terms and conditions for the H1 AI Advertising website and services, including fees, data protection and the AI Community Concierge.",
    isPartOf: {
      "@id": "https://h1aiadvertising.com/#website",
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: "https://h1aiadvertising.com/og-image.jpg",
    },
    inLanguage: "en-US",
    breadcrumb: {
      "@id": "https://h1aiadvertising.com/terms#breadcrumb",
    },
  },
  {
    "@type": "BreadcrumbList",
    "@id": "https://h1aiadvertising.com/terms#breadcrumb",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://h1aiadvertising.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Terms & Conditions",
        item: "https://h1aiadvertising.com/terms",
      },
    ],
  },
];

export const PRIVACY: Node[] = [
  {
    "@type": "WebPage",
    "@id": "https://h1aiadvertising.com/privacy#webpage",
    url: "https://h1aiadvertising.com/privacy",
    name: "Privacy Policy — H1 AI Advertising",
    description: "How H1 AI Advertising collects, uses and protects information, including data handled by your AI Community Concierge.",
    isPartOf: {
      "@id": "https://h1aiadvertising.com/#website",
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: "https://h1aiadvertising.com/og-image.jpg",
    },
    inLanguage: "en-US",
    breadcrumb: {
      "@id": "https://h1aiadvertising.com/privacy#breadcrumb",
    },
  },
  {
    "@type": "BreadcrumbList",
    "@id": "https://h1aiadvertising.com/privacy#breadcrumb",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://h1aiadvertising.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Privacy Policy",
        item: "https://h1aiadvertising.com/privacy",
      },
    ],
  },
];
