import { Github, Linkedin, Mail, FileText, ArrowRight, GraduationCap, Code2, MapPin } from 'lucide-react';
import profileImage from '../assets/profile-optimized.jpg';
import './Hero.css';

const highlights = [
  { icon: GraduationCap, text: 'B.Tech AI & Data Science' },
  { icon: Code2, text: 'React · Node · SQL' },
  { icon: MapPin, text: 'Belagavi, India' },
];

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-eyebrow">
              <span className="status-dot" aria-hidden="true" />
              Available for internship & full-time roles
            </div>

            <h1 className="hero-title">
              Hi, I’m <span>Sandesh Chougala</span>
            </h1>

            <p className="hero-role">Full-Stack Developer · B.Tech in AI &amp; Data Science</p>

            <p className="hero-description">
              I build clean, accessible and performant web applications — from thoughtful frontends to well-structured APIs and databases.
            </p>

            <div className="hero-highlights" aria-label="Quick facts">
              {highlights.map(({ icon: Icon, text }) => (
                <span key={text} className="hero-highlight">
                  <Icon size={15} aria-hidden="true" />
                  {text}
                </span>
              ))}
            </div>

            <div className="hero-cta-group">
              <a href="#projects" className="btn btn-primary">
                <span>View Work</span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>

              <a
                href="/resume.pdf"
                download
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <FileText size={16} aria-hidden="true" />
                <span>Resume</span>
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/Sandesh-Chougala0"
                target="_blank"
                rel="noreferrer"
                className="social-link"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/sandeshchougala"
                target="_blank"
                rel="noreferrer"
                className="social-link"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:sandeshchougala205@gmail.com"
                className="social-link"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="photo-wrapper">
              <img
                src={profileImage}
                alt="Sandesh Chougala"
                className="photo-img"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
