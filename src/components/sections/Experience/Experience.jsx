import { motion } from 'framer-motion';
import styles from './Experience.module.css';
import { FiBookOpen, FiCode, FiAward, FiServer, FiBriefcase } from 'react-icons/fi';

const timelineData = [
  {
    id: 1,
    year: '2023',
    title: '12th Grade (Higher Secondary)',
    description: 'Completed 12th grade with 76.6% from Adarsh Higher Secondary School, Nagda (MP Board), establishing strong analytical and mathematical fundamentals.',
    icon: <FiBookOpen />,
    tech: ['Mathematics', 'Science', 'MP Board']
  },
  {
    id: 2,
    year: '2023 – Present',
    title: 'B.Tech in Computer Science (Pursuing)',
    description: 'Enrolled in Computer Science Engineering at Shri Guru Sandipani Institute of Science & Technology, Ujjain (RGPV University). Currently in final year.',
    icon: <FiBookOpen />,
    tech: ['Data Structures', 'Web Engineering', 'DBMS', 'OOP']
  },
  {
    id: 3,
    year: '2024',
    title: 'Full Stack MERN & AI Integration',
    description: 'Developed RailSmart – an AI-powered IRCTC-style railway system with 9 pages, 11 DB models, AI RailBot assistant, waitlist prediction, and real-time Socket.IO communication.',
    icon: <FiServer />,
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'JWT']
  },
  {
    id: 4,
    year: '2024 – 2025',
    title: 'Smart Web Platforms & Team Collaborations',
    description: 'Built Smart Resume Analyzer (ATS score & skill gap detection), Simhastha Mahakumbh 10-page responsive e-commerce platform, and Online Code Compiler with OCR & Voice-to-Text.',
    icon: <FiCode />,
    tech: ['React.js', 'Bootstrap', 'CSS3', 'Python', 'Dart', 'OCR']
  },
  {
    id: 5,
    year: '2025 – Present',
    title: 'Frontend Developer Certification & MERN Expertise',
    description: 'Earned Frontend Developer Certification from Skilledu.in (Cert No: SU0525FA044). Actively building full-stack web applications and seeking MERN Stack Developer roles.',
    icon: <FiAward />,
    tech: ['Frontend Certification', 'Skilledu.in', 'MERN Stack']
  },
  {
    id: 6,
    year: 'Oct 2026 – Present',
    title: 'MERN Stack Intern at GeekTheory',
    description: 'Develop responsive React interfaces and Node.js/Express REST APIs integrated with MongoDB. Built a real-time notification dashboard with an admin broadcast panel, live log stream, toast alerts, and persisted notification history.',
    icon: <FiBriefcase />,
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'GitHub']
  }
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
          <h2 className={styles.title}>Education & <span className="text-gradient">Technical Journey</span></h2>
          <p className={styles.subtitle}>Academic background and real-world project achievements from my resume.</p>
        </motion.div>

        <div className={styles.timeline}>
          <div className={styles.timelineLine}></div>
          
          {timelineData.map((item, index) => (
            <motion.div 
              key={item.id} 
              className={`${styles.timelineItem} ${index % 2 === 0 ? styles.left : styles.right}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
            >
              <div className={styles.timelineDot}>
                {item.icon}
              </div>
              
              <div className={styles.timelineContent}>
                <span className={styles.year}>{item.year}</span>
                <h3 className={styles.itemTitle}>{item.title}</h3>
                <p className={styles.itemDescription}>{item.description}</p>
                <div className={styles.techTags}>
                  {item.tech.map((t, i) => (
                    <span key={i} className={styles.tag}>{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

