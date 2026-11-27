import { GraduationCap, Building2, Code2, Briefcase, Check } from 'lucide-react';
import './About.css';

const facts = [
  { icon: GraduationCap, label: 'Education', value: 'B.Tech · AI & Data Science' },
  { icon: Building2, label: 'University', value: 'VTU Belagavi · Main Campus' },
  { icon: Code2, label: 'Focus', value: 'Full-stack web development' },
  { icon: Briefcase, label: 'Status', value: 'Open to work / internships' },
];

const pillars = [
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
          <span className="section-tag">01 / About</span>
          <h2 className="section-title">A little about me</h2>
          <p className="section-subtitle">
            Engineering student and developer who pairs solid fundamentals with practical, user-focused building.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-narrative">
            <p className="about-paragraph">
              I’m <strong>Sandesh Chougala</strong>, a full-stack developer with a <strong>B.Tech in Artificial Intelligence &amp; Data Science</strong> from Visvesvaraya Technological University, Belagavi — Main Campus. My interest in software began with how systems solve everyday problems, and grew into building complete web applications.
            </p>

            <p className="about-paragraph">
              I work mainly in the JavaScript and React ecosystem, and I’m comfortable moving across the stack — from accessible, component-based interfaces to REST APIs and relational or document databases. I care about readable code, sensible architecture, and interfaces that feel effortless to use.
            </p>

            <div className="about-facts" aria-label="At a glance">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="fact-item">
                  <div className="fact-icon">
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <span className="fact-label">{label}</span>
                    <span className="fact-value">{value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="about-pillars">
            <h3 className="pillars-heading">Core Strengths</h3>
            <ul className="pillars-list">
              {pillars.map((pillar) => (
                <li key={pillar.title} className="pillar-item">
                  <div className="pillar-icon">
                    <Check size={16} aria-hidden="true" />
                  </div>
                  <div>
                    <strong className="pillar-title">{pillar.title}</strong>
                    <p className="pillar-desc">{pillar.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
