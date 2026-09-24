import React from 'react';
import { motion } from 'framer-motion';
import styles from './About.module.css';
import { FiMail, FiMapPin, FiBook, FiGithub, FiLinkedin, FiDownload, FiCode, FiLayers, FiAward } from 'react-icons/fi';

const stats = [
  { icon: <FiCode />, value: '4+', label: 'Major Projects' },
  { icon: <FiLayers />, value: '10+', label: 'Technologies' },
  { icon: <FiAward />, value: '1', label: 'Certification' },
];

const About = () => {
  return (
    <section className={styles.about} id="about">
      <div className={styles.container}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className={styles.sectionTag}>Introduction</span>
          <h2 className={styles.title}>About <span className="text-gradient">Me</span></h2>
          <p className={styles.subtitle}>Passionate about turning ideas into reality through code</p>
        </motion.div>

        <div className={styles.content}>
          {/* Left - Image + Stats */}
          <motion.div 
            className={styles.leftColumn}
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className={styles.imgWrapper}>
              <img src="/profilo/profile.jpg" alt="Shivani Panchal" className={styles.profileImg} />
              <div className={styles.imgGlow}></div>
              <div className={styles.imgFrame}></div>
            </div>
            <div className={styles.workBadge}>
              <span className={styles.badgeDot}></span>
              Open to Work
            </div>

            <div className={styles.statsRow}>
              {stats.map((stat, i) => (
                <motion.div 
                  key={i} 
                  className={styles.statCard}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <div className={styles.statIcon}>{stat.icon}</div>
                  <h4>{stat.value}</h4>
                  <p>{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Info */}
          <motion.div 
            className={styles.rightColumn}
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className={styles.nameBlock}>
              <h3>Shivani Panchal</h3>
              <span className={styles.roleBadge}>MERN Stack Developer</span>
            </div>

            <p className={styles.bio}>
              Motivated MERN Stack Developer skilled in <strong>MongoDB, Express.js, React.js, and Node.js</strong>, with a strong foundation in HTML, CSS, and JavaScript. Experienced in building responsive, user-friendly web applications using Bootstrap and Tailwind CSS, and passionate about developing full-stack solutions.
            </p>
            <p className={styles.bio}>
              Currently in the final year of <strong>B.Tech in Computer Science</strong> at <strong>Shri Guru Sandipani Institute of Science & Technology, Ujjain (RGPV University)</strong>, with a strong passion for learning new technologies and applying technical knowledge to real-world projects. Actively seeking full-stack and frontend development opportunities.
            </p>

            <div className={styles.infoGrid}>
              <div className={styles.infoCard}>
                <FiBook className={styles.infoIcon} />
                <div>
                  <strong>Education</strong>
                  <p>B.Tech in CS (Pursuing)</p>
                  <span className={styles.infoMeta}>Shri Guru Sandipani Inst. of Sci. & Tech, Ujjain (2023 – Present)</span>
                </div>
              </div>
              <div className={styles.infoCard}>
                <FiBook className={styles.infoIcon} />
                <div>
                  <strong>Higher Secondary (12th)</strong>
                  <p>76.6% — MP Board</p>
                  <span className={styles.infoMeta}>Adarsh Higher Secondary School, Nagda (2023)</span>
                </div>
              </div>
              <div className={styles.infoCard}>
                <FiMapPin className={styles.infoIcon} />
                <div>
                  <strong>Location</strong>
                  <p>Nagda, Madhya Pradesh, India</p>
                  <span className={styles.infoMeta}>Open to Remote / On-site</span>
                </div>
              </div>
              <div className={styles.infoCard}>
                <FiMail className={styles.infoIcon} />
                <div>
                  <strong>Email</strong>
                  <p>shivanipanchal1508@gmail.com</p>
                  <span className={styles.infoMeta}>+91 7354074656</span>
                </div>
              </div>
            </div>

            <div className={styles.softSkills}>
              <h4>Soft Skills</h4>
              <div className={styles.skillTags}>
                {['Problem Solving', 'Team Collaboration', 'Communication Skills', 'Adaptability', 'Quick Learning'].map((skill, i) => (
                  <span key={i} className={styles.skillTag}>{skill}</span>
                ))}
              </div>
            </div>

            <div className={styles.languages}>
              <h4>Languages</h4>
              <div className={styles.skillTags}>
                <span className={styles.skillTag}>Hindi</span>
                <span className={styles.skillTag}>English</span>
              </div>
            </div>

            <div className={styles.actions}>
              <a href="https://github.com/shivani-1508444" target="_blank" rel="noreferrer" className={styles.btnPrimary}>
                <FiGithub /> View GitHub
              </a>
              <a href="https://linkedin.com/in/shivani1508" target="_blank" rel="noreferrer" className={styles.btnOutline}>
                <FiLinkedin /> LinkedIn
              </a>
              <a href="/profilo/resume.pdf" target="_blank" rel="noreferrer" download="Shivani_Panchal_Resume.pdf" className={styles.btnOutline}>
                <FiDownload /> Resume
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

