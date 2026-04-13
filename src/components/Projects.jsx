import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiExternalLink, HiCode } from 'react-icons/hi';
import './Projects.css';

const projects = [
  {
    title: 'AI Resume Analyzer & Job Matcher',
    description:
      'An intelligent automation system that uses LLMs to parse resumes, extract key skills, and match candidates to relevant job postings via API integrations. Features automated email notifications and a Salesforce CRM pipeline.',
    techStack: ['Python', 'OpenAI API', 'REST APIs', 'Salesforce', 'n8n'],
    link: '#',
    status: 'In Progress',
    gradient: 'linear-gradient(135deg, #4f7df5 0%, #8b5cf6 100%)',
  },
  {
    title: 'Smart Workflow Orchestrator',
    description:
      'A multi-step automation pipeline that connects various business tools through APIs, enabling seamless data flow between CRM, email, and document processing systems with AI-powered decision routing.',
    techStack: ['API Integration', 'LLM', 'Automation', 'Webhooks'],
    link: '#',
    status: 'Concept',
    gradient: 'linear-gradient(135deg, #22d3ee 0%, #4f7df5 100%)',
  },
  {
    title: 'Client Onboarding Automator',
    description:
      'Streamlined onboarding workflow that automates document collection, background verification triggers, and CRM updates — reducing manual effort by 60% for recruitment consultancies.',
    techStack: ['Salesforce', 'Zapier', 'Python', 'Email API'],
    link: '#',
    status: 'Completed',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
  },
];

export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const constraintsRef = useRef(null);

  return (
    <section className="section projects" id="projects" ref={ref}>
      <div className="container">
        <motion.div
          className="projects__header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">// Projects</span>
          <h2 className="section-title">Featured Work</h2>
          <p className="section-desc">
            Showcasing AI automation projects that bridge business needs
            with intelligent technical solutions.
          </p>
        </motion.div>

        <div className="projects__grid" ref={constraintsRef}>
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: i * 0.15,
                duration: 0.7,
                ease: [0.34, 1.56, 0.64, 1],
              }}
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4 + (i % 3),
                  ease: "easeInOut",
                  delay: i * 0.4
                }}
              >
                <motion.div
                  className="project-card glass-card drag-card"
                  drag
                  dragConstraints={constraintsRef}
                  dragElastic={0.2}
                  dragMomentum={true}
                  dragTransition={{ bounceStiffness: 150, bounceDamping: 20 }}
                  whileHover={{ scale: 1.03, zIndex: 10, y: -8 }}
                  whileDrag={{ scale: 1.05, zIndex: 50, cursor: "grabbing" }}
                >
                  <div className="project-card__banner" style={{ background: project.gradient }}>
                    <div className="project-card__banner-pattern" />
                    <HiCode className="project-card__banner-icon" size={40} />
                  </div>

                  <div className="project-card__body">
                    <div className="project-card__status-row">
                      <span className={`project-card__status project-card__status--${project.status.toLowerCase().replace(' ', '-')}`}>
                        {project.status}
                      </span>
                    </div>

                    <h3 className="project-card__title">{project.title}</h3>
                    <p className="project-card__desc">{project.description}</p>

                    <div className="project-card__tech">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="project-card__tech-tag">{tech}</span>
                      ))}
                    </div>

                    <a href={project.link} className="project-card__link" onClick={(e) => e.stopPropagation()}>
                      <HiExternalLink size={16} />
                      View Project
                    </a>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
