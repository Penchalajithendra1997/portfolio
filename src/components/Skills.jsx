import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  HiLightningBolt, HiCog, HiCode, HiChatAlt2,
  HiDatabase, HiServer, HiDesktopComputer, HiChip,
} from 'react-icons/hi';
import './Skills.css';

const skills = [
  { name: 'AI Workflow Automation', icon: <HiChip />, level: 85, color: '#4f7df5' },
  { name: 'LLM Integration', icon: <HiLightningBolt />, level: 70, color: '#8b5cf6' },
  { name: 'API Integration', icon: <HiCode />, level: 80, color: '#22d3ee' },
  { name: 'Python', icon: <HiCog />, level: 65, color: '#ec4899' },
  { name: 'Automation Tools', icon: <HiDatabase />, level: 82, color: '#f59e0b' },
  { name: 'Salesforce CRM', icon: <HiDesktopComputer />, level: 88, color: '#10b981' },
  { name: 'Ubuntu & RDP', icon: <HiServer />, level: 75, color: '#f97316' },
  { name: 'Client Communication', icon: <HiChatAlt2 />, level: 92, color: '#06b6d4' },
];

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });
  const constraintsRef = useRef(null);

  return (
    <section className="section skills" id="skills" ref={ref}>
      <div className="container">
        <motion.div
          className="skills__header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">// Skills</span>
          <h2 className="section-title">Technical Arsenal</h2>
          <p className="section-desc">
            A blend of AI, automation, and business communication skills
            forged through years of hands-on experience.
          </p>
        </motion.div>

        <div className="skills__grid" ref={constraintsRef}>
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{
                delay: i * 0.08,
                duration: 0.6,
                ease: [0.34, 1.56, 0.64, 1],
              }}
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 3 + (i % 3),
                  ease: "easeInOut",
                  delay: i * 0.2
                }}
              >
                <motion.div
                  className="skill-card glass-card drag-card"
                  drag
                  dragConstraints={constraintsRef}
                  dragElastic={0.2}
                  dragMomentum={true}
                  dragTransition={{ bounceStiffness: 150, bounceDamping: 20 }}
                  whileHover={{ scale: 1.05, zIndex: 10, y: -8 }}
                  whileDrag={{ scale: 1.08, zIndex: 50, cursor: "grabbing" }}
                >
                  <div className="skill-card__icon" style={{ color: skill.color, boxShadow: `0 0 20px ${skill.color}20` }}>
                    {skill.icon}
                  </div>
                  <h3 className="skill-card__name">{skill.name}</h3>
                  <div className="skill-card__bar-wrap">
                    <motion.div
                      className="skill-card__bar"
                      style={{ background: skill.color }}
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                      transition={{ delay: i * 0.08 + 0.3, duration: 1, ease: 'easeOut' }}
                    />
                  </div>
                  <span className="skill-card__level" style={{ color: skill.color }}>
                    {skill.level}%
                  </span>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
