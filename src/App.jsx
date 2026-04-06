import React, { useEffect, useState } from 'react';
import { Palette, Compass, Layers, ArrowRight, Video } from 'lucide-react';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Scroll listener for navbar
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.fade-in-up');
    elements.forEach(el => observer.observe(el));
    
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
        <div className="navbar-container">
          <a href="#" className="logo">
            <img src="/logo.png?v=3" alt="nafen corp logo" style={{ width: '28px', height: '28px', marginRight: '10px' }} />
            <span className="logo-text">nafen corp</span>
          </a>
          <ul className="nav-links">
            <li><a href="#about">philosophy</a></li>
            <li><a href="#featured">featured project</a></li>
            <li><a href="#contact" className="nav-cta">let's connect</a></li>
          </ul>
        </div>
      </nav>

      <header className="hero" id="hero">
        <div className="hero-content fade-in-up">
          <h1 className="hero-title">building<br /><span className="hero-highlight">cool stuff.</span></h1>
          <p className="hero-subtitle">nafen corp is the personal incubator for my creative projects, focused on solving real problems with beautiful, minimalistic software.</p>
        </div>
      </header>

      <section className="featured-project" id="featured">
        <div className="section-container">
          <h2 className="section-title fade-in-up">featured project.</h2>
          <p className="section-subtitle fade-in-up delay-1">a deep dive into what i've been building recently.</p>
          
          <div className="project-highlight fade-in-up delay-2">
            <div className="project-highlight-content">
               <div className="project-badge">
                 <Video size={16} />
                 <span>video production OS</span>
               </div>
               <h3>create.</h3>
               <p>a dedicated project manager built exclusively for video production teams. think of it as Basecamp tailored for creators—streamlining pre-production, timeline management, and asset coordination in one gorgeous, centralized workspace.</p>
               <a href="https://create.nafen.sbs" target="_blank" rel="noopener noreferrer" className="btn-text">
                 learn more about create. <ArrowRight size={18} />
               </a>
            </div>
            <div className="project-highlight-image">
               <img src="/create-screenshot.png?v=3" alt="create. project manager dashboard" />
            </div>
          </div>
        </div>
      </section>

      <section className="projects" id="about">
        <div className="section-container">
          <h2 className="section-title fade-in-up">the philosophy.</h2>
          <p className="section-subtitle fade-in-up delay-1">every project under the nafen corp name shares the same core DNA: simple, beautiful, and thoughtfully crafted.</p>

          <div className="project-grid">
            <div className="project-card fade-in-up delay-2">
              <div className="project-icon">
                <Palette size={24} />
              </div>
              <h3>visual aesthetics</h3>
              <p>everything starts with a premium foundation. if it doesn't look incredible, it doesn't ship under the nafen corp name.</p>
            </div>
            
            <div className="project-card fade-in-up delay-3">
              <div className="project-icon">
                <Compass size={24} />
              </div>
              <h3>exploration</h3>
              <p>testing the waters of new concepts. half the fun is figuring out exactly what's possible when pushing creative boundaries.</p>
            </div>
            
            <div className="project-card fade-in-up delay-4">
              <div className="project-icon">
                <Layers size={24} />
              </div>
              <h3>continuous learning</h3>
              <p>nafen corp isn't a massive agency; it's a living, breathing portfolio of constant iteration, learning, and failing forward.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer" id="contact">
        <div className="footer-container">
          <h2 className="footer-title">let's talk about the next idea.</h2>
          <a href="mailto:nathan@nafen.sbs" className="btn btn-primary">say hello</a>
          <div className="footer-bottom">
            <p>&copy; 2026 nafen corp. all rights reserved.</p>
            <div className="footer-links">
               <a href="https://github.com/imx-max" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
