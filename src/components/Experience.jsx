import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiBriefcase, HiCalendar, HiLocationMarker } from 'react-icons/hi';
import './Experience.css';

const experiences = [
  {
    role: 'AI Automations Engineer Intern',
    company: 'Hiremystudios',
    period: '2026 – Present',
    type: 'Current',
    description:
      'Building AI-powered automation workflows, integrating LLMs with business APIs, and developing intelligent systems for process optimization.',
    tags: ['AI Automation', 'LLM Integration', 'API Development', 'Python'],
  },
  {
    role: 'Sr. Resume Marketing Consultant',
    company: 'Y-Axis Solutions',
    period: '2023 – 2025',
    type: 'Full-time',
    description:
      'Led client consultations and resume marketing strategies, managed CRM pipelines, and coordinated with international recruitment teams.',
    tags: ['Client Management', 'Salesforce', 'Marketing', 'Consulting'],
  },
  {
    role: 'Sr. Bench Sales Recruiter',
    company: 'KSquare',
    period: '2021 – 2023',
    type: 'Full-time',
    description:
      'Managed bench sales recruitment, vendor relationships, and job submissions across multiple platforms with end-to-end candidate coordination.',
    tags: ['Recruitment', 'Vendor Relations', 'Communication', 'CRM'],
  },
];

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="section experience" id="experience" ref={ref}>
      <div className="container">
        <motion.div
          className="experience__header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">// Experience</span>
          <h2 className="section-title">Professional Journey</h2>
          <p className="section-desc">
            From client-facing roles to AI-driven engineering — a path built on
            communication, strategy, and technology.
          </p>
        </motion.div>

        <div className="timeline">
          <div className="timeline__line" />
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.role}
              className={`timeline__item ${i % 2 === 0 ? 'timeline__item--left' : 'timeline__item--right'}`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.2, duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <div className="timeline__dot">
                <HiBriefcase size={16} />
              </div>
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4 + (i % 2),
                  ease: "easeInOut",
                  delay: i * 0.3
                }}
              >
                <motion.div
                  className="timeline__card glass-card drag-card"
                  drag
                  dragConstraints={{ top: 0, bottom: 0, left: 0, right: 0 }}
                  dragElastic={0.4}
                  dragMomentum={true}
                  dragTransition={{ bounceStiffness: 150, bounceDamping: 15 }}
                  whileHover={{ scale: 1.03, zIndex: 10, y: -4 }}
                  whileDrag={{ scale: 1.05, zIndex: 50, cursor: "grabbing" }}
                >
                  <div className="timeline__card-header">
                    <span className="timeline__type">{exp.type}</span>
                    <span className="timeline__period">
                      <HiCalendar size={14} />
                      {exp.period}
                    </span>
                  </div>
                  <h3 className="timeline__role">{exp.role}</h3>
                  <span className="timeline__company">
                    <HiLocationMarker size={14} />
                    {exp.company}
                  </span>
                  <p className="timeline__desc">{exp.description}</p>
                  <div className="timeline__tags">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="timeline__tag">{tag}</span>
                    ))}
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
