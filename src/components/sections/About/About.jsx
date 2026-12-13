import { motion } from 'framer-motion';
import styles from './About.module.css';
import { FiMail, FiMapPin, FiBook, FiGithub, FiLinkedin, FiDownload, FiCode, FiLayers, FiAward } from 'react-icons/fi';

const stats = [
  { icon: <FiCode />, value: '3', label: 'Deployed Projects' },
  { icon: <FiLayers />, value: '15+', label: 'Skills & Tools' },
  { icon: <FiAward />, value: '2', label: 'Certifications' },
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
              <img src="/images/profile/profile.jpg" alt="Shivani Panchal" className={styles.profileImg} />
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
              <span className={styles.roleBadge}>MERN Stack Developer | Full Stack Developer</span>
            </div>

            <p className={styles.bio}>
              MERN Stack Developer and current <strong>MERN Stack Intern at GeekTheory</strong> with hands-on experience building and deploying full-stack web applications using <strong>MongoDB, Express.js, React.js, and Node.js</strong>. Experienced in developing responsive React.js interfaces, RESTful APIs, MongoDB data modeling, JWT authentication, and real-time features with <strong>Socket.IO</strong>.
            </p>
            <p className={styles.bio}>
              Final-year <strong>B.Tech Computer Science</strong> student at <strong>Shri Guru Sandipani Institute of Science & Technology, Ujjain (RGPV University)</strong> with three deployed projects, API testing experience using Postman, and deployments on Vercel and Render. Seeking a Full Stack Developer or MERN Stack Developer role.
            </p>

            <div className={styles.infoGrid}>
              <div className={styles.infoCard}>
                <FiBook className={styles.infoIcon} />
                <div>
                  <strong>Education</strong>
                  <p>B.Tech in Computer Science (4th Year)</p>
                  <span className={styles.infoMeta}>RGPV University, Ujjain • CGPA: 7.17/10 (2023 – Present)</span>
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
                  <span className={styles.infoMeta}>MERN Stack Intern @ GeekTheory, Ujjain</span>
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
              <h4>Core Technical Concepts</h4>
              <div className={styles.skillTags}>
                {['Full-Stack Development', 'REST APIs', 'JWT Authentication', 'Socket.IO', 'CRUD Operations', 'Deployment'].map((skill, i) => (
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
              <a href="/documents/resume/Shivani-Panchal-Resume.pdf" target="_blank" rel="noreferrer" download="Shivani-Panchal-Resume.pdf" className={styles.btnOutline}>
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

