import { motion } from 'framer-motion';
import styles from './Experience.module.css';
import { FiBriefcase, FiBookOpen, FiMapPin, FiCalendar, FiCheckCircle } from 'react-icons/fi';

const experiences = [
  {
    id: 1,
    role: 'MERN Stack Intern',
    company: 'GeekTheory',
    location: 'Ujjain (In-office)',
    period: 'October 2026 – Present',
    responsibilities: [
      'Develop and enhance responsive web interfaces with React.js across real-world full-stack development tasks.',
      'Build backend REST APIs with Node.js and Express.js and integrate them with MongoDB and the React.js frontend.',
      'Developed a real-time notification dashboard (MERN + Socket.IO) with an admin panel for broadcasting notifications and a live log stream with toast alerts.',
      'Built a RESTful API for notification history logs and persisted notification data in MongoDB.',
      'Collaborate with team members using Git and GitHub for version control, following coding best practices.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'REST APIs', 'Git & GitHub'],
  },
];

const educationList = [
  {
    id: 1,
    degree: 'Bachelor of Technology (B.Tech) – Computer Science',
    institution: 'Shri Guru Sandipani Institute of Science & Technology, Ujjain (RGPV University)',
    period: '2023 – Present (4th Year)',
    score: 'CGPA: 7.17 / 10 (Average of 6 semesters)',
    details: 'SGPA: Sem 1 – 7.19 | Sem 2 – 6.46 | Sem 3 – 7.25 | Sem 4 – 7.71 | Sem 5 – 6.54 | Sem 6 – 7.86',
  },
  {
    id: 2,
    degree: 'Higher Secondary (12th Grade)',
    institution: 'Adarsh Higher Secondary School, Nagda (MP Board)',
    period: '2023',
    score: 'Percentage: 76.6%',
    details: null,
  },
];

const Experience = () => {
  return (
    <section className={styles.experience} id="experience">
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className={styles.title}>
            Experience & <span className="text-gradient">Education</span>
          </h2>
          <p className={styles.subtitle}>
            Professional internship experience and academic background.
          </p>
        </motion.div>

        {/* Professional Experience */}
        <div className={styles.subsection}>
          <h3 className={styles.subsectionTitle}>
            <FiBriefcase /> Professional Experience
          </h3>

          <div className={styles.timeline}>
            {experiences.map((exp) => (
              <motion.div
                key={exp.id}
                className={styles.expCard}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className={styles.expTop}>
                  <div>
                    <h4 className={styles.expRole}>{exp.role}</h4>
                    <p className={styles.expCompany}>
                      {exp.company} • <span className={styles.expMeta}><FiMapPin /> {exp.location}</span>
                    </p>
                  </div>
                  <span className={styles.periodBadge}>
                    <FiCalendar /> {exp.period}
                  </span>
                </div>

                <ul className={styles.responsibilityList}>
                  {exp.responsibilities.map((item, idx) => (
                    <li key={idx}>
                      <FiCheckCircle className={styles.bulletIcon} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className={styles.techTags}>
                  {exp.tech.map((t, i) => (
                    <span key={i} className={styles.tag}>{t}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className={styles.subsection} id="education">
          <h3 className={styles.subsectionTitle}>
            <FiBookOpen /> Education
          </h3>

          <div className={styles.eduGrid}>
            {educationList.map((edu, index) => (
              <motion.div
                key={edu.id}
                className={styles.eduCard}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className={styles.eduHeader}>
                  <span className={styles.periodBadge}>
                    <FiCalendar /> {edu.period}
                  </span>
                </div>
                <h4 className={styles.eduDegree}>{edu.degree}</h4>
                <p className={styles.eduInstitution}>{edu.institution}</p>
                <p className={styles.eduScore}>{edu.score}</p>
                {edu.details && <p className={styles.eduDetails}>{edu.details}</p>}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
