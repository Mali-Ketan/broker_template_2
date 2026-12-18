/* ==========================================================================
   config.js — BROKER CONFIGURATION (public, non-sensitive values only)
   --------------------------------------------------------------------------
   Centralized configuration for Insurance Brokers Pvt. Ltd. (Template 2)
   Complies with IRDAI Direct Broker Regulations and Fiduciary Standards.
   ========================================================================== */

window.brokerConfig = {
  company: {
    name: "Beyondsure Brokers Pvt. Ltd.",
    shortName: "Beyondsure",
    tagline: "Insurance Guidance · Policy Support · Claims Assistance",
    logo: "",                                // Empty = text logo with icon mark
    logoIcon: "fa-shield-halved",
    favicon: "assets/images/logo/favicon.svg",
    domain: "[Website Domain]",
    foundedYear: "[Year Established]",
    description: "An IRDAI-registered insurance broker helping individuals, families and businesses understand their insurance options, choose suitable cover from multiple insurers, and get support with policy servicing, renewals and claims."
  },

  theme: {
    primary: "#0057B8",
    primaryDark: "#003F86",
    secondary: "#0A2A43",
    accent: "#FFB400",
    dark: "#0E1116",
    fontDisplay: "Plus Jakarta Sans",
    fontBody: "Inter"
  },

  contact: {
    phone: "+91 79 4000 8899",
    phoneRaw: "+917940008899",
    email: "demo@insurancebrokers.com",
    whatsapp: "917940008899",                // digits only, with country code, no "+"
    address: "402, Signature Square, SG Highway, Bodakdev, Ahmedabad, Gujarat 380054",
    city: "Ahmedabad, Gujarat",
    hours: "Mon – Sat: 9:30 AM – 6:30 PM IST",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117498.4069818815!2d72.48325983758156!3d23.03006421316086!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e848aba5bd449%3A0x4fcedd11614f6516!2sAhmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"                          // optional Google Maps embed URL
  },

  social: {
    facebook: "#",
    instagram: "#",
    linkedin: "#",
    youtube: "#",
    x: "#"
  },

  /* Feature flags — false hides the product everywhere (menu, cards, quote tabs, footer, pages links) */
  features: {
    health: true,
    car: true,
    bike: true,
    life: true,
    term: true,
    travel: true,
    accident: true,
    business: true,
    claims: true,
    blog: true,
    careers: true,
    partners: true,
    login: false,
    whatsapp: true,
    stickyMobileCta: true        // mobile bottom bar: Call + Talk to an Advisor
  },

  /* Trust statistics — enter REAL, verifiable figures only.
     While a value is 0 the counter is hidden and the qualitative trust points are shown instead. */
  stats: {
    customers: 0,           // customers served — to be supplied by the broker
    policies: 0,            // policies serviced — to be supplied by the broker
    insurers: 0,            // insurer partners — to be supplied by the broker
    claimsSupported: 0      // claims supported — to be supplied by the broker
  },

  /* Insurer partners — indicative list; keep only insurers the broker actually has arrangements with */
  partners: [
    { name: "HDFC ERGO General Insurance", logo: "assets/images/partners/hdfc-ergo.svg" },
    { name: "ICICI Lombard General Insurance", logo: "assets/images/partners/icici-lombard.svg" },
    { name: "Star Health & Allied Insurance", logo: "assets/images/partners/star-health.svg" },
    { name: "Tata AIG General Insurance", logo: "assets/images/partners/tata-aig.png" },
    // { name: "Bajaj Allianz General Insurance", logo: "assets/images/partners/bajaj-allianz.svg" },
    { name: "Care Health Insurance", logo: "assets/images/partners/care-health.svg" },
    { name: "Niva Bupa Health Insurance", logo: "assets/images/partners/niva-bupa.svg" },
    { name: "SBI General Insurance", logo: "assets/images/partners/sbi-general.webp" },
    { name: "HDFC Life Insurance", logo: "assets/images/partners/hdfc-life.png" },
    { name: "ICICI Prudential Life Insurance", logo: "assets/images/partners/icici-pru-life.svg" },
    { name: "Axis Max Life Insurance", logo: "assets/images/partners/max-life.svg" },
    { name: "New India Assurance", logo: "assets/images/partners/new-india-assurance.svg" },
    { name: "Life Insurance Corporation of India (LIC)", logo: "assets/images/partners/lic.svg" },
    { name: "National Insurance Company", logo: "assets/images/partners/national-insurance.svg" },
    { name: "The Oriental Insurance Company", logo: "assets/images/partners/oriental-insurance.svg" },
    // { name: "United India Insurance", logo: "assets/images/partners/united-india.svg" },
    { name: "IFFCO Tokio General Insurance", logo: "assets/images/partners/iffco-tokio.svg" },
    { name: "Reliance General Insurance", logo: "assets/images/partners/reliance-general.svg" },
    { name: "Universal Sompo General Insurance", logo: "assets/images/partners/universal-sompo.svg" },
    { name: "ManipalCigna Health Insurance", logo: "assets/images/partners/manipal-cigna.png" },
    { name: "Go Digit General Insurance", logo: "assets/images/partners/digit.svg" },
    { name: "Cholamandalam MS General Insurance", logo: "assets/images/partners/chola-ms.png" },
    { name: "Shriram General Insurance", logo: "assets/images/partners/shriram-general.jpg" },
    { name: "Future Generali India Insurance", logo: "assets/images/partners/future-generali.jpg" }
  ],

  /* Regulatory / legal disclosure lines shown in the footer and compliance sections. */
  legal: {
    licenceLine: "IRDAI Registration No. [IRDAI Registration No.] | Category: Direct Broker ([Licence Category]) | Valid till: [Licence Validity]",
    cinLine: "CIN: [CIN]",
    disclaimer: "Insurance is the subject matter of solicitation. The information on this website is general and educational and does not replace the policy document. Cover, benefits, waiting periods, exclusions and claim decisions are subject to the terms and conditions of the policy issued by the respective insurer. As an insurance broker, we guide and assist customers; underwriting, policy issuance and claim settlement are carried out by the insurer.",
    spuriousWarning: "Beware of spurious phone calls and fictitious or fraudulent offers: IRDAI is not involved in activities like selling insurance policies, announcing bonus or investment of premiums. Members of the public receiving such phone calls are requested to lodge a police complaint.",
    grievanceEmail: "[Grievance Email]",
    grievanceOfficer: "[Grievance Officer Name]"
  },

  /* Navigation — labels and links across desktop mega-menu and mobile navigation */
  nav: {
    personal: [
      { id: "health", label: "Health Insurance", icon: "fa-heart-pulse", href: "health-insurance.html", sub: "Individual and family floater cover" },
      { id: "port", label: "Health Portability", icon: "fa-right-left", href: "health-portability.html", sub: "Moving your health policy to another insurer" },
      { id: "topup", label: "Top-Up & Super Top-Up", icon: "fa-layer-group", href: "top-up-health.html", sub: "Extra health cover above a deductible" },
      { id: "life", label: "Life Insurance", icon: "fa-shield-heart", href: "life-insurance.html", sub: "Financial protection for your dependants" },
      { id: "term", label: "Term Insurance", icon: "fa-umbrella", href: "term-insurance.html", sub: "Pure life cover for a chosen policy term" },
      { id: "car", label: "Car Insurance", icon: "fa-car", href: "car-insurance.html", sub: "Third-party, own damage and add-ons" },
      { id: "bike", label: "Bike Insurance", icon: "fa-motorcycle", href: "bike-insurance.html", sub: "Cover for scooters and motorcycles" },
      { id: "travel", label: "Travel Insurance", icon: "fa-plane", href: "travel-insurance.html", sub: "Medical and trip-related cover for journeys" },
      { id: "accident", label: "Personal Accident", icon: "fa-user-shield", href: "personal-accident.html", sub: "Accidental death and disability benefits" },
      { id: "pocket", label: "Pocket / Focused Protection", icon: "fa-wallet", href: "pocket-insurance.html", sub: "Small, specific covers for specific needs" }
    ],
    business: [
      { id: "business", label: "Group Health & Employee Benefits", icon: "fa-people-group", href: "group-health-insurance.html", sub: "Health cover for employees and dependants" },
      { id: "business", label: "Fire Insurance", icon: "fa-fire", href: "fire-insurance.html", sub: "Buildings, machinery, stock and contents" },
      { id: "business", label: "Marine Cargo Insurance", icon: "fa-ship", href: "marine-insurance.html", sub: "Goods in transit, domestic and international" },
      { id: "business", label: "Cyber Insurance", icon: "fa-shield-halved", href: "cyber-insurance.html", sub: "Data breach and cyber incident cover" },
      { id: "business", label: "Contractors All Risk / EAR", icon: "fa-person-digging", href: "contractors-all-risk.html", sub: "Construction and erection project risks" },
      { id: "business", label: "Commercial Vehicle", icon: "fa-truck", href: "commercial-vehicle.html", sub: "Vehicles used for business purposes" },
      { id: "business", label: "Goods Carrying Vehicle", icon: "fa-truck-moving", href: "goods-carrying-vehicle.html", sub: "Pick-ups, mini trucks and goods carriers" },
      { id: "business", label: "Passenger Carrying Vehicle", icon: "fa-bus", href: "passenger-carrying-vehicle.html", sub: "Taxis, cabs, buses and auto-rickshaws" }
    ],
    resources: [
      { id: "service", label: "Policy Support", icon: "fa-file-shield", href: "policy-support.html", sub: "Endorsements, corrections and documents" },
      { id: "service", label: "Renewals", icon: "fa-rotate", href: "renewals.html", sub: "Review and renew your cover on time" },
      { id: "service", label: "Advisor Support", icon: "fa-user-tie", href: "advisor-support.html", sub: "Speak with an insurance advisor" },
      { id: "edu", label: "Insurance Guides", icon: "fa-book-open", href: "insurance-guides.html", sub: "Plain-language buying guides" },
      { id: "blog", label: "Articles", icon: "fa-newspaper", href: "blog.html", sub: "Insurance explained, topic by topic" },
      { id: "edu", label: "Insurance Glossary", icon: "fa-spell-check", href: "glossary.html", sub: "Insurance terms in simple words" },
      { id: "faq", label: "FAQs", icon: "fa-circle-question", href: "faq.html", sub: "Answers to common insurance questions" }
    ]
  },

  /* Product catalogue used for cards, showcase and callback form */
  products: [
    { id: "health", name: "Health Insurance", icon: "fa-heart-pulse", href: "health-insurance.html", featured: true, tag: "Individual & Family", desc: "Cover for eligible hospitalisation and medical expenses for you and your family, subject to the policy's limits, waiting periods and exclusions." },
    { id: "car", name: "Car Insurance", icon: "fa-car", href: "car-insurance.html", featured: true, tag: "Motor", desc: "Mandatory third-party liability cover, with optional own-damage protection and add-ons for your car." },
    { id: "bike", name: "Bike Insurance", icon: "fa-motorcycle", href: "bike-insurance.html", featured: true, tag: "", desc: "Third-party and own-damage cover for scooters and motorcycles, with guidance on IDV, No Claim Bonus and renewals." },
    { id: "term", name: "Term Insurance", icon: "fa-umbrella", href: "term-insurance.html", featured: true, tag: "Life Protection", desc: "Pure life cover that pays the sum assured to your nominee if the insured person dies during the policy term, as per policy terms." },
    { id: "travel", name: "Travel Insurance", icon: "fa-plane", href: "travel-insurance.html", featured: true, tag: "", desc: "Cover for medical emergencies, trip disruption and baggage-related losses while travelling, where included in the policy." },
    { id: "business", name: "SME & Commercial Insurance", icon: "fa-building", href: "business-insurance.html", featured: true, tag: "Business", desc: "Protection for business property, people, operations and liabilities — fire, marine cargo, cyber, group health and more." },
    { id: "life", name: "Life Insurance", icon: "fa-shield-heart", href: "life-insurance.html", featured: false, tag: "", desc: "Life cover that helps protect your dependants' finances and long-term responsibilities if you are no longer around." },
    { id: "accident", name: "Personal Accident Insurance", icon: "fa-user-shield", href: "personal-accident.html", featured: false, tag: "", desc: "Defined benefits for accidental death and disability, subject to the policy schedule. It does not replace health insurance." }
  ],

  /* Testimonials — add REAL customer feedback only (with the customer's consent).
     While this list is empty, the neutral placeholders in assets/data/demo-data.js are shown with a "Demo content" badge. */
  testimonials: [],

  /* API configuration */
  api: {
    baseUrl: "",
    useMock: true
  }
};
