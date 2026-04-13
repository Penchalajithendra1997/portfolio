import { motion } from 'framer-motion';
import { FaLinkedinIn, FaGithub, FaEnvelope, FaHeart } from 'react-icons/fa';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#" className="footer__logo">
              <span className="footer__logo-bracket">&lt;</span>
              JY
              <span className="footer__logo-bracket">/&gt;</span>
            </a>
            <p className="footer__tagline">
              Building intelligent automation systems<br />
              using AI, APIs, and LLMs.
            </p>
          </div>

          <div className="footer__links">
            <h4>Quick Links</h4>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer__social">
            <h4>Connect</h4>
            <div className="footer__social-icons">
              <motion.a
                href="mailto:penchalajithendra1997@gmail.com"
                whileHover={{ scale: 1.15, y: -3 }}
                className="footer__social-icon"
              >
                <FaEnvelope size={18} />
              </motion.a>
              <motion.a
                href="https://linkedin.com/in/jithendra-yegnam"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -3 }}
                className="footer__social-icon"
              >
                <FaLinkedinIn size={18} />
              </motion.a>
              <motion.a
                href="https://github.com/jithendra-yegnam"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -3 }}
                className="footer__social-icon"
              >
                <FaGithub size={18} />
              </motion.a>
            </div>
          </div>
        </div>

        <div className="footer__divider" />

        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} Jithendra Yegnam. All rights reserved.
          </p>
          <p className="footer__made-with">
            Made with <FaHeart className="footer__heart" size={12} /> and a lot of coffee
          </p>
        </div>
      </div>
    </footer>
  );
}
