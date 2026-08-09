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
        <nav className="navbar reveal reveal-fade-down">
          <div className="logo">
            <img src="/logo-transparent.png" alt="Varksha Logo" className="nav-logo-img" />
          </div>
          
          <div className={`nav-links ${isMenuOpen ? 'mobile-open' : ''}`}>
            <a href="#home" className="active" onClick={() => setIsMenuOpen(false)}>Home</a>
            <a href="#projects" onClick={() => setIsMenuOpen(false)}>Projects</a>
            <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
            <a href="mailto:pratikmishra1833@gmail.com" onClick={() => setIsMenuOpen(false)}>Contact</a>
          </div>
          
          <div className="nav-actions">
            <button className="btn-outline" onClick={() => window.location.href = "mailto:pratikmishra1833@gmail.com"}>
              Book a Meeting <ArrowRight size={16} />
            </button>
            <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {/* Hero */}
        <section id="home" className="hero">
          <div className="hero-vertical-text">
            <span className="reveal reveal-fade-up" style={{ display: 'inline-block' }}>EST. 2026 // VARKSHA</span>
          </div>
          
          <a href="https://www.instagram.com/reel/DbqoAwVtrbU/?igsh=MTlla25idmE5d3ExMQ==" target="_blank" rel="noopener noreferrer" className="hero-play-badge reveal reveal-scale-up" style={{ transitionDelay: '0.2s', textDecoration: 'none', color: 'inherit' }}>
            <svg viewBox="0 0 100 100" width="120" height="120">
              <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="none" />
              <text>
                <textPath href="#circlePath" fill="var(--text-main)" fontSize="10.5" letterSpacing="1.5">
                  WATCH SHOWREEL • WATCH SHOWREEL • 
                </textPath>
              </text>
            </svg>
            <div className="play-icon"><Play size={18} fill="currentColor" /></div>
          </a>

          <div className="floating-glass-pill reveal reveal-fade-left" style={{ transitionDelay: '0.4s' }}>
            <div className="status-dot"></div>
            <span>Creative Digital Studio</span>
          </div>

          <div className="hero-title-stack reveal">
            <div className="title-row">
              <span className="reveal-mask">
                <span className="reveal-mask-inner" style={{ transitionDelay: '0.1s' }}>
                  <span className="icon-box-a">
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
                  <span className="icon-box-o">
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
          </div>
          
          <div className="hero-content reveal reveal-fade-up" style={{ transitionDelay: '0.3s' }}>
            <div className="stats">
              <div className="avatars">
                <div className="avatar"></div>
                <div className="avatar"></div>
                <div className="avatar"></div>
                <div className="avatar icon"><Asterisk size={16}/></div>
              </div>
              <p>Engineers & Designers dedicated to<br/>making your products unforgettable.</p>
            </div>
            
            <a href="mailto:pratikmishra1833@gmail.com" className="btn-solid">
              Let's Talk <ArrowRight size={18}/>
            </a>
          </div>

          <div className="social-float reveal reveal-fade-left" style={{ transitionDelay: '0.5s' }}>
            <a href="https://www.instagram.com/the.daily.build?igsh=MTV1NHV5bzh4cm9oMg%3D%3D&utm_source=qr" target="_blank" rel="noreferrer" className="social-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
          </div>
        </section>

        {/* Origin Banner */}
        <section id="about" className="origin-banner">
          <div className="origin-content reveal reveal-fade-up">
            <h3>Rooted in community. Built for scale.</h3>
            <p>
              Varksha began as a transparent, founder-led journey documented on social media. Through consistent growth and adaptation, we've evolved into a specialized technical agency partnering with modern brands to deliver premium software and AI video solutions.
            </p>
          </div>
          <a href="https://www.instagram.com/the.daily.build?igsh=MTV1NHV5bzh4cm9oMg%3D%3D&utm_source=qr" target="_blank" rel="noreferrer" className="origin-btn reveal reveal-fade-left">
            Watch our journey <Play size={18} fill="currentColor" />
          </a>
        </section>

        {/* Services Section */}
        <section className="services-section">
          <div className="services-left reveal reveal-fade-up">
            <span className="section-subtitle">WE BUILD DIGITAL EXPERIENCES</span>
            <h2 className="services-title">WE DESIGN, DEVELOP & <br /><span className="color-accent">GROW</span> DIGITAL PRODUCTS.</h2>
            <p className="services-desc">A digital agency helping startups and brands build impactful products and grow faster.</p>
            <div className="services-actions">
               <button className="btn-accent" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>View Our Work <ArrowDownRight size={18}/></button>
               <button className="btn-text" onClick={handleServicesClick}>Our Services <ArrowRight size={18}/></button>
            </div>
          </div>
          <div className="services-right">
             <div className="service-card horizontal reveal reveal-fade-up" style={{ transitionDelay: '0.1s' }}>
               <div className="service-icon"><Code size={28}/></div>
               <div className="service-card-content">
                 <h4>Web & App Development</h4>
                 <p>From pixel-perfect UI/UX design to robust software architecture and workflow automation, we build scalable digital solutions.</p>
               </div>
               <div className="service-hover-arrow"><ArrowRight size={32} /></div>
             </div>
             <div className="service-card horizontal reveal reveal-fade-up" style={{ transitionDelay: '0.2s' }}>
               <div className="service-icon"><Film size={28}/></div>
               <div className="service-card-content">
                 <h4>AI Video Production</h4>
                 <p>We leverage cutting-edge AI models to generate high-end commercials, product shoots, and captivating visual storytelling.</p>
               </div>
               <div className="service-hover-arrow"><ArrowRight size={32} /></div>
             </div>
             <div className="service-card horizontal reveal reveal-fade-up" style={{ transitionDelay: '0.3s' }}>
               <div className="service-icon"><User size={28}/></div>
               <div className="service-card-content">
                 <h4>Technical Consultation</h4>
                 <p>Strategic guidance, digital transformation, and architectural planning to help you navigate complex technical decisions.</p>
               </div>
               <div className="service-hover-arrow"><ArrowRight size={32} /></div>
             </div>
          </div>
        </section>

        {/* Concept Projects */}
        <section id="projects" className="work-section">
           <div className="work-header reveal reveal-fade-up">
             <h2>Concept Projects</h2>
             <a href="#">View our vision <ArrowRight size={16}/></a>
           </div>
           <div className="work-grid">
              <a href="https://richhstreetcoffee.com/" target="_blank" rel="noopener noreferrer" className="work-item project-card reveal reveal-fade-up" style={{ transitionDelay: '0.1s' }}>
                <img src="/project-richh.png" alt="Richh Street Coffee" className="project-image" />
                <div className="project-info">
                  <span className="project-category">Web Development</span>
                  <h3 className="project-title">Richh Street Coffee</h3>
                </div>
              </a>
              <a href="https://ajinkyajadhav.co.in/" target="_blank" rel="noopener noreferrer" className="work-item project-card reveal reveal-fade-up" style={{ transitionDelay: '0.2s' }}>
                <img src="/project-ajinkya.jpg" alt="Ajinkya Jadhav Photography" className="project-image" />
                <div className="project-info">
                  <span className="project-category">Photography Portfolio</span>
                  <h3 className="project-title">Ajinkya Jadhav</h3>
                </div>
              </a>
              <a href="https://gatewayhorizoninternational.com/" target="_blank" rel="noopener noreferrer" className="work-item project-card reveal reveal-fade-up" style={{ transitionDelay: '0.3s' }}>
                <img src="/project-gateway.png" alt="Gateway Horizon International" className="project-image" />
                <div className="project-info">
                  <span className="project-category">E-Commerce Development</span>
                  <h3 className="project-title">Gateway Horizon</h3>
                </div>
              </a>
           </div>
        </section>

        {/* Vertical Video Showcase */}
        <section className="vertical-video-section">
           <div className="vertical-video-container">
             <div className="vertical-video-header reveal reveal-fade-up">
               <h3>AI Video Example</h3>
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
                  {!isVideoLoaded && <div className="skeleton-loader"></div>}
                  <video 
                    src="/video/only%20ai%20part-richhstreet.mp4" 
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                    className="vertical-video-element"
                    onCanPlayThrough={() => setIsVideoLoaded(true)}
                  />
               </div>
             </div>
           </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="cta-pill reveal reveal-scale-up">
            <div className="cta-grid-bg"></div>
            <div className="cta-content">
              <div className="cta-btn-circle">
                <ArrowRight size={28} />
              </div>
              <h2 className="cta-text-wrapper">
                <span className="cta-text-inner">
                  <span className="cta-text-primary">Let's Get Started</span>
                  <span className="cta-text-secondary">Let's Get Started</span>
                </span>
              </h2>
            </div>
          </div>
        </section>

      </main>

      {/* Footer Section */}
      <footer className="footer-section">
        <div className="footer-top reveal reveal-fade-up">
          <div className="footer-left">
            <div className="available-badge">
              <div className="dot"></div> Available for work
            </div>
            <p>Elevate your digital presence with varksha.<br/>Let's create something extraordinary together.</p>
          </div>
          <div className="footer-right">
            <div className="footer-col">
              <h4>Menu</h4>
              <div className="footer-menu-horizontal">
                <a href="#home">Home</a>
                <a href="#projects">Projects</a>
                <a href="#about">About</a>
                <a href="mailto:pratikmishra1833@gmail.com">Contact</a>
              </div>
            </div>
            <div className="footer-col">
              <h4>Follow Us</h4>
              <a href="https://www.instagram.com/the.daily.build?igsh=MTV1NHV5bzh4cm9oMg%3D%3D&utm_source=qr" target="_blank" rel="noreferrer">Instagram</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom reveal reveal-fade-up" style={{ transitionDelay: '0.2s' }}>
          <h1 className="giant-text">varksha</h1>
          <div className="footer-bar">
            <span>&copy; 2026 varksha</span>
            <a href="mailto:pratikmishra1833@gmail.com" className="footer-email">pratikmishra1833@gmail.com</a>
          </div>
        </div>
      </footer>
    </>
  );
}
