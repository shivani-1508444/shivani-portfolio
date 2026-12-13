import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './Hero.module.css';
import { FiDownload, FiMail, FiGithub, FiLinkedin } from 'react-icons/fi';

const titles = [
  "MERN Stack Developer | Full Stack Developer",
  "MERN Stack Intern at GeekTheory",
  "React.js & Node.js Developer",
  "Final-Year B.Tech CS Student"
];

const Hero = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const typeSpeed = isDeleting ? 50 : 100;
    const currentTitle = titles[titleIndex];

    const timer = setTimeout(() => {
      if (!isDeleting && text === currentTitle) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % titles.length);
      } else {
        setText(currentTitle.substring(0, text.length + (isDeleting ? -1 : 1)));
      }
    }, typeSpeed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, titleIndex]);

  return (
    <section className={styles.hero} id="hero">
      <div className={styles.ambientGlow} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.content}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className={styles.greeting}>Hello, I'm</h2>
            <h1 className={styles.name}>Shivani Panchal</h1>
            <h3 className={styles.role}>
              A <span className="text-gradient">{text}</span>
              <span className={styles.cursor}>|</span>
            </h3>
            <p className={styles.bio}>
              MERN Stack Developer and current MERN Stack Intern at GeekTheory with 3 deployed projects. Skilled in React.js, Node.js, Express.js, MongoDB, REST APIs, JWT Authentication, and Socket.IO — currently a final-year B.Tech Computer Science student.
            </p>

            <div className={styles.actions}>
              <a href="#projects" className={styles.primaryBtn}>
                View Projects
              </a>
              <a href="/documents/resume/Shivani-Panchal-Resume.pdf" target="_blank" rel="noreferrer" download="Shivani-Panchal-Resume.pdf" className={styles.secondaryBtn}>
                <FiDownload /> Resume
              </a>
            </div>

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
          </motion.div>
        </div>

        <motion.div 
          className={styles.imageContainer}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className={styles.blob}></div>
          <img src="/images/profile/profile.jpg" alt="Shivani Panchal" className={styles.profileImg} onError={(e) => { e.target.src = 'https://via.placeholder.com/400'; }} />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

