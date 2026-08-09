"use client";
import React, { useState, useEffect } from 'react';
import { ArrowRight, ArrowLeft, X, Asterisk, ArrowUpRight, ArrowDownRight, Code, PenTool, Film, Zap, User, Layers, Play, Menu } from 'lucide-react';
import './globals.css';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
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
            <a href="mailto:pratikmishra1833@gmail.com" role="menuitem" onClick={() => setIsMenuOpen(false)}>Contact</a>
          </div>
          
          <div className="nav-actions">
            <a href="mailto:pratikmishra1833@gmail.com" className="btn-outline">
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

          <div className="floating-glass-pill reveal reveal-fade-left" style={{ transitionDelay: '0.4s' }} aria-hidden="true">
            <div className="status-dot"></div>
            <span>Creative Digital Studio</span>
          </div>

          <h1 className="hero-title-stack reveal" aria-label="Architect Growth — Varksha builds scalable digital products">
            <div className="title-row">
              <span className="reveal-mask">
                <span className="reveal-mask-inner" style={{ transitionDelay: '0.1s' }}>
                  <span className="icon-box-a" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 22L12 2l8 20" />
                      <path d="M8 14h8" />
                    </svg>
                  </span>
                </span>
              </span>
              <span className="reveal-mask">
                <span className="reveal-mask-inner" style={{ transitionDelay: '0.2s' }}>RCHITECT</span>
              </span>
              <span className="reveal-mask" style={{ marginLeft: '40px' }}>
                <span className="reveal-mask-inner title-note" style={{ transitionDelay: '0.3s', marginLeft: 0 }}>SYSTEM DESIGN</span>
              </span>
            </div>
            <div className="title-row">
              <span className="reveal-mask">
                <span className="reveal-mask-inner" style={{ transitionDelay: '0.4s' }}>GR</span>
              </span>
              <span className="reveal-mask">
                <span className="reveal-mask-inner" style={{ transitionDelay: '0.5s' }}>
                  <span className="icon-box-o" aria-hidden="true">
                    <ArrowUpRight strokeWidth={3} />
                  </span>
                </span>
              </span>
              <span className="reveal-mask">
                <span className="reveal-mask-inner" style={{ transitionDelay: '0.6s' }}>WTH</span>
              </span>
              <span className="reveal-mask" style={{ marginLeft: '40px' }}>
                <span className="reveal-mask-inner title-note" style={{ transitionDelay: '0.7s', marginLeft: 0 }}>SCALABILITY</span>
              </span>
            </div>
          </h1>
          
          <div className="hero-content reveal reveal-fade-up" style={{ transitionDelay: '0.3s' }}>
            <div className="stats">
              <div className="avatars" aria-hidden="true">
                <div className="avatar"></div>
                <div className="avatar"></div>
                <div className="avatar"></div>
                <div className="avatar icon"><Asterisk size={16}/></div>
              </div>
              <p>Engineers &amp; Designers dedicated to<br/>making your products unforgettable.</p>
            </div>
            
            <a href="mailto:pratikmishra1833@gmail.com" className="btn-solid" aria-label="Contact Varksha — Let's Talk">
              Let's Talk <ArrowRight size={18}/>
            </a>
          </div>

          <div className="social-float reveal reveal-fade-left" style={{ transitionDelay: '0.5s' }}>
            <a href="https://www.instagram.com/the.daily.build?igsh=MTV1NHV5bzh4cm9oMg%3D%3D&utm_source=qr" target="_blank" rel="noreferrer" className="social-icon" aria-label="Follow Varksha on Instagram">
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
            <h2 id="about-heading">Rooted in community. Built for scale.</h2>
            <p itemProp="description">
              Varksha began as a transparent, founder-led journey documented on social media. Through consistent growth and adaptation, we&apos;ve evolved into a specialized technical agency partnering with modern brands to deliver premium software and AI video solutions.
            </p>
          </div>
          <a href="https://www.instagram.com/the.daily.build?igsh=MTV1NHV5bzh4cm9oMg%3D%3D&utm_source=qr" target="_blank" rel="noreferrer" className="origin-btn reveal reveal-fade-left" aria-label="Watch Varksha's journey on Instagram">
            Watch our journey <Play size={18} fill="currentColor" aria-hidden="true" />
          </a>
        </section>

        {/* Services Section */}
        <section id="services" className="services-section" aria-labelledby="services-heading" itemScope itemType="https://schema.org/Service">
          <div className="services-left reveal reveal-fade-up">
            <span className="section-subtitle">WE BUILD DIGITAL EXPERIENCES</span>
            <h2 id="services-heading" className="services-title">WE DESIGN, DEVELOP &amp; <br /><span className="color-accent">GROW</span> DIGITAL PRODUCTS.</h2>
            <p className="services-desc" itemProp="description">A digital agency helping startups and brands build impactful products and grow faster.</p>
            <div className="services-actions">
               <button className="btn-accent" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })} aria-label="View our work — scroll to projects">View Our Work <ArrowDownRight size={18} aria-hidden="true"/></button>
               <button className="btn-text" onClick={handleServicesClick} aria-label="Highlight our services">Our Services <ArrowRight size={18} aria-hidden="true"/></button>
            </div>
          </div>
          <div className="services-right" role="list" aria-label="Our services">
             <article className="service-card horizontal reveal reveal-fade-up" style={{ transitionDelay: '0.1s' }} role="listitem" itemScope itemType="https://schema.org/Service">
               <div className="service-icon" aria-hidden="true"><Code size={28}/></div>
               <div className="service-card-content">
                 <h3 itemProp="name">Web &amp; App Development</h3>
                 <p itemProp="description">From pixel-perfect UI/UX design to robust software architecture and workflow automation, we build scalable digital solutions.</p>
               </div>
               <div className="service-hover-arrow" aria-hidden="true"><ArrowRight size={32} /></div>
             </article>
             <article className="service-card horizontal reveal reveal-fade-up" style={{ transitionDelay: '0.2s' }} role="listitem" itemScope itemType="https://schema.org/Service">
               <div className="service-icon" aria-hidden="true"><Film size={28}/></div>
               <div className="service-card-content">
                 <h3 itemProp="name">AI Video Production</h3>
                 <p itemProp="description">We leverage cutting-edge AI models to generate high-end commercials, product shoots, and captivating visual storytelling.</p>
               </div>
               <div className="service-hover-arrow" aria-hidden="true"><ArrowRight size={32} /></div>
             </article>
             <article className="service-card horizontal reveal reveal-fade-up" style={{ transitionDelay: '0.3s' }} role="listitem" itemScope itemType="https://schema.org/Service">
               <div className="service-icon" aria-hidden="true"><User size={28}/></div>
               <div className="service-card-content">
                 <h3 itemProp="name">Technical Consultation</h3>
                 <p itemProp="description">Strategic guidance, digital transformation, and architectural planning to help you navigate complex technical decisions.</p>
               </div>
               <div className="service-hover-arrow" aria-hidden="true"><ArrowRight size={32} /></div>
             </article>
          </div>
        </section>

        {/* Concept Projects */}
        <section id="projects" className="work-section" aria-labelledby="projects-heading">
           <div className="work-header reveal reveal-fade-up">
             <h2 id="projects-heading">Concept Projects</h2>
             <a href="#projects" aria-label="View all Varksha projects">View our vision <ArrowRight size={16} aria-hidden="true"/></a>
           </div>
           <div className="work-grid" role="list" aria-label="Portfolio projects">
              <a href="https://richhstreetcoffee.com/" target="_blank" rel="noopener noreferrer" className="work-item project-card reveal reveal-fade-up" style={{ transitionDelay: '0.1s' }} role="listitem" aria-label="Richh Street Coffee — Web Development project">
                <img src="/project-richh.png" alt="Richh Street Coffee website — Web Development project by Varksha" className="project-image" width="600" height="400" loading="lazy" />
                <div className="project-info">
                  <span className="project-category">Web Development</span>
                  <h3 className="project-title">Richh Street Coffee</h3>
                </div>
              </a>
              <a href="https://ajinkyajadhav.co.in/" target="_blank" rel="noopener noreferrer" className="work-item project-card reveal reveal-fade-up" style={{ transitionDelay: '0.2s' }} role="listitem" aria-label="Ajinkya Jadhav Photography portfolio project">
                <img src="/project-ajinkya.jpg" alt="Ajinkya Jadhav Photography portfolio website built by Varksha" className="project-image" width="600" height="400" loading="lazy" />
                <div className="project-info">
                  <span className="project-category">Photography Portfolio</span>
                  <h3 className="project-title">Ajinkya Jadhav</h3>
                </div>
              </a>
              <a href="https://gatewayhorizoninternational.com/" target="_blank" rel="noopener noreferrer" className="work-item project-card reveal reveal-fade-up" style={{ transitionDelay: '0.3s' }} role="listitem" aria-label="Gateway Horizon International e-commerce project">
                <img src="/project-gateway.png" alt="Gateway Horizon International e-commerce website developed by Varksha" className="project-image" width="600" height="400" loading="lazy" />
                <div className="project-info">
                  <span className="project-category">E-Commerce Development</span>
                  <h3 className="project-title">Gateway Horizon</h3>
                </div>
              </a>
           </div>
        </section>

        {/* Vertical Video Showcase */}
        <section className="vertical-video-section" aria-labelledby="video-heading">
           <div className="vertical-video-container">
             <div className="vertical-video-header reveal reveal-fade-up">
               <h2 id="video-heading">AI Video Example</h2>
             </div>
             
             <div className="vertical-video-outer-wrapper reveal reveal-scale-up">
               <svg className="video-border-marquee" viewBox="0 0 480 806" preserveAspectRatio="none">
                 <path id="border-path" fill="none" d="M 63 15 H 417 A 48 48 0 0 1 465 63 V 743 A 48 48 0 0 1 417 791 H 63 A 48 48 0 0 1 15 743 V 63 A 48 48 0 0 1 63 15 Z" />
                 <text className="marquee-text" fill="#E1DCC9" fontSize="14" letterSpacing="4">
                   <textPath href="#border-path" startOffset="0%">
                     <animate attributeName="startOffset" from="0%" to="-100%" begin="0s" dur="40s" repeatCount="indefinite" />
                     AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • AI VIDEO • 
                   </textPath>
                 </text>
               </svg>
               <div className="vertical-video-wrapper">
                  {!isVideoLoaded && <div className="skeleton-loader" role="status" aria-label="Loading video"></div>}
                  <video 
                    src="/video/only%20ai%20part-richhstreet.mp4" 
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                    className="vertical-video-element"
                    onCanPlayThrough={() => setIsVideoLoaded(true)}
                    aria-label="AI-generated video production demo — Richh Street Coffee commercial by Varksha"
                    title="AI Video Production — Varksha"
                  />
               </div>
             </div>
           </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section" aria-label="Contact Varksha — Start a project">
          <a href="mailto:pratikmishra1833@gmail.com" className="cta-pill-link reveal reveal-scale-up" aria-label="Email Varksha to get started">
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
            <div className="available-badge" role="status" aria-label="Currently available for new projects">
              <div className="dot" aria-hidden="true"></div> Available for work
            </div>
            <p>Elevate your digital presence with Varksha.<br/>Let&apos;s create something extraordinary together.</p>
          </div>
          <nav className="footer-right" aria-label="Footer navigation">
            <div className="footer-col">
              <h3>Menu</h3>
              <div className="footer-menu-horizontal">
                <a href="#home">Home</a>
                <a href="#projects">Projects</a>
                <a href="#about">About</a>
                <a href="mailto:pratikmishra1833@gmail.com">Contact</a>
              </div>
            </div>
            <div className="footer-col">
              <h3>Follow Us</h3>
              <a href="https://www.instagram.com/the.daily.build?igsh=MTV1NHV5bzh4cm9oMg%3D%3D&utm_source=qr" target="_blank" rel="noreferrer" aria-label="Follow the.daily.build on Instagram">Instagram</a>
            </div>
          </nav>
        </div>
        
        <div className="footer-bottom reveal reveal-fade-up" style={{ transitionDelay: '0.2s' }}>
          <p className="giant-text" aria-hidden="true">varksha</p>
          <div className="footer-bar">
            <small>&copy; 2026 Varksha. All rights reserved.</small>
            <a href="mailto:pratikmishra1833@gmail.com" className="footer-email" aria-label="Email Varksha">pratikmishra1833@gmail.com</a>
          </div>
        </div>
      </footer>
    </>
  );
}
