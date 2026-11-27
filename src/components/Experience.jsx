import { Briefcase, GraduationCap, Award } from 'lucide-react';
import './Experience.css';

const journeyItems = [
  {
    id: 1,
    role: 'Full Stack Web Developer Intern',
    organization: 'Technology Solutions & Lab',
    period: '2023 — Present',
    type: 'work',
    description: 'Implementing responsive React interfaces, integrating RESTful backend endpoints, and optimizing client-side performance for real-time applications.',
    skills: ['React', 'JavaScript', 'Node.js', 'REST APIs', 'Git'],
  },
  {
    id: 2,
    role: 'B.Tech in Artificial Intelligence & Data Science',
    organization: 'Visvesvaraya Technological University (VTU) · Belagavi Main Campus',
    period: '2021 — 2025',
    type: 'education',
    description: 'Focused on Artificial Intelligence, Machine Learning, Data Science, Data Structures and Software Engineering. Maintained a 3.8 GPA.',
    skills: ['Python', 'Machine Learning', 'Data Structures', 'DBMS'],
  },
  {
    id: 3,
    role: 'Hackathon Finalist & Web Team Lead',
    organization: 'Inter-College Tech Fest',
    period: '2023',
    type: 'achievement',
    description: 'Led a team of 4 to design and deliver a smart student resource sharing portal within 36 hours. Awarded 2nd place for UX design and technical completeness.',
    skills: ['React', 'Tailwind', 'Rapid Prototyping', 'Team Leadership'],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="experience-section section-py">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">04 / Experience</span>
          <h2 className="section-title">Education &amp; experience</h2>
          <p className="section-subtitle">
            A clear timeline of education, hands-on work and leadership experience.
          </p>
        </div>

        <div className="timeline">
          {journeyItems.map((item) => (
            <div key={item.id} className="timeline-item">
              <div className="timeline-marker">
                {item.type === 'education' && <GraduationCap size={16} />}
                {item.type === 'achievement' && <Award size={16} />}
                {item.type === 'work' && <Briefcase size={16} />}
              </div>

              <div className="timeline-card">
                <div className="timeline-header">
                  <span className="timeline-period">{item.period}</span>
                  <h3 className="timeline-role">{item.role}</h3>
                  <h4 className="timeline-org">{item.organization}</h4>
                </div>

                <p className="timeline-desc">{item.description}</p>

                <ul className="timeline-skills">
                  {item.skills.map((skill, sIdx) => (
                    <li key={sIdx} className="timeline-skill">{skill}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;