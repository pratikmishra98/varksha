import type { Metadata } from "next";
import { Playfair_Display } from 'next/font/google';
import CustomCursor from '@/components/CustomCursor';
import "./globals.css";

const playfair = Playfair_Display({ subsets: ['latin'], style: ['normal', 'italic'] });

const siteUrl = "https://varksha.com";
const siteName = "Varksha";
const siteDescription =
  "Varksha is a premium creative digital agency specializing in web & app development, AI video production, and technical consultation. We architect scalable software and grow digital products for startups and modern brands.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Varksha — Creative Digital Agency | Web Dev, AI Video & Consulting",
    template: "%s | Varksha Digital Agency",
  },
  description: siteDescription,
  keywords: [
    "digital agency",
    "web development",
    "app development",
    "AI video production",
    "UGC video",
    "technical consultation",
    "software development",
    "startup agency",
    "creative agency India",
    "UI UX design",
    "scalable software",
    "AI commercials",
    "brand growth",
    "the daily build",
    "varksha",
  ],
  authors: [{ name: "Varksha", url: siteUrl }],
  creator: "Varksha",
  publisher: "Varksha",
  category: "technology",
  classification: "Digital Agency, Software Development, AI Video",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName,
    title: "Varksha — Creative Digital Agency | Web Dev, AI Video & Consulting",
    description: siteDescription,
    images: [
      {
        url: `${siteUrl}/logo.png`,
        width: 1200,
        height: 630,
        alt: "Varksha — Creative Digital Agency",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Varksha — Creative Digital Agency",
    description: siteDescription,
    images: [`${siteUrl}/logo.png`],
    creator: "@thedailybuild",
    site: "@thedailybuild",
  },
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png" },
    ],
    shortcut: "/logo.png",
    apple: "/logo.png",
    other: [
      { rel: "mask-icon", url: "/logo.png" },
    ],
  },
  manifest: "/site.webmanifest",
  verification: {
    google: "",
  },
  other: {
    "theme-color": "#000000",
    "color-scheme": "dark",
    "msapplication-TileColor": "#000000",
    "msapplication-TileImage": "/logo.png",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "apple-mobile-web-app-title": "Varksha",
    "application-name": "Varksha",
    "format-detection": "telephone=no",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={playfair.className}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": `${siteUrl}/#organization`,
                  name: "Varksha",
                  url: siteUrl,
                  logo: {
                    "@type": "ImageObject",
                    url: `${siteUrl}/logo.png`,
                  },
                  description: siteDescription,
                  foundingDate: "2026",
                  email: "pratikmishra1833@gmail.com",
                  sameAs: [
                    "https://www.instagram.com/the.daily.build",
                  ],
                  areaServed: "Worldwide",
                  knowsAbout: [
                    "Web Development",
                    "App Development",
                    "AI Video Production",
                    "UI/UX Design",
                    "Technical Consultation",
                    "Software Architecture",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": `${siteUrl}/#website`,
                  url: siteUrl,
                  name: "Varksha",
                  description: siteDescription,
                  publisher: { "@id": `${siteUrl}/#organization` },
                  inLanguage: "en-IN",
                },
                {
                  "@type": "WebPage",
                  "@id": `${siteUrl}/#webpage`,
                  url: siteUrl,
                  name: "Varksha — Creative Digital Agency",
                  isPartOf: { "@id": `${siteUrl}/#website` },
                  about: { "@id": `${siteUrl}/#organization` },
                  description: siteDescription,
                  inLanguage: "en-IN",
                  breadcrumb: {
                    "@type": "BreadcrumbList",
                    itemListElement: [
                      {
                        "@type": "ListItem",
                        position: 1,
                        name: "Home",
                        item: siteUrl,
                      },
                    ],
                  },
                },
                {
                  "@type": "ProfessionalService",
                  "@id": `${siteUrl}/#service`,
                  name: "Varksha Digital Agency",
                  url: siteUrl,
                  description:
                    "Premium digital agency offering web & app development, AI video production, and technical consultation.",
                  provider: { "@id": `${siteUrl}/#organization` },
                  hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Digital Agency Services",
                    itemListElement: [
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: "Web & App Development",
                          description:
                            "Pixel-perfect UI/UX design, robust software architecture, and workflow automation for scalable digital solutions.",
                        },
                      },
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: "AI Video Production",
                          description:
                            "Cutting-edge AI model powered high-end commercials, product shoots, and captivating visual storytelling.",
                        },
                      },
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: "Technical Consultation",
                          description:
                            "Strategic guidance, digital transformation, and architectural planning for complex technical decisions.",
                        },
                      },
                    ],
                  },
                },
                {
                  "@type": "FAQPage",
                  "@id": `${siteUrl}/#faq`,
                  mainEntity: [
                    {
                      "@type": "Question",
                      name: "What services does Varksha offer?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Varksha offers three core services: Web & App Development (custom software, UI/UX design, workflow automation), AI Video Production (AI-generated commercials, product shoots, visual storytelling), and Technical Consultation (digital transformation strategy, software architecture planning).",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "How can I contact Varksha?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "You can reach Varksha by emailing pratikmishra1833@gmail.com or by following @the.daily.build on Instagram.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "What is Varksha?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Varksha is a creative digital agency founded in 2026, rooted in a transparent, community-first approach. We specialize in building premium software and AI video solutions for startups and modern brands.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Does Varksha do AI video production?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Yes. Varksha uses cutting-edge AI models to produce high-end commercials, product videos, and UGC-style content that is both cost-effective and visually compelling.",
                      },
                    },
                  ],
                },
              ],
            }),
          }}
        />
      </head>
      <body>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
