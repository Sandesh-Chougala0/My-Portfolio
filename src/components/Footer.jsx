import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <span className="footer-logo-mark" aria-hidden="true">SC</span>
              <span>Sandesh Chougala</span>
            </a>
            <p className="footer-world-label">WORLD BORDER · CHUNK LOADED</p>
            <p className="footer-bio">
              Full-stack developer with a Diploma in CSE and B.Tech in AI &amp; Data Science, focused on building reliable, accessible web applications.
            </p>
          </div>

          <nav className="footer-nav">
            <ul className="footer-links">
              <li><a href="#home" className="footer-link">Home</a></li>
              <li><a href="#about" className="footer-link">About</a></li>
              <li><a href="#skills" className="footer-link">Skills</a></li>
              <li><a href="#projects" className="footer-link">Projects</a></li>
              <li><a href="#experience" className="footer-link">Experience</a></li>
              <li><a href="#certifications" className="footer-link">Certifications</a></li>
              <li><a href="#contact" className="footer-link">Contact</a></li>
            </ul>
          </nav>

          <div className="footer-socials">
            <a 
              href="https://github.com/Sandesh-Chougala0" 
              target="_blank" 
              rel="noreferrer" 
              className="social-link"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a 
              href="https://www.linkedin.com/in/sandeshchougala" 
              target="_blank" 
              rel="noreferrer" 
              className="social-link"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a 
              href="mailto:sandeshchougala205@gmail.com" 
              className="social-link"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>

            <button 
              type="button" 
              onClick={scrollToTop} 
              className="back-to-top"
              title="Scroll to top"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Sandesh Chougala. All rights reserved.</p>
          <p className="footer-tech-note">CRAFTED WITH REACT + CSS</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;