export const me = {
  name: "Leonardo Borges",
  role: "Web designer and developer",
  location: "Esteio, Brazil",
  email: "leonardobrumb@gmail.com",
  whatsappDigits: "5551991107963",
  whatsappLabel: "+55 51 99110-7963",
  whatsappText: "Hi Leonardo, I saw your portfolio and I would like a quote for a website.",
};

export const whatsappUrl = `https://wa.me/${me.whatsappDigits}?text=${encodeURIComponent(me.whatsappText)}`;

export const emailUrl = `mailto:${me.email}?subject=${encodeURIComponent("Website quote request")}&body=${encodeURIComponent("Hi Leonardo,\n\nI saw your portfolio and I am interested in a quote for a website.\n\nMy business: \nWhat I need (booking, online store, landing page...): \nMy deadline (if any): \n\nThanks!")}`;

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
    tags: ["Booking flow", "Next.js", "Swappable theme"],
    live: "https://alba-dental-zeta.vercel.app",
    code: "https://github.com/LeonardoBrumB/alba-dental",
    img: "/work/alba.jpg",
  },
  {
    id: "lumora",
    name: "Lumora",
    kind: "Clothing store",
    brief: "An editorial online store with a real product catalog, filters, cart and a light and dark theme.",
    tags: ["E-commerce", "Next.js", "Light and dark"],
    live: "https://lumora-wear.vercel.app",
    code: "https://github.com/LeonardoBrumB/lumora-wear",
    img: "/work/lumora.jpg",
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
  { title: "Websites for local businesses", text: "Clinics, law firms, studios and shops. Clear pages that explain what you do and make it easy to call, message or book." },
  { title: "Online booking", text: "Appointment flows that fit your hours, your team and your services, so clients book without a phone call." },
  { title: "Stores and landing pages", text: "Product pages, small stores and campaign pages built to load fast and turn visitors into customers." },
];

export const steps = [
  ["Talk", "You tell me about your business, your clients and what a good website should do for you."],
  ["Design", "I propose a look and structure, and we agree on it before anything is built."],
  ["Build", "I build it fast, responsive and accessible, and send you a link to test on your phone."],
  ["Launch", "We fix the details, publish it on your domain and I stay available for changes."],
];
