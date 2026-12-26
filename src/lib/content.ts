export const EMAIL = "connect@varksha.com";

export const faqs = [
  {
    question: "What exactly do you do?",
    answer:
      "We are a technical agency with web development at our core. We build fast, custom web applications and add SEO and AI presence work so people can find them.",
  },
  {
    question: "What is the difference between SEO, AEO and GEO?",
    answer:
      "SEO (search engine optimization) helps your pages rank in search results. AEO (answer engine optimization) shapes your content so it can be quoted as a direct answer. GEO (generative engine optimization) helps AI assistants such as ChatGPT, Claude, Gemini and Perplexity understand and cite your business. They share the same base: pages that can be crawled, load fast and say clearly what you do.",
  },
  {
    question: "How long does a project take?",
    answer:
      "A web platform takes 2 to 6 weeks, from architecture to launch. Complex custom software or enterprise SEO work takes 8 to 12 weeks.",
  },
  {
    question: "What technologies do you use?",
    answer:
      "For web development we use React, Next.js and headless architectures for fast load times. For SEO and AI we use structured data and integrate LLM APIs.",
  },
  {
    question: "Do you offer post-launch support?",
    answer:
      "Yes. We offer flexible retainers for ongoing maintenance, SEO and new features, so your product keeps up with your business.",
  },
];

const desktop = { width: 1280, height: 799 };
const phone = { width: 692, height: 1499 };

export const shots = {
  richhDesktop: { src: "/work/richh-desktop.jpg", alt: "Richh Street Coffee home page", ...desktop },
  pakhisPhone: { src: "/work/pakhis-phone.jpg", alt: "Pakhis home page on a phone", ...phone },
  ajinkyaDesktop: { src: "/work/ajinkya-desktop.jpg", alt: "Ajinkya Jadhav Photography home page", ...desktop },
  richhPhone: { src: "/work/richh-phone.jpg", alt: "Richh Street Coffee on a phone", ...phone },
  pakhisShop: { src: "/work/pakhis-shop.jpg", alt: "Pakhis product listing on a phone", ...phone },
  ajinkyaPhone: { src: "/work/ajinkya-phone.jpg", alt: "Ajinkya Jadhav Photography on a phone", ...phone },
};

export const projects = [
  {
    id: "ajinkya",
    name: "Ajinkya Jadhav",
    kind: "Portfolio for a wedding and fashion photographer",
    url: "https://ajinkyajadhav.co.in/",
    domain: "ajinkyajadhav.co.in",
    tone: "sky",
    screens: [shots.ajinkyaDesktop, shots.ajinkyaPhone],
  },
  {
    id: "richh",
    name: "Richh Street Coffee",
    kind: "Website and SEO for a rooftop café in Pune",
    url: "https://richhstreetcoffee.com/",
    domain: "richhstreetcoffee.com",
    tone: "sun",
    screens: [shots.richhDesktop, shots.richhPhone],
  },
  {
    id: "pakhis",
    name: "Pakhis",
    kind: "Online store for a heritage clothing label",
    url: "https://pakhis.com/",
    domain: "pakhis.com",
    tone: "rose",
    screens: [shots.pakhisPhone, shots.pakhisShop],
  },
];

// Indian mobile number with the country code, digits only, as WhatsApp links need it.
export const WHATSAPP = "918263046306";

export const whatsappLink = (message: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
