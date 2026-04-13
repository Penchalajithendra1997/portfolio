import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiMail, HiPhone, HiPaperAirplane } from 'react-icons/hi';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa';
import './Contact.css';

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section className="section contact" id="contact" ref={ref}>
      <div className="container">
        <motion.div
          className="contact__header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">// Contact</span>
          <h2 className="section-title">Let's Build Something Together</h2>
          <p className="section-desc">
            Have a project in mind or want to discuss AI automation opportunities?
            I'd love to hear from you.
          </p>
        </motion.div>

        <div className="contact__grid">
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="contact__info-card glass-card">
              <div className="contact__info-icon"><HiMail size={22} /></div>
              <div>
                <h4>Email</h4>
                <a href="mailto:penchalajithendra1997@gmail.com">penchalajithendra1997@gmail.com</a>
              </div>
            </div>

            <div className="contact__info-card glass-card">
              <div className="contact__info-icon"><FaLinkedinIn size={20} /></div>
              <div>
                <h4>LinkedIn</h4>
                <a href="https://linkedin.com/in/jithendra-yegnam" target="_blank" rel="noopener noreferrer">
                  linkedin.com/in/jithendra-yegnam
                </a>
              </div>
            </div>

            <div className="contact__info-card glass-card">
              <div className="contact__info-icon"><FaGithub size={20} /></div>
              <div>
                <h4>GitHub</h4>
                <a href="https://github.com/jithendra-yegnam" target="_blank" rel="noopener noreferrer">
                  github.com/jithendra-yegnam
                </a>
              </div>
            </div>

            <div className="contact__cta-text">
              <p>
                <span className="contact__terminal-prompt">{'>'}</span>
                Open to internship and full-time opportunities in AI & Automation roles.
              </p>
            </div>
          </motion.div>

          <motion.form
            className="contact__form glass-card"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="contact__field">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </div>

            <div className="contact__field">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="contact__field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project or idea..."
                required
              />
            </div>

            <button type="submit" className="btn-glow contact__submit">
              <HiPaperAirplane size={18} />
              {submitted ? 'Message Sent! ✨' : 'Send Message'}
            </button>

            {submitted && (
              <motion.p
                className="contact__success"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                Thanks for reaching out! I'll get back to you soon.
              </motion.p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
