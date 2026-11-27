import { GraduationCap, Building2, Pickaxe, Briefcase, Check } from 'lucide-react';
import './About.css';

const facts = [
  { icon: GraduationCap, label: 'B.TECH', value: 'AI & Data Science · 2026–29' },
  { icon: GraduationCap, label: 'DIPLOMA', value: 'CSE · Govt. Polytechnic Mudhol · 2023–26' },
  { icon: Building2, label: 'UNIVERSITY', value: 'VTU Belagavi · Main Campus' },
  { icon: Pickaxe, label: 'MAIN CLASS', value: 'Full-stack web development' },
  { icon: Briefcase, label: 'STATUS', value: 'Open to work / internships' },
  { icon: Building2, label: 'LOCATION', value: 'Belagavi, Karnataka, India' },
];

const abilities = [
  {
    title: 'Full-Stack Engineering',
    desc: 'Building scalable web applications from responsive frontends to structured backends and databases.',
  },
  {
    title: 'AI & Data Fundamentals',
    desc: 'Applying Python, data handling and machine-learning concepts to build smarter, data-driven features.',
  },
  {
    title: 'Performance & Accessibility',
    desc: 'Prioritising fast load times, clean modular code, semantic markup and usable interfaces on every device.',
  },
];

const About = () => {
  return (
    <section id="about" className="about-section section-py">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">01 / PLAYER PROFILE</span>
          <h2 className="section-title">Player profile</h2>
          <p className="section-subtitle">
            The stats, background and abilities behind the player.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-narrative">
            <p className="about-paragraph">
              I’m <strong>Sandesh Chougala</strong>, a full-stack developer who completed a <strong>Diploma in Computer Science &amp; Engineering</strong> at Government Polytechnic Mudhol (2023–26) and is now pursuing a <strong>B.Tech in Artificial Intelligence &amp; Data Science</strong> at Visvesvaraya Technological University, Belagavi — Main Campus (2026–29). My interest in software began with how systems solve everyday problems, and grew into building complete web applications.
            </p>

            <p className="about-paragraph">
              I work mainly in the JavaScript and React ecosystem, and I’m comfortable moving across the stack — from accessible, component-based interfaces to REST APIs and relational or document databases. I care about readable code, sensible architecture, and interfaces that feel effortless to use.
            </p>

            <div className="about-attributes">
              <h3 className="attributes-heading">PLAYER ATTRIBUTES</h3>
              <div className="about-facts" aria-label="At a glance">
                {facts.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="fact-item">
                    <span className="fact-icon">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span className="fact-text">
                      <span className="fact-label">{label}</span>
                      <span className="fact-value">{value}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="about-pillars">
            <h3 className="pillars-heading">PASSIVE ABILITIES</h3>
            <ul className="pillars-list">
              {abilities.map((ability) => (
                <li key={ability.title} className="pillar-item">
                  <span className="pillar-icon">
                    <Check size={16} aria-hidden="true" />
                  </span>
                  <span className="pillar-text">
                    <strong className="pillar-title">{ability.title}</strong>
                    <span className="pillar-desc">{ability.desc}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="pillars-footer">3 / 3 ABILITIES UNLOCKED</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
