import { Award, ShieldCheck, ExternalLink } from 'lucide-react';
import './Certifications.css';

const certifications = [
  {
    id: 2,
    title: 'CODE BHARAT 2025 Hackathon',
    issuer: 'Savishkar Karnataka North @ IIIT Dharwad',
    period: '2025',
    type: 'hackathon',
    description: 'Selected and competed in the 48-hour intensive Code Bharat Hackathon at IIIT Dharwad, prototyping web software under tight deadlines.',
    tags: ['React', 'Node.js', 'Rapid API Design', 'Team Collaboration'],
    verifyUrl: 'https://github.com/Sandesh-Chougala0',
  },
  {
    id: 3,
    title: 'Meta Front-End Developer',
    issuer: 'Meta / Coursera',
    period: '2024',
    type: 'certificate',
    description: 'Comprehensive industry certification mastering modern client-side development: React component trees, state hooks, responsive styling, accessibility, and automated test coverage.',
    tags: ['React.js', 'JavaScript ES6', 'UI/UX Design', 'Version Control'],
    verifyUrl: 'https://github.com/Sandesh-Chougala0',
  },
];

const typeIcons = {
  hackathon: <Award size={20} />,
  certificate: <ShieldCheck size={20} />,
};

const typeLabels = {
  hackathon: 'Hackathon',
  certificate: 'Certification',
};

const Certifications = () => {
  return (
    <section id="certifications" className="certifications-section section-py">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">05 / ADVANCEMENTS</span>
          <h2 className="section-title">Achievements unlocked</h2>
          <p className="section-subtitle">
            Advancements earned through competitions, hackathons and certifications.
          </p>
        </div>

        <div className="certifications-grid">
          {certifications.map((cert) => (
            <article key={cert.id} className={`cert-card cert-${cert.type}`}>
              <div className="cert-header">
                <span className="cert-type">
                  {typeIcons[cert.type]}
                  {typeLabels[cert.type]}
                </span>
                <span className="cert-year">{cert.period}</span>
              </div>

              <p className="cert-unlocked">ADVANCEMENT UNLOCKED</p>
              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-issuer">{cert.issuer}</p>
              <p className="cert-desc">{cert.description}</p>

              <ul className="cert-tags" aria-label="Details">
                {cert.tags.map((tag) => (
                  <li key={tag} className="cert-tag">{tag}</li>
                ))}
              </ul>

              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noreferrer"
                className="cert-link"
              >
                <span>VIEW PROOF</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
