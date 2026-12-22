export type Project = {
  slug: string;
  number: string;
  name: string;
  type: string;
  summary: string;
  role: string;
  technologies: string[];
  roleDetails: string;
  keyFeatures: string[];
  sourceUrl?: string;
  featured?: boolean;
  focus?: string;
  liveLabel?: string;
  status?: string;
  workflow?: { title: string; description: string }[];
  evidence?: { image: string; alt: string; title: string; caption: string; aspectRatio?: string }[];
  detailImage?: string;
  detailImageAlt?: string;
  liveUrl: string;
  image: string;
  mobileImage: string;
  imageAlt: string;
  tone: string;
  challenge: string;
  approach: string;
  outcome: string;
};

// Add projects here. Only featured projects appear on the homepage; existing case studies keep their URLs.
const projectEntries: Omit<Project, "number">[] = [
  {
    slug: "aso-clo", name: "ASO CLO", type: "E-commerce · Storefront & dashboard",
    focus: "Full-stack commerce & partner isolation", featured: true,
    summary: "A bilingual store with one dashboard shared by three partners. PostgreSQL handles checkout, stock, and ownership, so each partner sees only their own products and orders.",
    role: "Solo designer & developer",
    technologies: ["Next.js", "React", "TypeScript", "PostgreSQL", "Supabase", "REST APIs"],
    liveUrl: "https://aso-clo-platform.vercel.app/", liveLabel: "Open the full demo",
    sourceUrl: "https://github.com/ahmed-abo-zahra/OSA-CLO",
    image: "/images/projects/aso-hero.png", mobileImage: "/images/projects/aso-hero-mobile.png",
    imageAlt: "ASO CLO demo storefront with search, filters, and sample clothing products", tone: "aso",
    roleDetails: "I designed and built the whole application: the Arabic/English storefront, product discovery, cart, checkout, customer accounts, REST APIs, the partner dashboard, the PostgreSQL schema and its migrations, and the security tests.",
    keyFeatures: ["Arabic/English storefront with fuzzy search, category and price filters, and sorting", "Checkout that recalculates prices, discounts, and stock inside one PostgreSQL transaction", "Idempotency keys, so a retried checkout never creates a second order or deducts stock twice", "Carts with items from several partners split into one order per partner", "One dashboard for three partners, with products, orders, discounts, balances, and CSV import", "Signed, expiring admin sessions with ownership checked on the server and in the database", "Row-level security, rate limiting, and same-origin checks on write requests", "Order tracking that masks customer information"],
    challenge: "Three partners sell through one store. Shoppers need a single cart, while each partner must manage their own catalog and orders without seeing anyone else's.",
    approach: "The signed session decides which partner is acting; the browser never sends a partner ID that the server trusts. Checkout receives product IDs only, then a database function locks stock, validates variants and discounts, and creates the orders in one transaction. If any step fails, nothing is saved.",
    outcome: "The brand's owners use the store on their own private hosting. The code is public, with 11 database migrations and automated tests for client IP trust, request security, order-tracking tokens, and redirects.",
    status: "The brand's owners run the store on their own domain, hosting, and database. To protect their customers and sales figures, the public link is a separate full demo with sample data that resets daily. Place an order, then choose Try the partner dashboard to manage it; no password is needed. There is no online payment.",
    workflow: [
      {title: "Browse & choose", description: "Search or filter the catalog, choose a size and color, and add an available quantity to the cart."},
      {title: "Validate & create", description: "The server re-reads prices, variants, and stock from PostgreSQL, applies discounts, and creates one order per partner in a single transaction."},
      {title: "Manage & track", description: "Each partner signs in to the same dashboard and sees only their own products, orders, and balances. Customers follow their order through a tracking page with masked details."},
    ],
    evidence: [
      {image: "/images/projects/aso-product.png", alt: "ASO CLO product page with price, sizes, color, stock, and add-to-cart controls", title: "From a product to the cart", caption: "Product details, available variants, and add-to-cart controls, shown with sample products and AI-generated photography."},
      {image: "/images/projects/aso-dashboard-demo.png", alt: "ASO CLO partner dashboard with sample revenue, profit, outstanding balance, and a profit and cost chart", title: "One dashboard, three partner accounts", caption: "One partner's revenue, profit, and outstanding balance in the public demo. All figures are sample data."},
      {image: "/images/projects/aso-products-admin-redacted.png", alt: "ASO CLO partner product management showing sample product stock and availability controls", title: "Catalog management", caption: "Partners manage stock and availability for their own products only. The server checks ownership on every change."},
    ],
  },
  {
    slug: "easylink-telecom",
    focus: "Business websites & content structure", featured: true,
    name: "Easylink Telecom",
    type: "Client project",
    summary: "The company website for an Egyptian provider of call center, telephony, and security systems, built to turn visitors into enquiries.",
    role: "Individually designed and developed",
    technologies: ["Next.js", "React", "TypeScript", "GSAP"],
    liveUrl: "https://easylink-eg.com/",
    image: "/images/projects/easylink-hero.png",
    mobileImage: "/images/projects/easylink-hero-mobile.png",
    imageAlt: "Easylink Telecom homepage showing communication and security systems",
    tone: "easylink",
    roleDetails: "I handled the visual direction, UI design, frontend development, content structure, Arabic and English microcopy, responsive implementation, and release checks independently.",
    keyFeatures: ["Company, product, service, and contact pages", "Arabic and English content with RTL-aware layouts", "Responsive navigation and layouts for desktop and mobile", "Email, telephone, WhatsApp, and quote enquiry routes", "Page titles, descriptions, and semantic content structure"],
    challenge: "Easylink offers many technical services, from call centers to fire alarms. Visitors need to find the right one quickly and know how to ask for it.",
    approach: "Each solution has its own page with a clear explanation and a direct enquiry action. Page metadata, a sitemap, and semantic structure support search, and Arabic copy loads only when a visitor asks for it.",
    evidence: [{image: "/images/projects/easylink-service.png", alt: "Easylink call center service page with service explanation and enquiry actions", title: "From services to enquiries", caption: "Published service page: a dedicated explanation, clear navigation, and a direct enquiry action. "}],
    status: "Live at easylink-eg.com. This case study covers the public website.",
    workflow: [
      {title: "Discover the business", description: "The homepage introduces the company and its communication and security services."},
      {title: "Explore a solution", description: "Dedicated service and product pages organize the offering, with Arabic and English content and responsive navigation."},
      {title: "Start an enquiry", description: "Visitors reach the company through telephone, email, WhatsApp, or the quote enquiry routes."},
    ],
    outcome: "A live 20-page client website covering the company's services and products, with phone, email, WhatsApp, and quote routes.",
  },
  {
    slug: "qalb-zaker",
    focus: "Arabic RTL & motion design", featured: true,
    name: "Qalb Zaker",
    type: "Client project · Arabic RTL Landing Page",
    summary: "An Arabic-first landing page that introduces a daily adhkar app with calm motion and a true right-to-left layout.",
    role: "Individually designed and developed",
    technologies: ["HTML", "CSS", "JavaScript", "GSAP"],
    liveUrl: "https://qalb-zaker.vercel.app/",
    image: "/images/projects/qalb-hero.png",
    mobileImage: "/images/projects/qalb-hero-mobile.png",
    imageAlt: "Qalb Zaker Arabic landing page with the app hero artwork",
    tone: "qalb",
    roleDetails: "I designed and built the landing page from scratch: visual direction, Arabic content hierarchy, HTML/CSS/JavaScript, responsive RTL layouts, and GSAP scroll animation.",
    keyFeatures: ["Arabic right-to-left navigation, typography, and section layout", "Responsive layouts shown in the desktop and mobile captures below", "GSAP and ScrollTrigger animation with Lenis scrolling", "Product introduction, daily adhkar, feature, and FAQ sections", "App download and contribution links clearly marked as coming soon on the live page"],
    challenge: "Introduce an Arabic-first product through an interface that feels calm, legible, and natural in a right-to-left reading flow.",
    approach: "Designed and developed the landing page from scratch, with the hierarchy, RTL layout, responsive behavior, and motion working together.",
    evidence: [{image: "/images/projects/qalb-features.png", alt: "Qalb Zaker landing page feature section with Arabic typography and a decorative phone preview", title: "A deliberate RTL composition", caption: "A section from the live landing page: Arabic content hierarchy, a feature card, and a phone illustration.", aspectRatio: "1176 / 462"}],
    status: "The landing page is live. App download links are marked as coming soon.",
    workflow: [
      {title: "Introduce the product", description: "A clear Arabic hero and app artwork explain the product before visitors start exploring."},
      {title: "Build understanding", description: "Daily adhkar, feature, and FAQ sections follow a right-to-left reading flow, with scroll-driven motion supporting the content."},
      {title: "Set expectations", description: "Responsive desktop/mobile layouts keep the page usable. Coming-soon labels make the current status of app downloads explicit."},
    ],
    outcome: "A live Arabic landing page that communicates the product clearly across desktop and mobile screens.",
  },
  {
    slug: "bookworm",
    featured: false,
    name: "Bookworm",
    type: "Independent course capstone",
    summary: "A digital library where readers search public-domain classics, read them in the browser, and return to the page they left.",
    role: "Individually designed and developed",
    technologies: ["React", "React Router", "Vite", "Serverless function", "Gutendex API"],
    liveUrl: "https://bookworm-iota-livid.vercel.app/",
    image: "/images/projects/bookworm-hero.png",
    mobileImage: "/images/projects/bookworm-hero-mobile.png",
    imageAlt: "Bookworm digital library homepage",
    tone: "bookworm",
    sourceUrl: "https://github.com/ahmed-abo-zahra/bookworm-reader",
    detailImage: "/images/projects/bookworm-library.png",
    detailImageAlt: "Bookworm library with title and author search, language and topic filters, and book results",
    roleDetails: "This was my original idea and independent course capstone. I designed the interface and implemented the React application, Gutendex integration, reader, local persistence, and loading, error, and empty states myself.",
    keyFeatures: ["Gutendex book search with language and topic filtering", "Browser reader backed by a serverless function that validates requests and fetches the book text", "Bookmarks and saved reading progress", "Reading preferences and a personal shelf", "Bookmarks, progress, and preferences stored locally in this browser", "Loading, error, and empty states for library and reader flows"],
    challenge: "Turn a personal concept for a calmer reading space into a working library that people can browse and use in the browser.",
    approach: "Built the library and reader as separate React contexts, with debounced search and progress saved in the browser. A small serverless function fetches Project Gutenberg text with a timeout, an input check, and a size limit.",
    outcome: "A live React application covering search, reading, bookmarks, and saved progress, built as my course capstone.",
  },
];

export const projects: Project[] = projectEntries.map((project, index) => ({
  ...project,
  number: String(index + 1).padStart(2, "0"),
}));

export const featuredProjects = projects.filter(project => project.featured !== false);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
