import styles from './Footer.module.css';
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiHeart } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.topSection}>
          <div className={styles.brand}>
            <a href="#hero" className={styles.logo}>
              <span className="text-gradient">Shivani Panchal</span>
            </a>
            <p className={styles.tagline}>
              MERN Stack Developer | Full Stack Developer — MERN Stack Intern at GeekTheory and final-year B.Tech CS student with three deployed full-stack & React applications.
            </p>
          </div>

          <div className={styles.linksGroup}>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#hero">Home</a></li>
              <li><a href="#about">About Me</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#experience">Education & Journey</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="/documents/resume/Shivani-Panchal-Resume.pdf" target="_blank" rel="noreferrer">View Resume 📄</a></li>
            </ul>
          </div>

          <div className={styles.contactGroup}>
            <h4>Connect</h4>
            <p><FiMail /> shivanipanchal1508@gmail.com</p>
            <p><FiPhone /> +91 73540 74656</p>
            <div className={styles.socials}>
              <a href="https://github.com/shivani-1508444" target="_blank" rel="noreferrer" aria-label="GitHub">
                <FiGithub />
              </a>
              <a href="https://linkedin.com/in/shivani1508" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FiLinkedin />
              </a>
              <a href="mailto:shivanipanchal1508@gmail.com" aria-label="Email">
                <FiMail />
              </a>
            </div>
          </div>
        </div>

        <div className={styles.bottomSection}>
          <p>© {new Date().getFullYear()} Shivani Panchal. All rights reserved.</p>
          <p className={styles.crafted}>
            Designed & Built with <FiHeart className={styles.heartIcon} /> using React.js
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
