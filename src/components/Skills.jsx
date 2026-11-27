import { Code2, Server, Database, BrainCircuit, Cpu, GitBranch } from 'lucide-react';
import './Skills.css';

const skillGroups = [
  {
    category: 'Frontend',
    icon: Code2,
    skills: [
      { name: 'React & Ecosystem', desc: 'Component architecture, hooks, routing, context and state management' },
      { name: 'JavaScript & CSS3', desc: 'ES6+, async programming, DOM, Flexbox, Grid and responsive layouts' },
      { name: 'TypeScript', desc: 'Static typing, generics and strict configuration' },
      { name: 'Next.js', desc: 'App Router, server components and SSR/SSG' },
    ],
  },
  {
    category: 'Backend',
    icon: Server,
    skills: [
      { name: 'Node.js & Express', desc: 'REST API design, middleware, authentication and error handling' },
      { name: 'API Design', desc: 'REST principles, validation, rate limiting and documentation' },
      { name: 'Authentication', desc: 'JWT, sessions and security best practices' },
    ],
  },
  {
    category: 'Databases',
    icon: Database,
    skills: [
      { name: 'PostgreSQL', desc: 'Relational design, queries, indexing and transactions' },
      { name: 'MongoDB', desc: 'Document modelling, aggregation pipelines and data relationships' },
    ],
  },
  {
    category: 'AI & Data Science',
    icon: BrainCircuit,
    skills: [
      { name: 'Python', desc: 'Data handling, scripting and rapid prototyping' },
      { name: 'Machine Learning', desc: 'Supervised learning, model evaluation and practical AI integration' },
      { name: 'Data Tools', desc: 'NumPy, Pandas and data visualisation fundamentals' },
    ],
  },
  {
    category: 'CS Fundamentals',
    icon: Cpu,
    skills: [
      { name: 'Data Structures & Algorithms', desc: 'Arrays, trees, graphs and complexity analysis' },
      { name: 'Operating Systems', desc: 'Processes, memory management and concurrency' },
      { name: 'C / C++', desc: 'Pointers, memory management and the STL' },
    ],
  },
  {
    category: 'Tools & Workflow',
    icon: GitBranch,
    skills: [
      { name: 'Git & GitHub', desc: 'Version control, branching and pull-request workflows' },
      { name: 'Linux & CLI', desc: 'Bash, SSH and server fundamentals' },
      { name: 'Testing & Debugging', desc: 'Unit testing, Postman and browser DevTools' },
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="skills-section section-py">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">02 / Skills</span>
          <h2 className="section-title">Technical skills</h2>
          <p className="section-subtitle">
            Technologies and practices I use to build reliable, maintainable software.
          </p>
        </div>

        <div className="skills-groups">
          {skillGroups.map(({ category, icon: Icon, skills }) => (
            <div key={category} className="skill-group">
              <div className="skill-group-header">
                <div className="skill-group-icon">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3 className="skill-group-title">{category}</h3>
              </div>
              <ul className="skill-list">
                {skills.map((skill) => (
                  <li key={skill.name} className="skill-item">
                    <strong className="skill-name">{skill.name}</strong>
                    <p className="skill-desc">{skill.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
