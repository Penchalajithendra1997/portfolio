import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiSparkles, HiLightningBolt, HiCode } from 'react-icons/hi';
import './About.css';

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.7, ease: [0.34, 1.56, 0.64, 1] },
    }),
  };

  const constraintsRef = useRef(null);

  return (
    <section className="section about" id="about" ref={ref}>
      <div className="container">
        <motion.div
          className="about__header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">// About Me</span>
          <h2 className="section-title">Turning Ideas Into Intelligent Systems</h2>
        </motion.div>

        <div className="about__grid">
          <motion.div
            className="about__text glass-card"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p>
              I am an <strong>AI Automations Engineer</strong> with <span className="highlight">4+ years of experience</span> in
              client coordination, CRM systems, and job marketing. My journey has taken me through diverse roles
              that shaped my understanding of business processes and client needs.
            </p>
            <p>
              Recently transitioned into <span className="highlight">AI and automation</span>, working hands-on with
              APIs, LLM integrations, and automation workflows. I bridge the gap between business requirements
              and technical solutions.
            </p>
            <p>
              Passionate about building <span className="highlight">intelligent systems</span> that improve efficiency
              and solve real-world problems — one automation at a time.
            </p>
          </motion.div>

          <div className="about__cards" ref={constraintsRef}>
            {[
              {
                icon: <HiSparkles size={28} />,
                title: 'AI-Driven',
                desc: 'Leveraging LLMs and AI tools to create smart, adaptive automation workflows.',
              },
              {
                icon: <HiLightningBolt size={28} />,
                title: 'Efficiency First',
                desc: 'Optimizing processes to save time and reduce manual effort across teams.',
              },
              {
                icon: <HiCode size={28} />,
                title: 'API Architect',
                desc: 'Building robust integrations that connect systems and enable seamless data flow.',
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                variants={cardVariants}
                custom={i}
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 4 + (i % 3), 
                    ease: "easeInOut",
                    delay: i * 0.5 
                  }}
                >
                  <motion.div
                    className="about__card glass-card drag-card"
                    drag
                    dragConstraints={constraintsRef}
                    dragElastic={0.2}
                    dragMomentum={true}
                    dragTransition={{ bounceStiffness: 150, bounceDamping: 20 }}
                    whileHover={{ scale: 1.03, zIndex: 10 }}
                    whileDrag={{ scale: 1.05, zIndex: 50, cursor: "grabbing" }}
                  >
                    <div className="about__card-icon">{card.icon}</div>
                    <h3>{card.title}</h3>
                    <p>{card.desc}</p>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
