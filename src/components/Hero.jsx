import { Github, Linkedin, Mail, FileText, ArrowRight, Heart, GraduationCap, Pickaxe, MapPin } from 'lucide-react';
import profileImage from '../assets/profile-optimized.jpg';
import CreeperMark from './CreeperMark';
import './Hero.css';

const quickSlots = [
  { icon: GraduationCap, label: 'CURRENT CLASS', value: 'B.Tech AI & DS · 2026–29' },
  { icon: GraduationCap, label: 'DIPLOMA', value: 'CSE · GPM Mudhol · 2023–26' },
  { icon: Pickaxe, label: 'MAIN TOOL', value: 'React · Node · SQL' },
  { icon: MapPin, label: 'SPAWN POINT', value: 'Belagavi, India' },
];

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="player-nameplate">
              <span className="nameplate-avatar"><CreeperMark /></span>
              <div className="nameplate-text">
                <span className="nameplate-label">PLAYER</span>
                <h1 className="hero-title">Sandesh Chougala</h1>
              </div>
              <div className="hearts" role="img" aria-label="Status: available for opportunities">
                {[0, 1, 2, 3, 4].map((heart) => (
                  <Heart key={heart} size={16} fill="currentColor" aria-hidden="true" />
                ))}
              </div>
            </div>

            <p className="hero-class">Full-Stack Developer · B.Tech AI &amp; Data Science (2026–29)</p>

            <div className="xp-panel">
              <div className="xp-header">
                <span>LEVEL 01 — BUILDING IN PROGRESS</span>
                <span>XP 42 / 100</span>
              </div>
              <div className="xp-track" role="presentation">
                <div className="xp-fill" />
              </div>
            </div>

            <p className="hero-description">
              I build clean, accessible and performant web applications — from thoughtful frontends to well-structured APIs and databases. After a Diploma in CSE at Government Polytechnic Mudhol, I’m now pursuing B.Tech in AI &amp; Data Science at VTU Belagavi.
            </p>

            <div className="hero-quickslots" aria-label="Quick facts">
              {quickSlots.map(({ icon: Icon, label, value }) => (
                <div key={label} className="quickslot">
                  <span className="quickslot-icon">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="quickslot-text">
                    <span className="quickslot-label">{label}</span>
                    <span className="quickslot-value">{value}</span>
                  </span>
                </div>
              ))}
            </div>

            <div className="hero-cta-group">
              <a href="#projects" className="btn btn-primary">
                <span>ENTER WORLD</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>

              <a
                href="/resume.pdf"
                download
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <FileText size={15} aria-hidden="true" />
                <span>RESUME.PDF</span>
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/Sandesh-Chougala0"
                target="_blank"
                rel="noreferrer"
                className="social-item"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/sandeshchougala"
                target="_blank"
                rel="noreferrer"
                className="social-item"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:sandeshchougala205@gmail.com"
                className="social-item"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
              <span className="social-hint">CONNECT</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="player-card">
              <div className="player-card-top">
                <span>PLAYER CARD</span>
                <span className="online-badge">● ONLINE</span>
              </div>

              <div className="player-card-body">
                <div className="photo-wrapper">
                  <img src={profileImage} alt="Sandesh Chougala" className="photo-img" />
                </div>

                <div className="player-stats">
                  <div className="player-stat">
                    <span>CURRENT</span>
                    <strong>B.Tech AI &amp; DS · 2026–29</strong>
                  </div>
                  <div className="player-stat">
                    <span>DIPLOMA</span>
                    <strong>CSE · Govt. Polytechnic Mudhol · 2023–26</strong>
                  </div>
                  <div className="player-stat">
                    <span>CAMPUS</span>
                    <strong>VTU Belagavi — Main Campus</strong>
                  </div>
                </div>
              </div>

              <div className="player-card-bottom">
                <span className="grass-pixel" aria-hidden="true" />
                <span className="grass-pixel" aria-hidden="true" />
                <span className="grass-pixel" aria-hidden="true" />
                <span className="grass-pixel" aria-hidden="true" />
                <span className="grass-pixel" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
