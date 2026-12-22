// Copy for /home3: the public.com homepage layout, filled with National Dispatching content.
// Rates, reviews, services and links come from the shared ND data (lib/content.ts, lib/pages.ts).
import { allRentals, categories, contact, featuredReview, footer as ndFooter, getRental, moreLinks, nd, services } from "@/lib/content";

// Some live listings carry a "$1.00" placeholder (priced on request): show "Quote" for those.
const price = (v: string) => (v && v !== "$1.00" ? v : "Quote");
const rate = (slug: string) => {
  const r = getRental(slug)!;
  return { label: r.label, href: r.href, image: r.image, day: price(r.day), week: price(r.week), month: price(r.month) };
};
const cat = (slug: string) => categories.find((c) => c.slug === slug)!;
const svc = (slug: string) => services.find((s) => s.slug === slug)!.href;

export const login = moreLinks.find((l) => l.label === "Customer Login")!.href;

// ---- Header menus (Products / Resources / Company in the reference)
export type MenuItem = { title: string; text: string; href: string; tag?: string };
export type MegaMenu = { id: string; label: string; columns: { label?: string; items: MenuItem[] }[]; card: { image: string; title: string; text: string; href: string } };

const card = { image: "/images/home2/photo-choose-excavator.webp", title: "Rent by the day, week or month.", text: "Book online in minutes.", href: "/equipment" };

export const menus: MegaMenu[] = [
  {
    id: "equipment",
    label: "Equipment",
    columns: [
      { label: "Lifts & handling", items: [
        { title: "Aerial Work Platforms", text: `${cat("aerial-work-platforms").count} boom and scissor lifts, 19 to 80 ft.`, href: cat("aerial-work-platforms").href },
        { title: "Forklifts & Material Handling", text: "Telehandlers and forklifts for every load.", href: cat("forklifts-material-handling").href },
        { title: "Trucks & Trailers", text: "Dump trucks, water trucks and trailers.", href: cat("trucks-trailers").href },
      ] },
      { label: "Earthwork", items: [
        { title: "Earthmoving Equipment", text: `${cat("earthmoving-equipment").count} excavators, loaders, dozers and more.`, href: cat("earthmoving-equipment").href, tag: "Popular" },
        { title: "Compaction", text: "Rollers, rammers and plate compactors.", href: cat("compaction").href },
      ] },
      { label: "Power & water", items: [
        { title: "Generators & Light Towers", text: "Power and light for any job site.", href: cat("generators-light-towers").href },
        { title: "Pumps, Tanks & Filtration", text: "Dewatering, storage and filtration.", href: cat("pumps-tanks-filtration").href },
      ] },
      { label: "Site services", items: [
        { title: "Portable Sanitation", text: "Restrooms and hand wash stations.", href: cat("portable-sanitation-services").href },
        { title: "Construction Site Services", text: "Dumpsters, fencing and site storage.", href: cat("construction-site-services").href },
        { title: "All equipment", text: `Browse all ${allRentals.length} machines and rates.`, href: "/equipment" },
      ] },
    ],
    card,
  },
  {
    id: "resources",
    label: "Resources",
    columns: [
      { items: [
        { title: "Blog", text: "Guides for ordering equipment and materials.", href: "/blog" },
        { title: "Track loader or skid steer?", text: "What to confirm before the rental is ordered.", href: "/blog/compact-track-loader-skid-steer" },
        { title: "Precast, block or pipe?", text: "Lead times and delivery for concrete products.", href: "/blog/concrete-products-procuremen" },
      ] },
      { items: [
        { title: "Service locations", text: "Where we deliver across the United States.", href: contact.locationsHref },
        { title: "Search", text: "Find equipment, services and articles.", href: "/search" },
        { title: "Your cart", text: "Review your rentals and request a booking.", href: "/cart" },
      ] },
    ],
    card: { image: "/images/home2/photo-site-manager.webp", title: "One call for rentals, materials", text: "and trucking, nationwide.", href: contact.quoteHref },
  },
  {
    id: "company",
    label: "Company",
    columns: [
      { items: [
        { title: "About", text: "Procurement and dispatching for the construction industry.", href: "/about-us" },
        { title: "Our values", text: "How we work with crews, vendors and each other.", href: "/about-us#our-values" },
        { title: "Past performance", text: "Projects we have supplied across the U.S.", href: "/about-us#performance" },
      ] },
      { items: [
        { title: "Contact us", text: `Call ${contact.phone} or send us your job details.`, href: contact.quoteHref },
        { title: "Customer login", text: "Track orders in the customer portal.", href: login },
        { title: "Vendor login", text: "Manage quotes and dispatches as a supplier.", href: moreLinks.find((l) => l.label === "Vendor Login")!.href },
      ] },
    ],
    card: { image: "/images/about/values.jpg", title: "Meet the team behind", text: "every dispatch.", href: "/about-us" },
  },
];

// Plain links between the dropdowns, like Agents / Reserve / Pro Trading.
export const navLinks = [
  { label: "Rentals", href: svc("rentals") },
  { label: "Materials", href: svc("materials") },
  { label: "Trucking", href: svc("trucking") },
];

// ---- Hero
export const hero = {
  title: ["The one-call platform", "for every job site"],
  points: [
    { icon: "pie", text: "Equipment rentals" },
    { icon: "grid", text: "Materials & trucking" },
    { icon: "up", text: "5,072+ projects served" },
  ],
  cta: { label: "Get a quote", href: contact.quoteHref },
  // A slow crossfade of job-site photos stands in for the reference's background video.
  slides: [
    { src: "/images/home2/loader-sunset.jpg", alt: "Wheel loader on a job site at sunset" },
    { src: "/images/home2/photo-site-manager.webp", alt: "Site manager with plans in front of an excavator" },
    { src: "/images/home2/photo-dump-truck.webp", alt: "Haul truck carrying a full load of aggregate" },
    { src: "/images/home2/photo-choose-excavator.webp", alt: "Excavator digging on a cleared site" },
  ],
};

// ---- Product list (big serif words with dots)
export const products: { label: string; href: string; pill?: string }[] = [
  { label: "Boom Lifts", href: cat("aerial-work-platforms").href },
  { label: "Scissor Lifts", href: cat("aerial-work-platforms").href },
  { label: "Forklifts", href: cat("forklifts-material-handling").href },
  { label: "Telehandlers", href: cat("forklifts-material-handling").href },
  { label: "Excavators", href: cat("earthmoving-equipment").href, pill: `From ${rate("10000-12000-lbs-mini-excavator").day}/day*` },
  { label: "Dumpsters", href: cat("construction-site-services").href, pill: "10–40 yd" },
  { label: "Generators", href: cat("generators-light-towers").href },
  { label: "Light Towers", href: cat("generators-light-towers").href },
  { label: "Portable Toilets", href: cat("portable-sanitation-services").href },
  { label: "Compaction", href: cat("compaction").href },
  { label: "Aggregates", href: svc("materials") },
  { label: "Asphalt", href: svc("materials") },
  { label: "Concrete", href: svc("materials"), pill: "Delivered*" },
  { label: "Trucking", href: svc("trucking") },
  { label: "Subcontracting", href: svc("subcontracting") },
  { label: "Procurement", href: svc("procurement-dispatching") },
];
export const productsNote = [
  "*Rates are the published starting day rates on each equipment page and may change. Delivery, REP® rental protection and taxes are confirmed by our dispatch team before your rental is scheduled.",
  "Material and concrete deliveries are quoted per job by location, quantity and schedule.",
];

// ---- "AI for investors" → services
export const servicesIntro = { kicker: "Services", title: ["One call for every part of", "your construction project"] };
export const serviceCards = [
  { id: "dispatch", title: "Procurement & Dispatching", text: "We source from our network of trusted suppliers, negotiate competitive rates and handle every delivery, so your project stays on schedule.", href: svc("procurement-dispatching") },
  { id: "rentals", title: "Equipment rentals", text: "Rent boom lifts, excavators, generators and more by the day, week or month, delivered right to your project site.", href: svc("rentals") },
  { id: "materials", title: "Materials", text: "Aggregates, asphalt, concrete and precast from the nearest suppliers to your job site, timed to your crews.", href: svc("materials") },
  { id: "trucking", title: "Trucking", text: "Material transport, heavy haul and bulk hauling, with routes planned to minimize downtime on site.", href: svc("trucking") },
  { id: "subcontracting", title: "Subcontracting", text: "Operated cranes, hydrovac excavation, site security and specialty crews, coordinated by one team.", href: svc("subcontracting") },
  { id: "ask", title: "Ask dispatch", text: "Tell us what you need and where. Our product specialists answer with availability, rates and a delivery time.", href: contact.quoteHref },
];

// Data shown inside the service card previews.
export const dispatchOrders = [
  "60 ft telescopic boom",
  "10 yd roll-off dumpster",
  "Class II AB · 40 tons",
  "Light towers × 4",
  "Portable toilets × 6",
  "20k lbs excavator",
  "Water truck",
  "Temp fence · 300 ft",
];
export const dispatchSteps = [
  { text: "Deliver to job site, Fresno CA", state: "Scheduled", status: "todo" },
  { text: "Truck en route with 60 ft boom", state: "Happening now", status: "live" },
  { text: "Vendor confirmed at 7:05 AM", state: "7:05 AM, Today", status: "done" },
  { text: "Order placed by dispatch", state: "6:40 AM, Today", status: "done" },
];
export const featuredRental = rate("19-ft-electric-scissor-lift");
export const materialsList = ["Aggregates", "Asphalt", "Concrete", "Engineered fill", "Precast"];
export const haulStats = [
  { label: "Loads today", value: "46" },
  { label: "Trucks running", value: "12" },
  { label: "Avg. haul", value: "18 mi" },
];
export const askChat = {
  q: "Can you get a 60 ft boom lift to Fresno by Monday?",
  a: (() => {
    const r = rate("60-ft-diesel-telescopic-boom-lift");
    return `Yes. A ${r.label.toLowerCase()} is available for Monday 7:00 AM delivery. Rates: ${r.day} a day, ${r.week} a week or ${r.month} a month.`;
  })(),
};

// ---- Active trading → contractors
export const contractors = {
  brand: "rentals",
  title: "The one-call standard.",
  last: "For every job site.",
  cards: [
    { title: "Rent by the day, week or month.", text: "Published rates on every machine, with delivery to your project site on time and in perfect condition.", href: "/equipment", image: "/images/home2/photo-truck-logistics.jpg", note: "Rates shown on equipment pages are starting rates. Delivery, REP® and taxes are confirmed before your rental is scheduled." },
    { title: "REP® rental protection. For any rental.", text: "Add REP® to cover accidental damage to rented equipment, so one bad day on site doesn't become a big bill.", href: "/products/19-ft-electric-scissor-lift", image: "/images/home2/photo-site-fencing.webp", rates: { base: { label: "Day", value: featuredRental.day }, low: { label: "Month", value: featuredRental.month } }, note: "REP® terms are confirmed with each rental. Ask dispatch for coverage details." },
    { title: "Book online. Track every order.", text: "Use the customer portal to see real-time updates on pricing, availability and every dispatch.", href: login, image: "/images/home2/photo-handshake.webp", note: "Customer portal access is set up with your first order." },
  ],
};

// ---- Nerdy features → equipment categories
export const equipmentIntro = { kicker: "Equipment", title: "Five categories crews rent most.", last: "(Browse many more in the catalog.)" };
export const equipmentCards = [
  { title: "Aerial Work Platforms", text: "Boom and scissor lifts from 19 to 80 ft for indoor work, rough terrain and everything between.", href: cat("aerial-work-platforms").href, item: rate("19-ft-electric-scissor-lift") },
  { title: "Earthmoving Equipment", text: "Mini excavators to dozers, with attachments and operators available when the job calls for them.", href: cat("earthmoving-equipment").href, item: rate("10000-12000-lbs-mini-excavator") },
  { title: "Trucks & Trailers", text: "Dump trucks, water trucks and trailers on daily, weekly or monthly terms.", href: cat("trucks-trailers").href, table: allRentals.filter((r) => r.category === "trucks-trailers" && r.day).slice(0, 5).map((r) => rate(r.slug)) },
  { title: "Generators & Light Towers", text: "Diesel generators and towable light towers to power and light the job site around the clock.", href: cat("generators-light-towers").href, item: rate("10kw-20kw-diesel-generator") },
  { title: "Construction Site Services", text: "Site storage, roll-off dumpsters and temporary fence to keep the job site running.", href: cat("construction-site-services").href, item: rate("20-ft-storage-container-single-door") },
];

// ---- Buying power → coverage
export const coverage = { title: "And 5,340+ service locations", last: "across the United States", text: "Get equipment, materials and trucking delivered to job sites nationwide, without calling a dozen vendors.", note: "Availability varies by location." };

// ---- Concierge → procurement portal
export const portal = {
  brand: "portal",
  title: "Managing a large or multi-site project?",
  text: "Get the National Dispatching portal for real-time vendor pricing, availability and order tracking.",
  heading: "Your benefits include",
  benefits: ["Centralized data management", "Real-time updates", "Enhanced collaboration"],
  cta: { label: "Talk to us", href: contact.quoteHref },
};

// ---- Security → why choose us
export const trust = {
  title: "Reliable by design.",
  last: "Transparent by choice.",
  items: [
    { title: "Proven track record", text: "With 15 years in the industry, we have delivered procurement and dispatching services to a wide range of construction projects.", logos: [{ src: "/images/home2/cert-1.png", alt: "American Rental Association" }] },
    { title: "Vetted & certified", text: "Our vendor network and safety programs are reviewed by industry compliance platforms.", logos: [{ src: "/images/home2/cert-5.png", alt: "ISNetworld" }, { src: "/images/home2/cert-6.png", alt: "Veriforce" }] },
    { title: "Expert team", text: "Our product specialists and logistics experts bring over a decade of hands-on experience in the construction sector." },
    { title: "Headquartered in Fresno, CA", text: `Our dispatch team works from ${contact.address}, ${contact.hours}.` },
    { title: "Rate transparency", text: "Day, week and month rates are published on every equipment page, so you know what a rental costs before you call.", link: { label: "See equipment rates", href: "/equipment" } },
    { title: "5.0 Google rating*", text: "Crews rate us for fast responses, fair pricing and equipment that arrives on time, usually early.", note: "*Based on Google reviews" },
  ],
};

// ---- Bottom CTA
export const closing = {
  title: ["Book equipment", "in minutes"],
  cta: { label: "Get a quote", href: contact.quoteHref },
  quote: featuredReview.quote.split(". ").slice(1).join(". "),
  badge: "5.0 · Google reviews",
  image: { src: "/images/services/procurement-portal.webp", alt: "The National Dispatching portal on a laptop" },
};

// ---- Footer
export const footerCols = [
  { title: "Equipment", links: [...categories.map((c) => ({ label: c.label, href: c.href })), { label: "All equipment", href: "/equipment" }] },
  { title: "Services", links: [...services.map((s) => ({ label: s.label, href: s.href })), { label: "Service Locations", href: contact.locationsHref }] },
  { title: "Company", links: ndFooter.company },
  { title: "Contact Us", links: [{ label: contact.phone, href: contact.tel }, { label: contact.email, href: `mailto:${contact.email}` }, ...ndFooter.account.slice(1)] },
];
export const legalLinks = [...ndFooter.legal, { label: "Blog", href: "/blog" }, { label: "Search", href: "/search" }, { label: "Cart", href: "/cart" }];
export const footerAbout = ndFooter.about;
export const disclaimer = [
  { lead: "Rates and availability", text: "Rates shown are published starting rates and may change without notice. Delivery, fuel, REP® rental protection, environmental fees and taxes are confirmed by our dispatch team before your rental is scheduled." },
  { lead: "Materials and trucking", text: "Material, concrete and trucking orders are quoted per job by location, quantity and schedule. Supplier lead times vary by region." },
  { lead: "Reviews", text: "Customer quotes are Google reviews of National Dispatching, shortened for length." },
];
export const ndSite = nd("/");
