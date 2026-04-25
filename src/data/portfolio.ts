import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

export type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  tags: string[];
  link?: string;
  year: string;
};

export const projects: Project[] = [
{
  id: "ecommerce",
  title: "Full E-Commerce Platform",
  tagline: "Complete online shopping solution",
  description: "Full e-commerce system with cart, checkout and product management features.",
  image: "/src/assets/ChatGPT Image Apr 24, 2026, 08_11_11 PM.png",
  year: "2026",
  tags: ["Next.js", "Stripe", "React"],
  link: "https://shop-mate-e-commerce.netlify.app/",
  // github: "https://github.com/yourname/ecommerce-app"
},
{
  id: "clothing-web",
  title: "Style hub",
  tagline: "Stylish fashion shopping experience",
  description: "Modern clothing store with product filtering, responsive UI and smooth shopping experience.",
    image: "/src/assets/ChatGPT Image Apr 24, 2026, 08_11_0 PM.png",
  year: "2026",
  tags: ["Next.js", "E-commerce", "Tailwind"],
  link: "https://clothing-store.vercel.app",
  // github: "https://github.com/yourname/clothing-web"
},
{
  id: "burger-web",
  title: "Quick bite",
  tagline: "Modern food ordering experience",
  description: "A fully responsive burger restaurant website with modern UI design, smooth animations, and mobile-optimized ordering flow.",
  image: "/src/assets/ChatGPT Image Apr 24, 2026, 08_1110 PM.png",
  year: "2026",
  tags: ["React", "Tailwind", "UI/UX"],
  link: "https://quike-bite.vercel.app/",
  // github: "https://github.com/yourname/burger-web"
},
{
  id: "landing-page",
  title: "High-Converting Landing Page",
  tagline: "Designed for conversions and speed",
  description: "Marketing landing page optimized for Google Ads and high conversions with modern animations.",
  image: "/src/assets/Untitled.jpg",
  year: "2026",
  tags: ["Next.js", "GSAP", "Marketing"],
  link: "https://landing-page.vercel.app",
  
},

];

export type Service = {
  title: string;
  description: string;
  bullets: string[];
  icon: string;
};

export const services: Service[] = [
  {
    title: "Product Engineering",
    description:
      "Full-stack development from idea to production. I build the whole stack — frontend, backend, infra — with a focus on shipping fast without cutting corners.",
    bullets: ["React / TypeScript", "Node / Edge APIs", "Postgres / Auth", "CI/CD"],
    icon: "⚡",
  },
  {
    title: "Interface Design",
    description:
      "Interfaces that feel premium and behave predictably. From wireframes to high-fidelity prototypes, I design with engineering constraints in mind.",
    bullets: ["Design Systems", "Figma → Code", "Prototyping", "Accessibility"],
    icon: "✦",
  },
  {
    title: "Motion & Interaction",
    description:
      "Micro-interactions and large-canvas animations that earn their keep. GSAP, Framer Motion, and a sharp eye for the 1% that makes a product feel alive.",
    bullets: ["GSAP", "Scroll choreography", "3D / WebGL", "Page transitions"],
    icon: "✺",
  },
  {
    title: "Technical Direction",
    description:
      "Helping teams pick the right stack, set up the right systems, and avoid the classic traps. Available for fractional CTO and audit work.",
    bullets: ["Architecture", "Code review", "Hiring", "DX & velocity"],
    icon: "◈",
  },
  {
    title: "AI Integration",
    description:
      "Practical AI features that ship — RAG, agents, copilots, and custom model fine-tuning that solve real product problems.",
    bullets: ["LLM apps", "RAG pipelines", "Embeddings", "Eval & guardrails"],
    icon: "◉",
  },
  {
    title: "Performance Audit",
    description:
      "End-to-end performance reviews. From Core Web Vitals to database query plans — I find the bottlenecks and fix them.",
    bullets: ["Core Web Vitals", "Bundle analysis", "DB tuning", "Edge caching"],
    icon: "▲",
  },
];

export type Skill = { name: string; level: number; category: string };

export const skills: Skill[] = [
  { name: "React / TypeScript", level: 95, category: "Frontend" },
  { name: "Next.js / TanStack", level: 92, category: "Frontend" },
  { name: "Tailwind / CSS Architecture", level: 94, category: "Frontend" },
  { name: "GSAP / Animation", level: 88, category: "Frontend" },
  { name: "Three.js / WebGL", level: 70, category: "Frontend" },
  { name: "Node.js / APIs", level: 88, category: "Backend" },
  { name: "PostgreSQL / Supabase", level: 84, category: "Backend" },
  { name: "Edge Functions / Workers", level: 80, category: "Backend" },
  { name: "Auth / Security", level: 78, category: "Backend" },
  { name: "UI / UX Design", level: 86, category: "Design" },
  { name: "Design Systems", level: 90, category: "Design" },
  { name: "Figma / Prototyping", level: 88, category: "Design" },
  { name: "CI/CD / DevOps", level: 76, category: "Infra" },
  { name: "Cloudflare / Vercel", level: 82, category: "Infra" },
];

export const about = {
  name: "Abdul Rafay",
  role: "Full-stack developer",
  short:
    "I design and build polished, performant web products. I care about details, motion, and the small moments that make software feel alive.",
  long: [
    "I'm a full-stack developer with a soft spot for typography, motion design, and systems that scale gracefully. I've shipped products for early-stage startups and a few names you'd recognize.",
    "My sweet spot is the seam between design and engineering — turning rough ideas into shippable, opinionated interfaces. I prototype quickly, write boring reliable code, and obsess over the 1% that makes a product feel premium.",
    "When I'm not coding, you'll find me exploring new tech, sketching ideas, or pushing pixels until they feel right.",
  ],
  experience: [
    { role: "Starting development", Suffahtech: "Karachi", period: "2022 — Present" },
    { role: "Internship", Suffahtech: "Brightline", period: "2024 — 2025" },
  ],
  email: "rafaynizam834@gmail.com",
  social: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
  },
};

export type Post = {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tag: string;
};

export const posts: Post[] = [
  {
    id: "designing-with-motion",
    title: "Designing with motion, not for it",
    excerpt:
      "Why micro-interactions earn their keep — and the three rules I follow before adding any animation to a product.",
    date: "Mar 12, 2025",
    readTime: "6 min",
    tag: "Design",
  },
  {
    id: "shipping-fast",
    title: "Shipping fast without making a mess",
    excerpt:
      "The boring engineering habits that let small teams move 10× faster. Spoiler: most of them have nothing to do with code.",
    date: "Feb 02, 2025",
    readTime: "8 min",
    tag: "Engineering",
  },
  {
    id: "glassmorphism-2025",
    title: "Glassmorphism, two years later",
    excerpt:
      "Frosted UI is back, but the rules have changed. A practical guide to using translucency without losing legibility.",
    date: "Jan 18, 2025",
    readTime: "5 min",
    tag: "Design",
  },
];

export type Tech = { name: string; category: "Frontend" | "Backend" | "Tooling" | "AI" };
export const techStack: Tech[] = [
  { name: "React", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "TanStack", category: "Frontend" },
  { name: "Tailwind", category: "Frontend" },
  { name: "GSAP", category: "Frontend" },
  { name: "Three.js", category: "Frontend" },
  { name: "Framer Motion", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "PostgreSQL", category: "Backend" },
  { name: "Supabase", category: "Backend" },
  { name: "Cloudflare Workers", category: "Backend" },
  { name: "tRPC", category: "Backend" },
  { name: "Drizzle", category: "Backend" },
  { name: "Redis", category: "Backend" },
  { name: "Stripe", category: "Backend" },
  { name: "Figma", category: "Tooling" },
  { name: "Vite", category: "Tooling" },
  { name: "Vitest", category: "Tooling" },
  { name: "Playwright", category: "Tooling" },
  { name: "GitHub Actions", category: "Tooling" },
  { name: "Storybook", category: "Tooling" },
  { name: "OpenAI", category: "AI" },
  { name: "Anthropic", category: "AI" },
  { name: "LangChain", category: "AI" },
  { name: "Pinecone", category: "AI" },
  { name: "Replicate", category: "AI" },
  { name: "Vercel AI SDK", category: "AI" },
];

export type ProcessStep = { step: string; title: string; description: string };
export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    description:
      "We start with a kickoff call to understand your product, users, and constraints. I write a one-pager that captures the goal so we both know what success looks like.",
  },
  {
    step: "02",
    title: "Define",
    description:
      "I sketch the architecture, scope the MVP, and create low-fi wireframes. You get a fixed timeline, milestones, and a working Figma board you can comment on directly.",
  },
  {
    step: "03",
    title: "Design",
    description:
      "High-fidelity UI in Figma, motion explorations in Rive or After Effects, and an interactive prototype. We iterate fast — usually 2-3 rounds before code starts.",
  },
  {
    step: "04",
    title: "Build",
    description:
      "Production code in weekly slices. You get a staging URL after week one and a Loom walkthrough every Friday. No surprises, no waterfall handoff.",
  },
  {
    step: "05",
    title: "Ship & support",
    description:
      "Go-live day, performance audit, analytics setup, and a 30-day support window for tweaks. Then a clean handoff with docs that your team will actually read.",
  },
];

export type Stat = { value: number; suffix: string; label: string };
export const stats: Stat[] = [
  { value: 6, suffix: "+", label: "Years shipping" },
  { value: 47, suffix: "", label: "Products built" },
  { value: 12, suffix: "", label: "Countries served" },
  { value: 98, suffix: "%", label: "Client retention" },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};
export const testimonials: Testimonial[] = [
  {
    quote:
      "Alex shipped our entire MVP in six weeks — design, frontend, backend, the lot. The polish on every screen is genuinely something I haven't seen from any other contractor.",
    name: "Sarah Chen",
    role: "Co-founder",
    company: "Nebula",
  },
  {
    quote:
      "Working with Alex feels like hiring a senior team. Architecture decisions, pixel-perfect UI, motion that actually serves the product. Rare combo.",
    name: "Marcus Rivera",
    role: "VP Engineering",
    company: "Brightline",
  },
  {
    quote:
      "He rebuilt our checkout in three weeks and conversion went up 18%. The handoff docs were better than what our internal team writes.",
    name: "Priya Kapoor",
    role: "Head of Product",
    company: "Lumen",
  },
  {
    quote:
      "Alex has an unfair eye for detail. Every interaction, every transition — it all just feels right. Our users keep telling us the app feels 'expensive'.",
    name: "James O'Brien",
    role: "Founder",
    company: "Pulse",
  },
  {
    quote:
      "Fast, opinionated, and refreshingly honest about what's worth building. Alex saved us months of rabbit-hole engineering.",
    name: "Lena Hoffmann",
    role: "CTO",
    company: "Atlas Media",
  },
];

export type Faq = { q: string; a: string };
export const faqs: Faq[] = [
  {
    q: "What does a typical engagement look like?",
    a: "Most projects run 4–12 weeks. We start with a one-week discovery sprint, then move into design + build cycles with weekly demos. You always get a staging URL and a Friday Loom walkthrough.",
  },
  {
    q: "Do you work with early-stage startups or only established teams?",
    a: "Both. I love the 0→1 chaos of pre-seed startups, and I'm equally comfortable plugging into mature engineering orgs. The constant is small, focused teams that ship.",
  },
  {
    q: "Can you handle the whole stack or just the frontend?",
    a: "Whole stack. Frontend is my home turf, but I write production Node, design schemas in Postgres, and ship to Cloudflare/Vercel/AWS regularly.",
  },
  {
    q: "How do you price projects?",
    a: "Fixed-price for well-scoped MVPs, weekly retainer for ongoing work. I send a clear proposal with milestones after our discovery call — no surprise invoices.",
  },
  {
    q: "Will I own the code and design files?",
    a: "Yes, 100%. You get a private GitHub repo, the Figma file, and full handoff documentation when we wrap. No lock-in, no licensing games.",
  },
  {
    q: "Do you offer ongoing maintenance after launch?",
    a: "Every project includes 30 days of post-launch support. After that, I offer monthly retainers for clients who want me on call for new features and tune-ups.",
  },
  {
    q: "What's your stack of choice in 2025?",
    a: "TypeScript everywhere. React + TanStack on the frontend, Tailwind for styling, GSAP for motion. Postgres + Drizzle on the backend, deployed to Cloudflare Workers or Vercel Edge. Plus AI SDKs when the product needs them.",
  },
  {
    q: "How do we get started?",
    a: "Send a short note via the contact form with what you're building. I reply within 24 hours and we book a 30-minute discovery call from there.",
  },
];

export type Logo = { name: string };
export const trustedBy: Logo[] = [
  { name: "Northwind" },
  { name: "Brightline" },
  { name: "Lumen" },
  { name: "Nebula" },
  { name: "Pulse" },
  { name: "Atlas" },
  { name: "Echo" },
  { name: "Orbit" },
];
