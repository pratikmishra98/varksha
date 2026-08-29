"use client";
import React, { useState, useEffect } from 'react';
import { ArrowRight, ArrowLeft, X, Asterisk, ArrowUpRight, ArrowDownRight, Code, PenTool, Film, Zap, User, Layers, Play, Menu, Brain, Target, Quote, ChevronDown } from 'lucide-react';
import './globals.css';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      question: "What exactly do you do?",
      answer: "We are a specialized technical agency with web development at our core. We build high-performance, custom web applications and augment them with industry-leading SEO and AI presence strategies to ensure maximum visibility and growth."
    },
    {
      question: "How long does a typical project take?",
      answer: "A high-performance web platform typically takes 2 to 6 weeks from architecture to deployment. Complex custom software or enterprise SEO integrations can take 8 to 12 weeks, depending on the technical requirements."
    },
    {
      question: "What technologies do you use?",
      answer: "We specialize in modern, high-performance tech stacks. For web development, we leverage React, Next.js, and headless architectures for lightning-fast load times. For SEO and AI, we implement schema-rich data structures and integrate with cutting-edge LLM APIs to keep your brand ahead of the curve."
    },
    {
      question: "Do you offer post-launch support?",
      answer: "Absolutely. We view our client relationships as long-term partnerships. We offer flexible retainer packages for ongoing maintenance, SEO optimization, and feature development to ensure your product scales with your business."
    }
  ];
  const handleServicesClick = () => {
    const cards = document.querySelectorAll('.service-card');
    cards.forEach(card => card.classList.add('highlight-pop'));
    setTimeout(() => {
      cards.forEach(card => card.classList.remove('highlight-pop'));
    }, 1500);
  };

  useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
    return () => document.body.classList.remove('menu-open');
  }, [isMenuOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="grid-lines">
        <div></div><div></div><div></div><div></div><div></div><div></div>
      </div>

      <main className="container">
        {/* Navbar */}
        <nav className="navbar" aria-label="Main navigation">
          <div className="logo">
            <a href="#home" aria-label="Varksha home">
              <img src="/logo-transparent.png" alt="Varksha — Creative Digital Agency" className="nav-logo-img" width="120" height="60" />
            </a>
          </div>

          <div className={`nav-links ${isMenuOpen ? 'mobile-open' : ''}`} role="menubar">
            <a href="#home" className="active" role="menuitem" onClick={() => setIsMenuOpen(false)}>Home</a>
            <a href="#projects" role="menuitem" onClick={() => setIsMenuOpen(false)}>Projects</a>
            <a href="#about" role="menuitem" onClick={() => setIsMenuOpen(false)}>About</a>
            <a href="mailto:connect@varksha.com" role="menuitem" onClick={() => setIsMenuOpen(false)}>Contact</a>
          </div>

          <div className="nav-actions">
            <a href="mailto:connect@varksha.com" className="btn-outline">
              Book a Meeting <ArrowRight size={16} />
            </a>
            <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label={isMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={isMenuOpen}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {/* Hero */}
        <section id="home" className="hero" aria-label="Hero — Varksha Creative Digital Agency">
          <div className="hero-vertical-text" aria-hidden="true">
            <span className="reveal reveal-fade-up" style={{ display: 'inline-block' }}>EST. 2026 // VARKSHA</span>
          </div>

          <a href="https://www.instagram.com/reel/DbqoAwVtrbU/?igsh=MTlla25idmE5d3ExMQ==" target="_blank" rel="noopener noreferrer" aria-label="Watch our AI video showreel on Instagram" className="hero-play-badge reveal reveal-scale-up" style={{ transitionDelay: '0.2s', textDecoration: 'none', color: 'inherit' }}>
            <svg viewBox="0 0 100 100" width="120" height="120" aria-hidden="true">
              <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="none" />
              <text>
                <textPath href="#circlePath" fill="var(--text-main)" fontSize="10.5" letterSpacing="1.5">
                  WATCH SHOWREEL • WATCH SHOWREEL •
                </textPath>
              </text>
            </svg>
            <div className="play-icon" aria-hidden="true"><Play size={18} fill="currentColor" /></div>
          </a>



          <h1 className="hero-title-stack reveal">
            <span className="sr-only">Varksha | Digital Agency for Web Development, SEO & AI Presence</span>
            <div className="title-animated-wrapper" aria-hidden="true">
              <div className="title-row">
              <span className="reveal-mask">
                <span className="reveal-mask-inner" style={{ transitionDelay: '0.1s' }}>
                  <span className="icon-box-a" aria-hidden="true" style={{ width: '0.9em', height: '0.9em', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Brain strokeWidth={2} />
                  </span>
                </span>
              </span>
              <span className="reveal-mask">
                <span className="reveal-mask-inner" style={{ transitionDelay: '0.2s', marginLeft: '10px' }}>NEURAL</span>
              </span>
              <span className="reveal-mask" style={{ marginLeft: '40px' }}>
                <span className="reveal-mask-inner title-note" style={{ transitionDelay: '0.3s', marginLeft: 0 }}>AI PRESENCE</span>
              </span>
            </div>
            <div className="title-row">
              <span className="reveal-mask">
                <span className="reveal-mask-inner" style={{ transitionDelay: '0.4s' }}>DISC</span>
              </span>
              <span className="reveal-mask">
                <span className="reveal-mask-inner" style={{ transitionDelay: '0.5s' }}>
                  <span className="icon-box-o" aria-hidden="true">
                    <Target strokeWidth={2.5} />
                  </span>
                </span>
              </span>
              <span className="reveal-mask">
                <span className="reveal-mask-inner" style={{ transitionDelay: '0.6s' }}>VERY</span>
              </span>
              <span className="reveal-mask" style={{ marginLeft: '40px' }}>
                <span className="reveal-mask-inner title-note" style={{ transitionDelay: '0.7s', marginLeft: 0 }}>SEO DRIVEN</span>
              </span>
              </div>
            </div>
          </h1>

          <div className="hero-content reveal reveal-fade-up" style={{ transitionDelay: '0.3s' }}>
            <div className="stats">
              <div className="avatars" aria-hidden="true">
                <div className="avatar"></div>
                <div className="avatar"></div>
                <div className="avatar"></div>
                <div className="avatar icon"><Asterisk size={16} /></div>
              </div>
              <p>Engineering high-performance web platforms,<br />dominating search, and integrating AI.</p>
            </div>

            <a href="mailto:connect@varksha.com" className="btn-solid" aria-label="Contact Varksha — Let's Talk">
              Let's Talk <ArrowRight size={18} />
            </a>
          </div>

          <div className="social-float reveal reveal-fade-left" style={{ transitionDelay: '0.5s' }}>
            <a href="https://www.instagram.com/the.daily.build" target="_blank" rel="noreferrer" className="social-icon" aria-label="Follow Varksha on Instagram">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="origin-banner" aria-labelledby="about-heading" itemScope itemType="https://schema.org/AboutPage">
          <div className="origin-content reveal reveal-fade-up">
            <h2 id="about-heading">Architecting the digital future.</h2>
            <p itemProp="description">
              We are a specialized technical agency with web development at our core. We partner with modern brands to engineer scalable platforms, architect dominant SEO strategies, and integrate cutting-edge AI presence.
            </p>
          </div>
          <a href="https://www.instagram.com/the.daily.build" target="_blank" rel="noreferrer" className="origin-btn reveal reveal-fade-left" aria-label="Watch Varksha's journey on Instagram">
            Watch our journey <Play size={18} fill="currentColor" aria-hidden="true" />
          </a>
        </section>

        {/* Services Section */}
        <section id="services" className="services-section-modern" aria-labelledby="services-heading" itemScope itemType="https://schema.org/Service">
          <div className="services-header-modern reveal reveal-fade-up">
            <span className="section-subtitle">WE BUILD DIGITAL EXPERIENCES</span>
            <h2 id="services-heading" className="services-title-modern">WE ENGINEER, OPTIMIZE &amp; <br /><span className="color-accent">SCALE</span> DIGITAL PLATFORMS.</h2>
          </div>

          <div className="services-list-modern" role="list">
            {/* Service 1 */}
            <article className="service-row reveal reveal-fade-up" style={{ transitionDelay: '0.1s' }} role="listitem">
              <div className="service-row-number" aria-hidden="true">01</div>
              <div className="service-row-title">
                <h3 itemProp="name">Web &amp; App Development</h3>
                <p itemProp="description">Our core expertise. We engineer fast, secure, and infinitely scalable web platforms tailored to your business goals using modern architectures.</p>
              </div>
              <div className="service-row-icon" aria-hidden="true"><Code size={36} strokeWidth={1} /></div>
              <div className="service-hover-indicator" aria-hidden="true"><ArrowRight size={24} /></div>
            </article>

            {/* Service 2 */}
            <article className="service-row reveal reveal-fade-up" style={{ transitionDelay: '0.2s' }} role="listitem">
              <div className="service-row-number" aria-hidden="true">02</div>
              <div className="service-row-title">
                <h3 itemProp="name">SEO &amp; AI Presence</h3>
                <p itemProp="description">We go beyond traditional SEO. We build LLM-optimized architectures and data structures ensuring your brand dominates both standard search and AI discovery.</p>
              </div>
              <div className="service-row-icon" aria-hidden="true"><Target size={36} strokeWidth={1} /></div>
              <div className="service-hover-indicator" aria-hidden="true"><ArrowRight size={24} /></div>
            </article>

            {/* Service 3 */}
            <article className="service-row reveal reveal-fade-up" style={{ transitionDelay: '0.3s' }} role="listitem">
              <div className="service-row-number" aria-hidden="true">03</div>
              <div className="service-row-title">
                <h3 itemProp="name">Technical Consultation</h3>
                <p itemProp="description">Strategic technical guidance, infrastructure auditing, and architectural planning to help you navigate complex decisions and scale efficiently.</p>
              </div>
              <div className="service-row-icon" aria-hidden="true"><Layers size={36} strokeWidth={1} /></div>
              <div className="service-hover-indicator" aria-hidden="true"><ArrowRight size={24} /></div>
            </article>
          </div>
        </section>

        {/* Concept Projects (Masonry Grid) */}
        <section id="projects" className="work-section" aria-labelledby="projects-heading">
          <div className="work-header reveal reveal-fade-up">
            <h2 id="projects-heading">Concept Projects</h2>
            <a href="#projects" aria-label="View all Varksha projects">View our vision <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="work-grid">

            {/* 1. Richh — Col 1 */}
            <a href="https://richhstreetcoffee.com/" target="_blank" rel="noopener noreferrer" className="work-item project-card bento-richh reveal reveal-fade-up" style={{ transitionDelay: '0.05s' }} aria-label="Richh Street Coffee — Web Development">
              <img src="/project-richh.png" alt="Richh Street Coffee by Varksha" className="project-image" loading="lazy" />
              <div className="project-info">
                <span className="project-category">Web Development</span>
                <h3 className="project-title">Richh Street Coffee</h3>
              </div>
              <div className="project-index" aria-hidden="true">01</div>
            </a>

            {/* 2. SEO — Col 1 */}
            <div className="work-item bento-seo reveal reveal-fade-up" style={{ transitionDelay: '0.1s' }}>
              <div className="bento-seo-inner">
                <div className="bento-tag">SEO</div>
                <div className="bento-stat-number">
                  <Target size={26} strokeWidth={2} className="bento-icon" aria-hidden="true" />
                  #1
                </div>
                <p className="bento-stat-label">Rank target on Google</p>
                <ul className="bento-feature-list" aria-label="SEO features">
                  <li>Semantic HTML &amp; Schema Markup</li>
                  <li>Core Web Vitals optimised</li>
                  <li>Metadata &amp; content strategy</li>
                </ul>
                <a href="https://richhstreetcoffee.com/" target="_blank" rel="noopener noreferrer" className="bento-site-link" aria-label="See SEO on Richh Street Coffee">richhstreetcoffee.com <ArrowUpRight size={12} /></a>
              </div>
            </div>

            {/* 3. Ajinkya — Col 2 */}
            <a href="https://ajinkyajadhav.co.in/" target="_blank" rel="noopener noreferrer" className="work-item project-card bento-ajinkya reveal reveal-fade-up" style={{ transitionDelay: '0.15s' }} aria-label="Ajinkya Jadhav Photography portfolio">
              <img src="/project-ajinkya.jpg" alt="Ajinkya Jadhav Photography by Varksha" className="project-image" loading="lazy" />
              <div className="project-info">
                <span className="project-category">Photography Portfolio</span>
                <h3 className="project-title">Ajinkya Jadhav</h3>
              </div>
              <div className="project-index" aria-hidden="true">02</div>
            </a>

            {/* 4. AI — Col 2 */}
            <div className="work-item bento-ai reveal reveal-fade-up" style={{ transitionDelay: '0.2s' }}>
              <div className="bento-ai-inner">
                <div className="bento-tag">AI Presence</div>
                <Brain size={36} strokeWidth={1.5} className="bento-icon bento-icon--large" aria-hidden="true" />
                <p className="bento-ai-headline">Websites that think.<br />Brands that rank.</p>
                <div className="bento-ai-pills" aria-label="AI capabilities">
                  <span>AI Video</span>
                  <span>SEO Ready</span>
                  <span>LLM-Friendly</span>
                </div>
                <a href="https://pakhis.com/" target="_blank" rel="noopener noreferrer" className="bento-site-link" aria-label="See AI presence on Pakhis">pakhis.com <ArrowUpRight size={12} /></a>
              </div>
            </div>

            {/* 5. Trust / Testimonial — Col 3 */}
            <div className="work-item bento-testimonial reveal reveal-fade-up" style={{ transitionDelay: '0.25s' }}>
              <div className="bento-testimonial-inner">
                <div className="bento-tag">Client Voice</div>
                <Quote size={28} strokeWidth={1.5} className="bento-icon bento-icon--large" aria-hidden="true" />
                <blockquote className="bento-quote">
                  "Varksha didn't just build a website, they engineered a platform that revolutionized our organic reach and digital footprint."
                </blockquote>
                <div className="bento-quote-author">
                  <div className="author-avatar">
                    <img src="/project-pakhis.jpg" alt="Pakhis" />
                  </div>
                  <div className="author-info">
                    <span className="author-name">The Pakhis Team</span>
                    <span className="author-role">Founders</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 6. Pakhis — Col 3 */}
            <a href="https://pakhis.com/" target="_blank" rel="noopener noreferrer" className="work-item project-card bento-pakhis reveal reveal-fade-up" style={{ transitionDelay: '0.3s' }} aria-label="Pakhis — Heritage E-Commerce">
              <img src="/project-pakhis.jpg" alt="Pakhis by Varksha" className="project-image" loading="lazy" />
              <div className="project-info">
                <span className="project-category">E-Commerce</span>
                <h3 className="project-title">Pakhis</h3>
              </div>
              <div className="project-index" aria-hidden="true">03</div>
            </a>

          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="faq-section" aria-labelledby="faq-heading" itemScope itemType="https://schema.org/FAQPage">
          <div className="faq-header reveal reveal-fade-up">
            <span className="section-subtitle">THE DETAILS</span>
            <h2 id="faq-heading" className="faq-title">Frequently Asked <span className="color-accent">Questions</span></h2>
          </div>
          <div className="faq-list reveal reveal-fade-up" style={{ transitionDelay: '0.1s' }}>
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className={`faq-item ${isOpen ? 'open' : ''}`}
                  itemScope itemProp="mainEntity" itemType="https://schema.org/Question"
                >
                  <button
                    className="faq-question"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                  >
                    <h3 itemProp="name">{faq.question}</h3>
                    <div className="faq-icon-wrap" aria-hidden="true">
                      <ChevronDown size={24} className="faq-icon" />
                    </div>
                  </button>
                  <div className="faq-answer-wrapper">
                    <div className="faq-answer-inner">
                      <div className="faq-answer-content" itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                        <p itemProp="text">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section" aria-label="Contact Varksha — Start a project">
          <a href="mailto:connect@varksha.com" className="cta-pill-link reveal reveal-scale-up" aria-label="Email Varksha to get started">
            <div className="cta-pill">
              <div className="cta-grid-bg" aria-hidden="true"></div>
              <div className="cta-content">
                <div className="cta-btn-circle" aria-hidden="true">
                  <ArrowRight size={28} />
                </div>
                <h2 className="cta-text-wrapper">
                  <span className="cta-text-inner">
                    <span className="cta-text-primary">Let&apos;s Get Started</span>
                    <span className="cta-text-secondary">Let&apos;s Get Started</span>
                  </span>
                </h2>
              </div>
            </div>
          </a>
        </section>

      </main>

      {/* Footer Section */}
      <footer className="footer-section" itemScope itemType="https://schema.org/WPFooter" aria-label="Site footer">
        <div className="footer-top reveal reveal-fade-up">
          <div className="footer-left">

            <p>Engineering scalable platforms. Dominating search.<br />Let&apos;s build your digital future.</p>
          </div>
          <nav className="footer-right" aria-label="Footer navigation">
            <div className="footer-col">
              <h3>Menu</h3>
              <div className="footer-menu-horizontal">
                <a href="#home">Home</a>
                <a href="#projects">Projects</a>
                <a href="#about">About</a>
                <a href="mailto:connect@varksha.com">Contact</a>
              </div>
            </div>
            <div className="footer-col">
              <h3>Follow Us</h3>
              <a href="https://www.instagram.com/the.daily.build" target="_blank" rel="noreferrer" aria-label="Follow the.daily.build on Instagram">Instagram</a>
            </div>
          </nav>
        </div>

        <div className="footer-bottom reveal reveal-fade-up" style={{ transitionDelay: '0.2s' }}>
          <p className="giant-text" aria-hidden="true">varksha</p>
          <div className="footer-bar">
            <small>&copy; 2026 Varksha. All rights reserved.</small>
            <a href="mailto:connect@varksha.com" className="footer-email" aria-label="Email Varksha">connect@varksha.com</a>
          </div>
        </div>
      </footer>
    </>
  );
}
