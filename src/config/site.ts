export const siteUrl = "https://leonardo-borges.vercel.app";

export const me = {
  name: "Leonardo Borges",
  role: "Web designer and developer",
  location: "Esteio, Brazil",
  photo: "/leonardo.jpg",
  about: [
    "I’m Leonardo, and I work from Esteio, in the south of Brazil. I handle every project myself, so you always talk to the person doing the work.",
    "I love websites that look great the moment they open and are still simple to use. Before I design anything, I learn how your business works and what your customers look for first.",
  ],
  email: "leonardobrumb@gmail.com",
  whatsappDigits: "5551991107963",
  whatsappLabel: "+55 51 99110-7963",
  whatsappText: "Hi Leonardo, I saw your portfolio and I would like a quote for a website.",
};

export const whatsappUrl = `https://wa.me/${me.whatsappDigits}?text=${encodeURIComponent(me.whatsappText)}`;

export const emailUrl = `mailto:${me.email}?subject=${encodeURIComponent("Website quote request")}&body=${encodeURIComponent("Hi Leonardo,\n\nI saw your portfolio and I am interested in a quote for a website.\n\nMy business: \nWhat I need (booking, online store, landing page...): \nMy deadline (if any): \n\nThanks!")}`;

export const whatsappUrlPt = `https://wa.me/${me.whatsappDigits}?text=${encodeURIComponent("Oi Leonardo, vi o seu portfólio e gostaria de um orçamento para um site.")}`;

export const emailUrlPt = `mailto:${me.email}?subject=${encodeURIComponent("Orçamento de site")}&body=${encodeURIComponent("Oi Leonardo,\n\nVi o seu portfólio e quero um orçamento para um site.\n\nMeu negócio: \nO que preciso (agendamento, loja virtual, landing page...): \nPrazo (se tiver): \n\nObrigado!")}`;

export type Project = {
  id: string;
  name: string;
  kind: string;
  brief: string;
  tags: string[];
  live: string;
  code?: string; // only public repositories
  img: string;
};

export const projects: Project[] = [
  {
    id: "alba",
    name: "Alba Dental",
    kind: "Dental clinic with online booking",
    brief: "A calm, trustworthy clinic site with a four-step booking flow, an interactive tooth shade guide and everything new patients look for.",
    tags: ["Booking flow", "Next.js", "Shade guide"],
    live: "https://alba-dental-zeta.vercel.app",
    code: "https://github.com/LeonardoBrumB/alba-dental",
    img: "/work/alba.jpg",
  },
  {
    id: "lumora",
    name: "Lumora",
    kind: "Clothing store",
    brief: "An editorial online store with a full product catalog, filters, cart and a light and dark theme.",
    tags: ["E-commerce", "Next.js", "Light and dark"],
    live: "https://lumora-wear.vercel.app",
    code: "https://github.com/LeonardoBrumB/lumora-wear",
    img: "/work/lumora.jpg",
  },
  {
    id: "umi",
    name: "Umi Counter",
    kind: "Sushi bar site",
    brief: "Swipeable conveyor belts, a menu book with turning pages, a pickup order list with cancelling and a custom time picker.",
    tags: ["Ordering", "Next.js", "Motion"],
    live: "https://umi-counter.vercel.app",
    code: "https://github.com/LeonardoBrumB/umi-counter",
    img: "/work/umi.jpg",
  },
  {
    id: "maple",
    name: "Maple Street Cafe",
    kind: "Cafe ordering site",
    brief: "A bakery-case menu with flip cards, pairing suggestions, an order box and a custom pickup time picker.",
    tags: ["Ordering", "Next.js", "Motion"],
    live: "https://maple-street-cafe.vercel.app",
    code: "https://github.com/LeonardoBrumB/maple-street-cafe",
    img: "/work/maple.jpg",
  },
  {
    id: "hartwell",
    name: "Hartwell & Rowe",
    kind: "Law firm site with booking",
    brief: "Practice areas organised as case files, consultation booking with a separate calendar for each attorney and a closing signed like a letter.",
    tags: ["Booking", "Next.js", "Motion"],
    live: "https://hartwell-rowe-iota.vercel.app",
    code: "https://github.com/LeonardoBrumB/hartwell-rowe",
    img: "/work/hartwell.jpg",
  },
  {
    id: "academy",
    name: "Prisma Design Academy",
    kind: "Online college platform",
    brief: "A learning platform with a public site, enrollment and separate areas for students, teachers and administrators.",
    tags: ["Platform", "Roles and login", "Next.js"],
    live: "https://prisma-design-academy.vercel.app",
    img: "/work/academy.jpg",
  },
  {
    id: "nimbo",
    name: "Nimbo Shake Bar",
    kind: "Milkshake ordering site",
    brief: "A playful ordering site where the hero reacts as you pick flavors and toppings.",
    tags: ["Ordering", "Interactive hero", "Motion"],
    live: "https://nimbo-shake-bar.vercel.app",
    img: "/work/nimbo.jpg",
  },
  {
    id: "dusk",
    name: "Dusk",
    kind: "Product landing page",
    brief: "A dark, cinematic landing page for a drink brand with a 3D product and scroll storytelling.",
    tags: ["Landing page", "3D", "Scroll motion"],
    live: "https://dusk-demo-eta.vercel.app",
    img: "/work/dusk.jpg",
  },
];

export const services = [
  { img: "/work/nimbo.jpg", title: "Websites for local businesses", text: "Clinics, law firms, studios and shops. Clear pages that explain what you do and make it easy to call, message or book." },
  { img: "/work/alba-book.jpg", title: "Online booking", text: "Appointment flows that fit your hours, your team and your services, so clients book without a phone call." },
  { img: "/work/lumora.jpg", title: "Stores and landing pages", text: "Product pages, small stores and campaign pages built to load fast and turn visitors into customers." },
];

export const faqs = [
  ["How long does it take?", "A landing page usually takes 4 to 7 days once I have your text and photos. Sites with booking or a store take longer. You get a delivery date together with the quote."],
  ["What is included?", "Design, development, a layout that works on phones and computers, contact buttons, basic search engine setup and publishing."],
  ["How does payment work?", "Half to start and half when the site is ready, before it goes live."],
  ["Do I need a domain and hosting?", "Yes. They stay in your name and you pay the providers directly. I help you set them up."],
  ["Can you make changes after launch?", "Yes. Small fixes are included for 30 days after launch. New sections or features are quoted separately."],
  ["Where are you and how do we talk?", "I’m in Brazil, one to two hours ahead of US Eastern time. We work mostly by message, in English or Portuguese, and can set up a call if you need one."],
];

export const steps = [
  ["Talk", "You tell me about your business, your clients and what a good website should do for you."],
  ["Design", "I propose a look and structure, and we agree on it before anything is built."],
  ["Build", "I build it fast, responsive and accessible, and send you a link to test on your phone."],
  ["Launch", "We fix the details, publish it on your domain and I stay available for changes."],
];
