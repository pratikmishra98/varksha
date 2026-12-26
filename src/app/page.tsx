import Image from "next/image";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import DealIn from "@/components/DealIn";
import Steps from "@/components/Steps";
import Finale from "@/components/Finale";
import Loader from "@/components/Loader";
import WhatsAppFloat from "@/components/WhatsApp";
import SmoothScroll from "@/components/SmoothScroll";
import WorkStack from "@/components/WorkStack";
import { EMAIL, faqs } from "@/lib/content";

const services = [
  {
    title: "Web and app development",
    when: "You need a new website or app",
    text: "Fast, secure websites and apps built around what your business needs to do.",
    points: ["UI and UX design", "Custom software", "Workflow automation"],
    tone: "sun",
    icon: "M8 12 H56 V52 H8 Z M8 22 H56 M26 30 L18 37 L26 44 M38 30 L46 37 L38 44",
  },
  {
    title: "SEO and AI presence",
    when: "People can’t find you online",
    text: "Your site is structured so people can find you in search and in AI answers.",
    points: ["AEO, GEO and SEO", "Content and metadata", "AI-readable pages"],
    tone: "sky",
    icon: "M27 10 a18 18 0 1 0 1 0 M40 41 L55 56 M19 27 C20 21 23 19 28 19",
  },
  {
    title: "Technical consultation",
    when: "You have a hard technical call to make",
    text: "Clear advice on the hard technical decisions, before they get expensive.",
    points: ["Architecture planning", "Infrastructure audits", "Scaling"],
    tone: "lilac",
    icon: "M8 12 H56 V44 H32 L18 55 V44 H8 Z M25 24 C27 18 39 18 38 26 C37 31 32 30 32 34 M32 39 v1",
  },
];

const found = [
  { icon: "M8 8 H40 V40 H8 Z M14 16 H34 M14 24 H28 M14 32 H31", term: "Clear page structure", detail: "Headings and markup that search engines can read without guessing." },
  { icon: "M18 8 C10 8 16 22 8 24 C16 26 10 40 18 40 M30 8 C38 8 32 22 40 24 C32 26 38 40 30 40", term: "Schema markup", detail: "Your business, services and answers described in a format machines understand." },
  { icon: "M27 5 L11 27 H23 L20 43 L37 20 H25 Z", term: "Fast loading", detail: "Pages tuned against Google’s Core Web Vitals." },
  { icon: "M21 9 a13 13 0 1 0 1 0 M31 31 L42 42", term: "Titles and descriptions", detail: "Written for each page, so your listing says what you do." },
  { icon: "M8 10 H40 V34 H24 L14 42 V34 H8 Z M17 22 h1 M24 22 h1 M31 22 h1", term: "Open to AI crawlers", detail: "Assistants are allowed to read your site, so they have something to cite." },
];

const steps = [
  {
    title: "Talk",
    text: "You tell us about your business and what the site or app has to do.",
    who: "Your input",
    icon: "M8 10 H40 V32 H24 L14 40 V32 H8 Z M16 18 H32 M16 24 H26",
  },
  {
    title: "Design",
    text: "You see how it will look and work before we build the whole thing.",
    who: "You review",
    icon: "M10 38 L13 28 L31 10 L38 17 L20 35 Z M27 14 L34 21 M10 38 L20 35",
  },
  {
    title: "Build",
    text: "We develop it, with speed and search built in from the start.",
    who: "We build",
    icon: "M16 14 L6 24 L16 34 M32 14 L42 24 L32 34 M28 9 L20 39",
  },
  {
    title: "Launch",
    text: "We put it live, and can stay on for maintenance and new features.",
    who: "Goes live",
    icon: "M24 5 C34 11 36 24 31 33 H17 C12 24 14 11 24 5 Z M24 15 a4 4 0 1 0 1 0 M17 26 L9 36 L18 34 M31 26 L39 36 L30 34 M21 38 V43 M27 38 V43",
  },
];

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <SmoothScroll />
      <Loader />
      <Header />

      <main id="main">
        <Hero />

        <section id="work" className="section wrap" aria-labelledby="work-heading">
          <h2 id="work-heading">Selected work</h2>
          <WorkStack />
        </section>

        <section id="services" className="section wrap" aria-labelledby="services-heading">
          <h2 id="services-heading">What we do</h2>
          <ul className="services">
            {services.map((service) => (
              <li key={service.title} className="service">
                <div className={`service-head ${service.tone}`}>
                  <svg viewBox="0 0 64 64" aria-hidden="true">
                    <path d={service.icon} />
                  </svg>
                  <p>{service.when}</p>
                </div>
                <div className="service-body">
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <ul>
                    {service.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <a href="#contact" className="service-link">
                    Ask about this<span className="sr-only">: {service.title}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="band" aria-labelledby="found-heading">
          <div className="wrap">
            <DealIn className="found">
              <li className="found-card found-intro">
                <h2 id="found-heading">What goes into getting you found</h2>
                <p>Five things we build into your site, so search engines and AI assistants can both read it.</p>
              </li>
              {found.map((item) => (
                <li key={item.term} className="found-card">
                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    <path d={item.icon} />
                  </svg>
                  <h3>{item.term}</h3>
                  <p>{item.detail}</p>
                  {item.term === "Titles and descriptions" && (
                    <div className="found-example" aria-hidden="true">
                      <small>yourbusiness.com</small>
                      <b>Your Business: what you do, in your city</b>
                      <span>One clear line that tells people why to click.</span>
                    </div>
                  )}
                  {item.term === "Open to AI crawlers" && (
                    <div className="found-example" aria-hidden="true">
                      <small>Someone asks an AI assistant</small>
                      <b>“Who can do this near me?”</b>
                      <span>
                        “Your Business does.” <i>Source: yourbusiness.com</i>
                      </span>
                    </div>
                  )}
                </li>
              ))}
            </DealIn>
          </div>
        </section>

        <section className="quote wrap" aria-label="What a client says">
          <figure className="quote-card">
            <div className="quote-words">
              <svg className="quote-mark" viewBox="0 0 80 60" aria-hidden="true">
                <path d="M30 8 C16 14 8 26 8 40 C8 49 14 54 21 54 C28 54 33 49 33 42 C33 35 28 31 21 31 C21 23 26 17 34 13 Z M70 8 C56 14 48 26 48 40 C48 49 54 54 61 54 C68 54 73 49 73 42 C73 35 68 31 61 31 C61 23 66 17 74 13 Z" />
              </svg>
              <blockquote>
                Varksha didn’t just build a website, they engineered a platform that revolutionized our{" "}
                <mark>organic reach and digital footprint.</mark>
              </blockquote>
              <figcaption>
                <span className="avatar" aria-hidden="true">P</span>
                <span>
                  <b>The Pakhis Team</b>
                  Founders, heritage clothing label
                </span>
                <a href="#pakhis" className="quote-link">
                  See the project <span aria-hidden="true">→</span>
                </a>
              </figcaption>
            </div>
            <div className="quote-shot">
              <Image src="/work/pakhis-phone.jpg" alt="" width={390} height={844} sizes="240px" />
            </div>
          </figure>
        </section>

        <section id="process" className="section wrap" aria-labelledby="process-heading">
          <h2 id="process-heading">How we work</h2>
          <Steps>
            {steps.map((step) => (
              <li key={step.title}>
                <span className="step-knot" aria-hidden="true" />
                <div className="step-card">
                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    <path d={step.icon} />
                  </svg>
                  <span className="step-who">{step.who}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </Steps>
          <p className="steps-next">
            It starts with a conversation.
            <a href="#contact" className="quote-link">
              Tell us about yours <span aria-hidden="true">→</span>
            </a>
          </p>
        </section>

        <section id="faq" className="section wrap split" aria-labelledby="faq-heading">
          <div className="faq-intro">
            <h2 id="faq-heading">Questions</h2>
            <p>The things people ask us before starting.</p>
            <a href={`mailto:${EMAIL}`} className="faq-ask">
              Ask us something else <span aria-hidden="true">→</span>
            </a>
          </div>
          {/* A shared name lets the browser close one answer when another opens. */}
          <div className="faq">
            {faqs.map((faq, i) => (
              <details key={faq.question} className="faq-item" name="faq" open={i === 0}>
                <summary>
                  <h3>{faq.question}</h3>
                  <span className="faq-toggle" aria-hidden="true" />
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <Finale />
        <WhatsAppFloat />
      </main>
    </>
  );
}
