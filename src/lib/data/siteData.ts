import prisma from "@/lib/prisma";

export type ServicePillarId =
  | "websites-ecommerce"
  | "software-apps"
  | "search-paid-growth"
  | "social-branding-content";

export interface ServiceTier {
  name: string;
  summary: string;
  bestFor: string;
}

export interface ServiceCatalogItem {
  id: string;
  slug: string;
  pillar: ServicePillarId;
  pillarLabel: string;
  title: string;
  shortDescription: string;
  icon: string;
  featuredOnHome: boolean;
  turnaround: string;
  bestFor: string;
  tiers: ServiceTier[];
  note?: string;
}

export interface IndustryProjectItem {
  slug: string;
  title: string;
  category: string;
  industry: string;
  summary: string;
  deliverables: string[];
  image: string;
}

export interface BlogArticleItem {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  author: string;
  publishedDate: string;
  readTime: string;
  image: string;
  content: string[];
}

export interface TeamMemberItem {
  name: string;
  designation: string;
  bio: string;
  initials: string;
}

export interface TestimonialItem {
  clientName: string;
  company: string;
  review: string;
  rating: number;
  verifiedLabel: string;
}

export const COMPANY_INFO = {
  name: "SK Softech & Digital Marketing",
  shortName: "SK Softech",
  tagline: "Your Digital Growth Partner",
  subTagline: "Practical, transparent digital solutions for businesses of every size.",
  domain: "https://www.sksoftechdigital.com",
  email: "sksoftech2026@gmail.com",
  phoneDisplay: "+91 91681 26717",
  phoneHref: "tel:+919168126717",
  whatsappHref: "https://wa.me/919168126717",
  location: "Pune, Maharashtra, India",
  sla: "Detailed proposal within 1 business day (Mon–Sat, 9 AM – 7 PM IST)",
  googleReviewsUrl: "https://www.google.com/search?q=SK+Softech+Digital+Marketing+Pune+Reviews",
};

export const VERIFIED_STATS = [
  { value: 50, suffix: "+", label: "Projects Delivered Across Industries" },
  { value: 35, suffix: "+", label: "Businesses Partnering With Us" },
  { value: 3, suffix: "+", label: "Years of Digital Delivery Experience" },
  { value: 11, suffix: "", label: "End-to-End Digital Service Verticals" },
];

export const SERVICE_PILLARS: {
  id: ServicePillarId;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  {
    id: "websites-ecommerce",
    label: "Websites & E-Commerce",
    shortLabel: "Web & Stores",
    description:
      "Fast, mobile-first business websites, online stores with UPI/COD checkout, redesigns, and dependable monthly maintenance.",
  },
  {
    id: "software-apps",
    label: "Software & Applications",
    shortLabel: "Software & Apps",
    description:
      "Custom billing, inventory, CRM, Android apps, and tailored web applications built around your daily business workflows.",
  },
  {
    id: "search-paid-growth",
    label: "Search, AI Visibility & Paid Ads",
    shortLabel: "SEO, AEO, GEO & Ads",
    description:
      "Rank on Google (SEO), appear in direct answers (AEO) and AI search (GEO), run targeted Google/Meta Ads, or bundle everything monthly.",
  },
  {
    id: "social-branding-content",
    label: "Social Media, Branding & Content",
    shortLabel: "Social & Creative",
    description:
      "Consistent Instagram/Facebook management, posters, logos, branding kits, reels & video editing, copywriting, and influencer campaigns.",
  },
];

// All 11 service categories from the SK Softech Service Guide PDF (Zero public prices)
export const SERVICE_CATALOG: ServiceCatalogItem[] = [
  {
    id: "website-development",
    slug: "website-development",
    pillar: "websites-ecommerce",
    pillarLabel: "Websites & E-Commerce",
    title: "Website Development",
    shortDescription:
      "Clean, mobile-friendly websites from single-page launches to custom business platforms built to generate enquiries.",
    icon: "Globe",
    featuredOnHome: true,
    turnaround: "5–14 Business Days",
    bestFor: "New businesses, clinics, salons, real-estate agents, institutes & growing brands",
    tiers: [
      {
        name: "Landing Page",
        summary: "Single-page website with business details, services, contact info, and WhatsApp enquiry button.",
        bestFor: "New businesses, freelancers, consultants & campaign promotions",
      },
      {
        name: "Basic Website (Up to 5 Pages)",
        summary: "Responsive multi-page site with contact form and essential business information.",
        bestFor: "Small shops, salons, tuition classes & local service providers",
      },
      {
        name: "Business Website (Up to 10 Pages)",
        summary: "Professional website with enquiry forms, WhatsApp integration, and foundational SEO setup.",
        bestFor: "Established businesses, clinics, travel agencies, restaurants & real-estate agents",
      },
      {
        name: "Premium Website (Up to 15 Pages)",
        summary: "Highly customized design, smooth motion, and third-party business integrations.",
        bestFor: "Growing companies, hotels, educational institutes & brands",
      },
      {
        name: "Custom Website",
        summary: "Tailored architecture built around specific business workflows and advanced integrations.",
        bestFor: "Businesses with specialized requirements beyond standard packages",
      },
    ],
  },
  {
    id: "ecommerce-website",
    slug: "ecommerce-website",
    pillar: "websites-ecommerce",
    pillarLabel: "Websites & E-Commerce",
    title: "E-Commerce Stores",
    shortDescription:
      "Complete online stores with product catalogues, UPI/Razorpay payment gateways, Cash-on-Delivery, and shipping.",
    icon: "ShoppingBag",
    featuredOnHome: true,
    turnaround: "10–21 Business Days",
    bestFor: "Retail shops, D2C brands & home businesses selling products online",
    tiers: [
      {
        name: "Starter Store (Up to 20 Products)",
        summary: "Clean storefront setup with essential cart and shopping features.",
        bestFor: "Small retailers & home businesses starting online sales",
      },
      {
        name: "Business Store (Up to 50 Products)",
        summary: "Includes UPI/Razorpay payment gateway integration and Cash-on-Delivery (COD) setup.",
        bestFor: "Shops & brands ready to accept regular online orders",
      },
      {
        name: "Premium Store (Up to 100 Products)",
        summary: "Advanced store features, catalogue filters, and shipping partner integration.",
        bestFor: "Growing product brands with regular order volume",
      },
      {
        name: "Custom E-Commerce Platform",
        summary: "Tailored shopping platform, custom checkout workflows, and ERP/CRM integrations.",
        bestFor: "Larger businesses needing a bespoke online selling system",
      },
    ],
  },
  {
    id: "maintenance-redesign",
    slug: "maintenance-redesign",
    pillar: "websites-ecommerce",
    pillarLabel: "Websites & E-Commerce",
    title: "Website Maintenance & Redesign",
    shortDescription:
      "Keep your site fast, backed up, and error-free—or modernize an outdated website for mobile visitors.",
    icon: "Wrench",
    featuredOnHome: false,
    turnaround: "Ongoing Monthly / 7–14 Days Redesign",
    bestFor: "Existing website owners needing updates, security checks, bug fixes, or a fresh mobile look",
    tiers: [
      {
        name: "Basic / Standard / Premium Maintenance",
        summary: "Routine updates, regular backups, technical support, and priority monitoring.",
        bestFor: "Small to business-critical websites needing reliable upkeep",
      },
      {
        name: "Website Redesign",
        summary: "Complete visual refresh and mobile responsiveness overhaul for older websites.",
        bestFor: "Businesses with outdated designs or poor mobile usability",
      },
      {
        name: "Bug Fixing & Troubleshooting",
        summary: "Fast diagnosis and repair of display glitches, broken forms, or speed issues.",
        bestFor: "Website owners facing immediate technical errors",
      },
    ],
  },
  {
    id: "software-app-development",
    slug: "software-app-development",
    pillar: "software-apps",
    pillarLabel: "Software & Applications",
    title: "Software & App Development",
    shortDescription:
      "Automate billing, inventory, customer tracking, and internal operations with custom web or Android apps.",
    icon: "Cpu",
    featuredOnHome: true,
    turnaround: "3–8 Weeks (Scope-Based)",
    bestFor: "Businesses ready to replace manual spreadsheets with reliable software",
    tiers: [
      {
        name: "Billing & Inventory Software",
        summary: "Streamlined invoicing, stock tracking, and daily operational reporting.",
        bestFor: "Traders, wholesalers, retail chains & clinics",
      },
      {
        name: "Custom CRM Development",
        summary: "Track leads, follow-ups, client history, and team performance in one place.",
        bestFor: "Sales-driven teams, real estate & service businesses",
      },
      {
        name: "Android & Custom Web Applications",
        summary: "Dedicated mobile or cloud web apps tailored to your exact service workflow.",
        bestFor: "Businesses delivering services directly through an app or customer portal",
      },
    ],
  },
  {
    id: "seo-aeo-geo",
    slug: "seo-aeo-geo",
    pillar: "search-paid-growth",
    pillarLabel: "Search, AI Visibility & Paid Ads",
    title: "SEO, AEO & GEO Visibility",
    shortDescription:
      "Get discovered on Google Search (SEO), direct answer boxes (AEO), and AI search assistants like ChatGPT & Gemini (GEO).",
    icon: "Search",
    featuredOnHome: true,
    turnaround: "Monthly Retainer / One-Time Setup",
    bestFor: "Local businesses & brands wanting long-term organic search & AI visibility",
    tiers: [
      {
        name: "Basic to Premium SEO (Monthly)",
        summary: "Keyword research, on-page & technical SEO, local Pune Google visibility, content strategy & reporting.",
        bestFor: "New websites through established brands in competitive markets",
      },
      {
        name: "AEO (Answer Engine Optimization)",
        summary: "Structured Q&A content and schema markup designed for voice and answer-based search.",
        bestFor: "Businesses wanting their services surfaced as direct answers",
      },
      {
        name: "GEO (Generative Engine Optimization)",
        summary: "Entity clarity and authoritative content architecture for AI-powered search discovery.",
        bestFor: "Forward-thinking brands strengthening visibility in AI search",
      },
    ],
  },
  {
    id: "google-meta-ads",
    slug: "google-meta-ads",
    pillar: "search-paid-growth",
    pillarLabel: "Search, AI Visibility & Paid Ads",
    title: "Google Ads & Meta Ads",
    shortDescription:
      "Focused paid search and Instagram/Facebook ad campaigns built for local reach and enquiries.",
    icon: "Megaphone",
    featuredOnHome: true,
    turnaround: "Monthly Campaign Management",
    bestFor: "Businesses seeking immediate local reach and consistent lead flow",
    tiers: [
      {
        name: "Starter & Business Campaigns",
        summary: "Campaign setup, audience targeting, and ongoing optimization for local enquiries.",
        bestFor: "Small businesses testing or scaling paid advertising",
      },
      {
        name: "Growth & Premium Campaigns",
        summary: "Multi-campaign management, active performance tuning, and detailed reporting.",
        bestFor: "Businesses investing consistently across multiple audiences",
      },
    ],
    note: "Advertising spend paid directly to Google or Meta is separate from management fees. Leads and sales depend on market & offer factors and are never dishonestly guaranteed.",
  },
  {
    id: "complete-digital-packages",
    slug: "complete-digital-packages",
    pillar: "search-paid-growth",
    pillarLabel: "Search, AI Visibility & Paid Ads",
    title: "Complete Monthly Growth Packages",
    shortDescription:
      "One unified team handling your social media, reels, SEO, paid ads, and website upkeep every month.",
    icon: "TrendingUp",
    featuredOnHome: false,
    turnaround: "Monthly Retainer",
    bestFor: "Businesses that prefer one dependable partner instead of managing multiple freelancers",
    tiers: [
      {
        name: "Digital Starter",
        summary: "Monthly social posts, stories, basic account management, content calendar & performance report.",
        bestFor: "Startups, new shops & home businesses starting online",
      },
      {
        name: "Business Growth",
        summary: "Posts, stories, reels, social management, foundational SEO & monthly reporting.",
        bestFor: "Salons, restaurants, clinics, travel agencies & local retailers",
      },
      {
        name: "Professional Growth & Complete Digital Presence",
        summary: "Full content calendar, reels, SEO, Google/Meta Ads management, website maintenance & reporting.",
        bestFor: "Established businesses & brands wanting a full-time digital growth partner",
      },
    ],
  },
  {
    id: "social-media-management",
    slug: "social-media-management",
    pillar: "social-branding-content",
    pillarLabel: "Social Media, Branding & Content",
    title: "Social Media Management",
    shortDescription:
      "Consistent posts, stories, and short-form reels to keep your Instagram and Facebook pages active and engaging.",
    icon: "Share2",
    featuredOnHome: true,
    turnaround: "Monthly Retainer",
    bestFor: "Local brands, clinics, cafes & businesses growing organically on Instagram and Facebook",
    tiers: [
      {
        name: "Starter & Growth Plans",
        summary: "Structured monthly posts, stories, short-form reels, and content planning.",
        bestFor: "Businesses building consistent visibility",
      },
      {
        name: "Professional & Premium Plans",
        summary: "High-frequency posts, stories, reels, and full day-to-day account management.",
        bestFor: "Active brands already receiving customer enquiries through social media",
      },
    ],
  },
  {
    id: "graphic-designing",
    slug: "graphic-designing",
    pillar: "social-branding-content",
    pillarLabel: "Social Media, Branding & Content",
    title: "Graphic Designing & Branding",
    shortDescription:
      "Cohesive visual identity—from social and festival posters to logos, visiting cards, brochures, and full brand kits.",
    icon: "Palette",
    featuredOnHome: false,
    turnaround: "1–5 Business Days",
    bestFor: "Shops, restaurants, creators & companies needing polished promotional visuals",
    tiers: [
      {
        name: "Promotional & Festival Creatives",
        summary: "Social media posters, festival greetings, business promo flyers, banners & visiting cards.",
        bestFor: "Regular seasonal & campaign promotions",
      },
      {
        name: "Brand Identity & Profiles",
        summary: "Logo design, brochure design, company profile decks, and complete branding kits.",
        bestFor: "New launches & businesses upgrading their brand look",
      },
    ],
  },
  {
    id: "reels-video-editing",
    slug: "reels-video-editing",
    pillar: "social-branding-content",
    pillarLabel: "Social Media, Branding & Content",
    title: "Reels & Video Editing",
    shortDescription:
      "Scroll-stopping Instagram Reels, YouTube Shorts, promotional business videos, and corporate explainers.",
    icon: "Film",
    featuredOnHome: false,
    turnaround: "2–5 Business Days",
    bestFor: "Coaches, restaurants, real-estate agents, product sellers & influencers",
    tiers: [
      {
        name: "Short-Form Reels & YouTube Shorts",
        summary: "Clean pacing, captions, color polish, and music sync across Basic, Pro & Advanced tiers.",
        bestFor: "High-reach Instagram & YouTube growth",
      },
      {
        name: "YouTube, Promotional & Corporate Videos",
        summary: "Long-form YouTube editing, product promos, and polished corporate showcase videos.",
        bestFor: "Brands promoting products, spaces, or company stories",
      },
    ],
  },
  {
    id: "content-influencer-marketing",
    slug: "content-influencer-marketing",
    pillar: "social-branding-content",
    pillarLabel: "Social Media, Branding & Content",
    title: "Content & Influencer Marketing",
    shortDescription:
      "Clear website copy, SEO blog articles, product descriptions, social captions, and coordinated influencer campaigns.",
    icon: "PenTool",
    featuredOnHome: false,
    turnaround: "2–7 Business Days",
    bestFor: "Businesses needing regular readable copy or structured creator collaborations",
    tiers: [
      {
        name: "Copywriting & Editorial Content",
        summary: "Social captions, website page copy, SEO blog articles, and e-commerce product descriptions.",
        bestFor: "Brands that want clear, persuasive messaging without fluff",
      },
      {
        name: "Influencer Campaign Planning & Management",
        summary: "Creator shortlisting, campaign planning, and end-to-end collaboration coordination.",
        bestFor: "Local & D2C brands tapping into creator audiences",
      },
    ],
  },
];

// 6 Clean Industry Solution Cards (Matching HighTechIT's 3x2 corner-accent grid & PDF target buyers)
export const INDUSTRY_PROJECTS: IndustryProjectItem[] = [
  {
    slug: "clinic-hospital-portal",
    title: "Clinic & Healthcare Website",
    category: "Website Development",
    industry: "Healthcare & Clinics",
    summary:
      "Fast, reassuring multi-page website with doctor profiles, treatment info, WhatsApp appointment booking, and local Pune SEO.",
    deliverables: ["Mobile-First Design", "Appointment Enquiry", "Local SEO Setup"],
    image: "/images/project-1.jpg",
  },
  {
    slug: "retail-ecommerce-store",
    title: "Retail E-Commerce Storefront",
    category: "E-Commerce Website",
    industry: "Retail & D2C Brands",
    summary:
      "Clean online store with structured product categories, UPI & Razorpay checkout, Cash-on-Delivery, and shipping integration.",
    deliverables: ["Catalogue & Cart", "UPI / COD Checkout", "Order Notifications"],
    image: "/images/project-2.jpg",
  },
  {
    slug: "real-estate-builder-portal",
    title: "Real Estate & Builder Portal",
    category: "Business Website",
    industry: "Real Estate",
    summary:
      "Property showcase featuring floor-plan galleries, location maps, brochure downloads, and instant site-visit lead forms.",
    deliverables: ["Project Galleries", "Site-Visit Lead Form", "Google Maps Embed"],
    image: "/images/project-3.jpg",
  },
  {
    slug: "restaurant-cafe-website",
    title: "Restaurant & Cafe Digital Menu",
    category: "Website & Branding",
    industry: "Hospitality & Food",
    summary:
      "Appetizing mobile-first website with browsable menu categories, table reservation requests, and Google Maps directions.",
    deliverables: ["Mobile Menu UX", "Reservation Enquiry", "Local Discovery SEO"],
    image: "/images/project-4.jpg",
  },
  {
    slug: "billing-inventory-crm",
    title: "Billing, Inventory & CRM Suite",
    category: "Software Development",
    industry: "Traders & Growing SMBs",
    summary:
      "Custom web software automating GST-ready invoicing, real-time stock tracking, customer records, and team follow-ups.",
    deliverables: ["Invoicing & Stock", "Customer CRM", "Role-Based Access"],
    image: "/images/project-5.jpg",
  },
  {
    slug: "local-seo-social-growth",
    title: "Local SEO, Reels & Paid Ads",
    category: "Digital Marketing",
    industry: "Local Brands & Services",
    summary:
      "Integrated monthly growth combining Instagram Reels, Google Business visibility, AEO/GEO structure, and targeted Meta/Google Ads.",
    deliverables: ["Monthly Reels & Posts", "SEO + AEO + GEO", "Monthly Reporting"],
    image: "/images/project-6.jpg",
  },
];

export const DEFAULT_BLOG_POSTS: BlogArticleItem[] = [
  {
    slug: "how-to-choose-the-right-website-for-your-business",
    title: "How to Choose the Right Website Package for Your Business",
    category: "Web Strategy",
    excerpt:
      "Not sure whether you need a single landing page, a 10-page business website, or a full online store? Here is a plain-English guide.",
    author: "SK Softech Editorial",
    publishedDate: "December 2026",
    readTime: "4 min read",
    image: "/images/project-1.jpg",
    content: [
      "Many business owners delay launching a website because agencies overwhelm them with technical jargon. The right choice actually depends on one simple question: what action do you want a visitor to take?",
      "If you are a consultant, freelancer, or running a focused local offer, a clean single-page Landing Page with your services, trust points, and a WhatsApp button is often the fastest way to start.",
      "If you run a clinic, real-estate agency, salon, or established service company, a structured 5-to-10-page Business Website builds stronger credibility and lets Google index each service separately.",
      "And if customers need to browse a product catalogue and pay online via UPI, cards, or Cash-on-Delivery, an E-Commerce Store with proper checkout and shipping workflows is the right foundation.",
    ],
  },
  {
    slug: "seo-aeo-geo-explained-for-business-owners",
    title: "SEO, AEO & GEO Explained Simply for Local Businesses",
    category: "Search & AI",
    excerpt:
      "Customers no longer search only on Google links—they ask AI assistants too. Learn how SEO, AEO, and GEO work together.",
    author: "SK Softech Editorial",
    publishedDate: "December 2026",
    readTime: "5 min read",
    image: "/images/project-6.jpg",
    content: [
      "Search has evolved rapidly. Traditional SEO (Search Engine Optimization) helps your business appear in Google search results and Google Maps when local customers look for your services.",
      "AEO (Answer Engine Optimization) structures your headings, FAQs, and service descriptions so search engines can pull clear, direct answers to customer questions.",
      "GEO (Generative Engine Optimization) ensures your website presents clear, verifiable facts—your location, services, and real capabilities—so AI assistants like ChatGPT and Gemini can accurately understand and recommend your business.",
      "At SK Softech, we build clean technical foundations across all three without making unrealistic '#1 guaranteed overnight' promises.",
    ],
  },
  {
    slug: "why-unified-digital-marketing-beats-scattered-freelancers",
    title: "Why One Unified Digital Team Beats Scattered Freelancers",
    category: "Digital Growth",
    excerpt:
      "When your website, social media reels, SEO, and paid ads share one strategy, every rupee works harder.",
    author: "SK Softech Editorial",
    publishedDate: "December 2026",
    readTime: "4 min read",
    image: "/images/project-2.jpg",
    content: [
      "A common frustration for growing businesses is hiring one person for the website, another for Instagram posters, and a third for Google Ads—only to find that none of them match in tone, branding, or lead tracking.",
      "When a single team handles your website, branding, reels, SEO, and ad campaigns together, your landing pages match your ads, your enquiry forms capture leads cleanly, and your monthly report shows the full picture.",
      "That is why our Complete Monthly Digital Marketing packages combine content, search visibility, and ongoing technical support under one roof in Pune.",
    ],
  },
];

export const DEFAULT_TEAM_MEMBERS: TeamMemberItem[] = [
  {
    name: "Engineering & Architecture Lead",
    designation: "Full-Stack Web & Software",
    bio: "Leads clean Next.js, E-Commerce, CRM, and cloud database builds focused on speed, security, and maintainability.",
    initials: "EA",
  },
  {
    name: "UI/UX & Brand Design Lead",
    designation: "Product Design & Visual Identity",
    bio: "Crafts mobile-first layouts, logos, brochures, and clear interfaces that non-technical customers love using.",
    initials: "UD",
  },
  {
    name: "Search & Performance Strategist",
    designation: "SEO, AEO, GEO & Paid Ads",
    bio: "Manages Google visibility, AI-ready content architecture, and transparent Google & Meta ad campaigns.",
    initials: "SP",
  },
  {
    name: "Creative & Social Media Lead",
    designation: "Reels, Video & Content Studio",
    bio: "Produces consistent social calendars, short-form reels, and brand storytelling for local and growing businesses.",
    initials: "CS",
  },
];

export const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    clientName: "Verified Local Business Partners",
    company: "Healthcare, Retail & Services — Pune",
    review:
      "We publish only genuine, verified client reviews. Read real feedback directly on our Google Business Profile or ask us for relevant references during your consultation.",
    rating: 5,
    verifiedLabel: "Google Business Reviews",
  },
  {
    clientName: "Transparent Scope & 1-Day Proposal",
    company: "Our Client Commitment",
    review:
      "Every project starts with a clear written scope—exact deliverables, turnaround timeline, revision count, and zero hidden charges for domain, hosting, or ad spend.",
    rating: 5,
    verifiedLabel: "Clear Commercial Terms",
  },
  {
    clientName: "100% Ownership of Your Assets",
    company: "Long-Term Partnership",
    review:
      "You retain complete ownership of your website code, domain, creatives, and customer data—backed by reliable post-launch maintenance whenever you need us.",
    rating: 5,
    verifiedLabel: "Client-First Policy",
  },
];

export const COMMERCIAL_TERMS = [
  "Final quotation depends on exact project scope, features, and timeline—confirmed clearly in writing before work begins.",
  "Domain registration, hosting, paid stock assets, advertising spend (Google/Meta), and GST (if applicable) are billed transparently and separately unless included in writing.",
  "For project-based work, 50% advance payment starts production and the remaining 50% is payable before final delivery.",
  "Monthly social media, SEO, ads, and maintenance packages are payable in advance.",
  "Number of revisions, deliverables, and milestones are documented upfront in your proposal.",
  "We practice ethical marketing: advertising results, leads, rankings, and sales depend on market factors and are never dishonestly guaranteed.",
];

export const HOME_FAQS = [
  {
    question: "How do I get the Service & Price Guide or a project quotation?",
    answer:
      "Simply submit the contact form with your service interest or call/WhatsApp us at +91 91681 26717. We share our complete Service & Price Guide and a tailored written proposal within 1 business day (Mon–Sat, 9 AM – 7 PM IST).",
  },
  {
    question: "I am not technical—will you guide me on which package fits my business?",
    answer:
      "Yes. You do not need to know any technical terms. Tell us your business type and goal (e.g., getting local enquiries, selling products online, or automating billing), and we recommend the simplest, most cost-effective plan.",
  },
  {
    question: "How long does it take to build a website or online store?",
    answer:
      "A single-page Landing Page or Basic Website typically takes 5–7 business days, a Business Website takes 10–14 days, and E-Commerce or Custom Software timelines are confirmed upfront in your written proposal.",
  },
  {
    question: "What is the difference between SEO, AEO, and GEO?",
    answer:
      "SEO helps your business rank on Google Search and Maps, AEO structures your content for direct answer boxes and voice search, and GEO improves how AI assistants like ChatGPT and Gemini understand and cite your brand.",
  },
  {
    question: "Do you handle social media, reels, and ads along with websites?",
    answer:
      "Yes. SK Softech offers 11 end-to-end verticals—websites, e-commerce, custom software, branding, reels/video editing, social media management, SEO/AEO/GEO, Google/Meta Ads, and bundled monthly growth packages.",
  },
];

// Neon PostgreSQL SSR fetchers with safe static fallbacks
export async function getProjectsForSite(): Promise<IndustryProjectItem[]> {
  try {
    const dbProjects = await prisma.project.findMany({
      where: { isActive: true },
      orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
      take: 12,
    });
    if (dbProjects.length > 0) {
      return dbProjects.map((p, idx) => ({
        slug: p.slug,
        title: p.title,
        category: p.category,
        industry: p.clientName || p.category,
        summary: p.description,
        deliverables: p.technologies
          ? p.technologies.split(",").map((t) => t.trim()).filter(Boolean).slice(0, 3)
          : ["Mobile-First", "Fast Delivery", "SEO Ready"],
        image: p.coverImage || `/images/project-${(idx % 6) + 1}.jpg`,
      }));
    }
  } catch {
    // Graceful SSR fallback
  }
  return INDUSTRY_PROJECTS;
}

export async function getBlogPostsForSite(): Promise<BlogArticleItem[]> {
  try {
    const dbPosts = await prisma.blogPost.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
      take: 9,
    });
    if (dbPosts.length > 0) {
      return dbPosts.map((post, idx) => ({
        slug: post.slug,
        title: post.title,
        category: post.category || "Insights",
        excerpt: post.excerpt || post.content.slice(0, 150) + "...",
        author: "SK Softech Editorial",
        publishedDate: (post.publishedAt || post.createdAt).toLocaleDateString("en-IN", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        readTime: "4 min read",
        image: post.featuredImage || `/images/project-${(idx % 6) + 1}.jpg`,
        content: post.content.split(/\n\n+/).filter(Boolean),
      }));
    }
  } catch {
    // Graceful SSR fallback
  }
  return DEFAULT_BLOG_POSTS;
}

export async function getTeamForSite(): Promise<TeamMemberItem[]> {
  try {
    const dbTeam = await prisma.teamMember.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    if (dbTeam.length > 0) {
      return dbTeam.map((m) => ({
        name: m.name,
        designation: m.designation,
        bio: m.bio || "Dedicated specialist at SK Softech & Digital Marketing.",
        initials: m.name
          .split(" ")
          .map((w) => w[0])
          .join("")
          .slice(0, 2)
          .toUpperCase(),
      }));
    }
  } catch {
    // Graceful SSR fallback
  }
  return DEFAULT_TEAM_MEMBERS;
}

export async function getTestimonialsForSite(): Promise<TestimonialItem[]> {
  try {
    const dbTestimonials = await prisma.testimonial.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
    if (dbTestimonials.length > 0) {
      return dbTestimonials.map((t) => ({
        clientName: t.clientName,
        company: t.company || "Verified Client",
        review: t.review,
        rating: Math.min(5, Math.max(1, t.rating)),
        verifiedLabel: "Verified Client Review",
      }));
    }
  } catch {
    // Graceful SSR fallback
  }
  return DEFAULT_TESTIMONIALS;
}
