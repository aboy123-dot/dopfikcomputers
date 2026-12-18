export interface TeamMember {
  id: string;
  name: string;
  role: string;
  phone: string;
  telHref: string;
  image?: string;
  initials: string;
  bio: string;
  badgeColor: string;
  defaultCardNumber: string;
  defaultIssuedDate: string;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  highlight: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  metrics: { label: string; value: string }[];
}

export interface ServiceItem {
  id: string;
  category: string;
  title: string;
  description: string;
  features: string[];
  image?: string;
  imageAlt?: string;
  turnaround: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  context: string;
  serviceTag: string;
  rating: number;
}

export const COMPANY_INFO = {
  name: "Dopfik Computer Center",
  shortName: "Dopfik",
  tagline: "Cyber Café • Typesetting • Documentations • Graphics & Tech",
  address: "DSC Township, White Steel Town, Warri, Delta State",
  shortAddress: "DSC Township, White Steel Town, Warri",
  state: "Delta State, Nigeria",
  directorName: "Mr. Domkpa Dominic",
  directorPhone: "+234 803 713 7065",
  managerPhone: "+234 705 651 7705",
  establishedLabel: "Trusted in DSC Warri for over a decade",
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "cyber-hub",
    eyebrow: "DSC Township, White Steel Town • Warri",
    headline: "Fast Cyber Café & Verified Online Registrations",
    subheadline:
      "One of the longest-running business centers in DSC Warri. Reliable high-speed browsing, JAMB/WAEC/NYSC portals, CAC filings, and everyday digital access.",
    highlight: "Always Online",
    ctaLabel: "Explore Services",
    ctaHref: "#services",
    image: "/images/service-cybercafe.jpg",
    imageAlt: "Modern Nigerian cyber café workspace at Dopfik Computer Center in Warri",
    metrics: [
      { label: "Location", value: "White Steel Town" },
      { label: "Uptime Focus", value: "99.4% Reliable" },
    ],
  },
  {
    id: "typesetting-docs",
    eyebrow: "Precision Documentation Studio",
    headline: "Executive Typesetting, Printing & Binding",
    subheadline:
      "From university theses and industrial technical reports to corporate proposals and official letters—formatted accurately, printed crisply, and bound to last.",
    highlight: "Zero-Error Formatting",
    ctaLabel: "View Documentation",
    ctaHref: "#services",
    image: "/images/service-typesetting.jpg",
    imageAlt: "Professional Nigerian operator formatting and binding documents at Dopfik Computer Center",
    metrics: [
      { label: "Turnaround", value: "Same-Day Print" },
      { label: "Finish", value: "Spiral & Comb" },
    ],
  },
  {
    id: "graphics-branding",
    eyebrow: "Creative Visual Identity",
    headline: "Sharp Graphics Design That Stands Out",
    subheadline:
      "Logos, event flyers, company profiles, ID cards, flex banners, and print-ready marketing materials crafted for businesses and organizations across Delta State.",
    highlight: "Print & Digital Ready",
    ctaLabel: "See Design Capabilities",
    ctaHref: "#services",
    image: "/images/service-graphics.jpg",
    imageAlt: "Nigerian graphic designer crafting brand flyers and logos on a widescreen display",
    metrics: [
      { label: "Formats", value: "CMYK + Web" },
      { label: "Craft", value: "Bespoke Layouts" },
    ],
  },
  {
    id: "software-engineering",
    eyebrow: "Modern Tech & Verification",
    headline: "In-House Software & Digital Business Solutions",
    subheadline:
      "Beyond paper and print—our dedicated Software Engineer builds custom websites, business tools, and QR-verified digital systems right here in DSC Warri.",
    highlight: "Built in Warri",
    ctaLabel: "Verify or Issue ID",
    ctaHref: "#id-generator",
    image: "/images/service-cybercafe.jpg",
    imageAlt: "Digital workspace inside Dopfik Computer Center",
    metrics: [
      { label: "Engineering", value: "Web & Systems" },
      { label: "Verification", value: "Live QR IDs" },
    ],
  },
];

export const MARQUEE_ITEMS: string[] = [
  "Cyber Café & High-Speed Internet",
  "Professional Typesetting",
  "Corporate & Academic Documentations",
  "Graphics Design & Branding",
  "Color & Monochrome Laser Printing",
  "DSC Township • White Steel Town, Warri",
  "Spiral & Comb Binding",
  "Custom Web & Software Engineering",
  "QR-Verified Staff & Intern IDs",
  "Serving Delta State Since Day One",
];

export const SERVICES: ServiceItem[] = [
  {
    id: "cyber-cafe",
    category: "01 / Connectivity",
    title: "Cyber Café & Online Portal Services",
    description:
      "Fast, uninterrupted internet workstations with hands-on operator assistance for academic, government, and corporate online portals.",
    features: [
      "High-speed desktop browsing & cloud downloads",
      "JAMB, WAEC, NECO, NYSC & scholarship registrations",
      "NIN, Passport, Visa & corporate portal applications",
      "Email setup, PDF uploads & digital form verification",
    ],
    image: "/images/service-cybercafe.jpg",
    imageAlt: "Clients using clean desktop workstations at Dopfik Computer Center cyber café",
    turnaround: "Walk-in Immediate Access",
  },
  {
    id: "typesetting-documentation",
    category: "02 / Documentation",
    title: "Typesetting, Printing & Binding",
    description:
      "Clean, accurate typing and layout for Delta State students, engineers, legal professionals, and Steel Town businesses.",
    features: [
      "Project reports, seminar papers & academic theses",
      "CVs, cover letters, affidavits & official memos",
      "Sharp color & black-and-white laser printing",
      "Lamination, scanning, photocopying & spiral/comb binding",
    ],
    image: "/images/service-typesetting.jpg",
    imageAlt: "Documentation desk with commercial printer, comb binder, and bound reports",
    turnaround: "Express Same-Day Delivery",
  },
  {
    id: "graphics-design",
    category: "03 / Creative Studio",
    title: "Graphics Design & Brand Collateral",
    description:
      "Modern, print-accurate visual design for Warri businesses, churches, schools, and community events.",
    features: [
      "Business logos, letterheads & brand style kits",
      "Flyers, posters, banners & social media creatives",
      "Staff ID cards, certificates & invitation cards",
      "High-resolution CMYK pre-press preparation",
    ],
    image: "/images/service-graphics.jpg",
    imageAlt: "Graphic designer creating vector brand layouts and flyers in studio",
    turnaround: "24–48 Hour Concepts",
  },
  {
    id: "software-tech",
    category: "04 / Digital Engineering",
    title: "Software, Web & IT Support",
    description:
      "Custom websites, business digitization, QR verification systems, and technical troubleshooting handled in-house.",
    features: [
      "Modern Next.js & business landing websites",
      "QR-code verification & digital record tools",
      "System formatting, software setup & diagnostics",
      "Tech mentorship & internship training in DSC",
    ],
    turnaround: "Consult & Build In-House",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "dominic",
    name: "Mr. Domkpa Dominic",
    role: "Director",
    phone: "+234 803 713 7065",
    telHref: "tel:+2348037137065",
    image: "/images/team/dominic.jpg",
    initials: "DD",
    bio: "Founder & Executive Director guiding Dopfik Computer Center's decades-long standard of trust, accuracy, and community service in DSC Township.",
    badgeColor: "bg-slate-900 text-white",
    defaultCardNumber: "DOP-DSC-001",
    defaultIssuedDate: "2018-03-12",
  },
  {
    id: "ruth",
    name: "Miss Ruth .O",
    role: "Manager",
    phone: "+234 705 651 7705",
    telHref: "tel:+2347056517705",
    image: "/images/team/ruth.jpg",
    initials: "RO",
    bio: "Oversees daily center operations, client scheduling, quality control on corporate documentations, and smooth customer delivery.",
    badgeColor: "bg-blue-700 text-white",
    defaultCardNumber: "DOP-DSC-002",
    defaultIssuedDate: "2021-06-15",
  },
  {
    id: "emmanuel",
    name: "Mr. Emmanuel .I",
    role: "Software Engineer",
    phone: "07026874972",
    telHref: "tel:07026874972",
    image: "/images/team/emmanuel.jpg",
    initials: "EI",
    bio: "Leads web development, modern software engineering, digital verification infrastructure, and advanced IT solutions for clients.",
    badgeColor: "bg-indigo-700 text-white",
    defaultCardNumber: "DOP-DSC-003",
    defaultIssuedDate: "2023-02-01",
  },
  {
    id: "promise",
    name: "Miss Promise .O",
    role: "Operator",
    phone: "+234 902 253 5904",
    telHref: "tel:+2349022535904",
    image: "/images/team/promise.jpg",
    initials: "PO",
    bio: "Frontline cyber café and typesetting specialist delivering fast formatting, online registrations, scanning, and finishing.",
    badgeColor: "bg-emerald-700 text-white",
    defaultCardNumber: "DOP-DSC-004",
    defaultIssuedDate: "2024-04-10",
  },
  {
    id: "neche",
    name: "Miss Neche",
    role: "Intern",
    phone: "+234 810 767 2985",
    telHref: "tel:+2348107672985",
    initials: "NC",
    bio: "Computer operations & digital documentation intern supporting daily typesetting, client assistance, and graphic workflow.",
    badgeColor: "bg-amber-700 text-white",
    defaultCardNumber: "DOP-DSC-005",
    defaultIssuedDate: "2026-01-15",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "Dopfik Computer Center has been our go-to spot in White Steel Town for years. My engineering project typesetting, spiral binding, and final corrections were delivered spotless the same afternoon.",
    author: "Engr. Oghenekaro M.",
    context: "DSC Township, Warri",
    serviceTag: "Typesetting & Binding",
    rating: 5,
  },
  {
    id: "t2",
    quote:
      "Whenever I need fast internet for official applications or urgent printing in DSC, Miss Ruth and Miss Promise handle everything calmly without wasting time.",
    author: "Mrs. Ejiro Aghogho",
    context: "Business Owner, Steel Town",
    serviceTag: "Cyber Café & Docs",
    rating: 5,
  },
  {
    id: "t3",
    quote:
      "They designed our company flyers, staff ID cards, and even advised us on our web presence. Classic reliability combined with modern tech skills.",
    author: "Chinedu Okonkwo",
    context: "Udu / Warri Corridor",
    serviceTag: "Graphics & Tech",
    rating: 5,
  },
];

export const VOLUME_CHART_DATA = [
  { month: "Jan", docs: 74, cyber: 82 },
  { month: "Feb", docs: 80, cyber: 86 },
  { month: "Mar", docs: 88, cyber: 91 },
  { month: "Apr", docs: 84, cyber: 88 },
  { month: "May", docs: 92, cyber: 95 },
  { month: "Jun", docs: 96, cyber: 98 },
];
