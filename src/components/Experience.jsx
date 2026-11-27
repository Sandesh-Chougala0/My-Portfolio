import { GraduationCap } from 'lucide-react';
import './Experience.css';

const quests = [
  {
    id: 1,
    role: 'B.Tech in Artificial Intelligence & Data Science',
    organization: 'Visvesvaraya Technological University (VTU) · Belagavi Main Campus',
    period: '2026 — 2029',
    type: 'education',
    tone: 'active',
    status: 'QUEST ACTIVE',
    description: 'Currently studying Artificial Intelligence, Data Science, machine learning, data structures and software engineering.',
    skills: ['Artificial Intelligence', 'Data Science', 'Machine Learning', 'Software Engineering'],
  },
  {
    id: 2,
    role: 'Diploma in Computer Science & Engineering',
    organization: 'Government Polytechnic Mudhol',
    period: '2023 — 2026',
    type: 'education',
    status: 'QUEST COMPLETE',
    description: 'Built a strong foundation in programming, web development, database management and computer science fundamentals.',
    skills: ['Programming Fundamentals', 'Web Development', 'DBMS', 'Computer Networks'],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="experience-section section-py">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">04 / QUEST LOG</span>
          <h2 className="section-title">Journey &amp; quests</h2>
          <p className="section-subtitle">
            Education, hands-on work and leadership — logged in order of progress.
          </p>
        </div>

        <div className="timeline">
          {quests.map((quest) => (
            <div key={quest.id} className="timeline-item">
              <span className="timeline-marker" aria-hidden="true">
                <GraduationCap size={16} />
              </span>

              <div className="timeline-card">
                <div className="timeline-header">
                  <span className={`quest-status status-${quest.tone || quest.type}`}>{quest.status}</span>
                  <span className="timeline-period">{quest.period}</span>
                  <h3 className="timeline-role">{quest.role}</h3>
                  <h4 className="timeline-org">{quest.organization}</h4>
                </div>

                <p className="timeline-desc">{quest.description}</p>

                <ul className="timeline-skills" aria-label="Rewards and tools">
                  {quest.skills.map((skill) => (
                    <li key={skill} className="timeline-skill">{skill}</li>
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
