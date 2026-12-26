import type { Metadata, Viewport } from "next";
import { Anek_Latin } from "next/font/google";
import { faqs, projects } from "@/lib/content";
import "./globals.css";

export const viewport: Viewport = { themeColor: "#2436d9", colorScheme: "light" };

const font = Anek_Latin({ subsets: ["latin"], axes: ["wdth"], variable: "--font-sans" });

const siteUrl = "https://varksha.com";
const siteName = "Varksha";
const siteTitle = "Varksha · Websites that get found. SEO, AEO, GEO";
const siteDescription =
  "Varksha builds fast websites and apps that get found on Google and in AI answers, with SEO, AEO and GEO built in.";
// Shown when the link is shared. The wide card comes first; the square one is for apps that prefer it.
const cards = [
  { url: "/og/card.png", width: 1200, height: 630, alt: "Varksha. We build websites that get found.", type: "image/png" },
  { url: "/og/card-square.png", width: 1200, height: 1200, alt: "Varksha. We build websites that get found.", type: "image/png" },
];

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Varksha",
  },
  description: siteDescription,
  keywords: [
    "web development",
    "app development",
    "SEO",
    "answer engine optimization",
    "AEO",
    "generative engine optimization",
    "GEO",
    "AI search visibility",
    "technical consultation",
    "Varksha",
  ],
  authors: [{ name: "Varksha", url: siteUrl }],
  creator: "Varksha",
  publisher: "Varksha",
  category: "technology",
  classification: "Web and app development, SEO, AEO, GEO",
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
    title: siteTitle,
    description: siteDescription,
    images: cards,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [cards[0]],
    creator: "@thedailybuild",
    site: "@thedailybuild",
  },
  icons: {
    icon: [{ url: "/icons/tab.svg", type: "image/svg+xml" }],
    apple: "/icons/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  other: {
    "msapplication-TileColor": "#2436d9",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "apple-mobile-web-app-title": "Varksha",
    "application-name": "Varksha",
    "format-detection": "telephone=no",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={font.variable}>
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
                    url: `${siteUrl}/icons/icon-512.png`,
                  },
                  description: siteDescription,
                  foundingDate: "2026",
                  email: "connect@varksha.com",
                  contactPoint: {
                    "@type": "ContactPoint",
                    "email": "connect@varksha.com",
                    "contactType": "customer service"
                  },
                  areaServed: "Worldwide",
                  knowsAbout: [
                    "Web Development",
                    "App Development",
                    "Search engine optimization",
                    "Answer engine optimization",
                    "Generative engine optimization",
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
                  name: siteTitle,
                  primaryImageOfPage: `${siteUrl}/og/card.png`,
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
                          name: "SEO & AI Presence",
                          description:
                            "LLM-optimized architectures and data structures ensuring your brand dominates standard search and AI discovery.",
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
                  "@type": "ItemList",
                  "@id": `${siteUrl}/#work`,
                  name: "Selected work",
                  itemListElement: projects.map((project, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    item: { "@type": "CreativeWork", name: project.name, description: project.kind, url: project.url, creator: { "@id": `${siteUrl}/#organization` } },
                  })),
                },
                {
                  "@type": "FAQPage",
                  "@id": `${siteUrl}/#faq`,
                  mainEntity: faqs.map((faq) => ({
                    "@type": "Question",
                    name: faq.question,
                    acceptedAnswer: { "@type": "Answer", text: faq.answer },
                  })),
                },
              ],
            }),
          }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
