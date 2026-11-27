import { Github, ArrowUpRight, Boxes } from 'lucide-react';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'ShopSphere E-Commerce',
    category: 'Full-stack application',
    description: 'Shopping platform with product search and filtering, cart management, secure checkout and an order management dashboard.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe'],
    url: 'https://github.com/Sandesh-Chougala0',
  },
  {
    id: 2,
    title: 'DevPulse Community Hub',
    category: 'Real-time platform',
    description: 'Developer Q&A forum with markdown code snippets, voting and live notifications powered by WebSockets.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Socket.io', 'PostgreSQL'],
    url: 'https://github.com/Sandesh-Chougala0',
  },
  {
    id: 3,
    title: 'Visionary AI Studio',
    category: 'AI application',
    description: 'Generative AI image studio where users compose prompts, preview generated artwork and share creations.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'OpenAI API', 'Cloudinary'],
    url: 'https://github.com/Sandesh-Chougala0',
  },
  {
    id: 4,
    title: 'AlgoScope Visualizer',
    category: 'Learning tool',
    description: 'Interactive visualizer for sorting and graph algorithms with step controls and complexity notes.',
    technologies: ['React', 'JavaScript', 'HTML5 Canvas', 'CSS'],
    url: 'https://github.com/Sandesh-Chougala0',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section section-py">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">03 / CRAFTED BUILDS</span>
          <h2 className="section-title">Selected builds</h2>
          <p className="section-subtitle">
            Each build below shows what was crafted, the problem it solves, and the materials used.
          </p>
        </div>

        <div className="crafting-banner">
          <div className="crafting-grid" aria-hidden="true">
            {Array.from({ length: 9 }).map((_, index) => (
              <span key={index} className="crafting-cell" />
            ))}
          </div>
          <div className="crafting-copy">
            <span className="crafting-label">WORKBENCH</span>
            <p>React, Node.js and a lot of debugging went into these builds. Open any recipe to see the source.</p>
          </div>
          <span className="crafting-arrow" aria-hidden="true">→</span>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-card-top">
                <span className="project-recipe">
                  <Boxes size={16} aria-hidden="true" />
                  RECIPE #{String(project.id).padStart(2, '0')}
                </span>
                <span className="project-category">{project.category}</span>
              </div>

              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-summary">{project.description}</p>

                <span className="materials-label">MATERIALS</span>
                <div className="project-tech-tags" aria-label="Technologies used">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>

              <div className="project-links-row">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link-btn"
                >
                  <Github size={16} aria-hidden="true" />
                  <span>VIEW SOURCE</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
