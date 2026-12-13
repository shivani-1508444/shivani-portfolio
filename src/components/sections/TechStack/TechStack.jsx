import { motion } from 'framer-motion';
import styles from './TechStack.module.css';
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap, FaNodeJs, FaGithub, FaGitAlt
} from 'react-icons/fa';
import {
  SiTailwindcss, SiExpress, SiMongodb, SiSocketdotio, SiJsonwebtokens, SiPostman
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';
import { FiServer, FiDatabase, FiLayers, FiZap, FiUploadCloud, FiTool, FiLink } from 'react-icons/fi';

const techCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: 'JavaScript (ES6+)', icon: <FaJs color="#F7DF1E" />, level: 88 },
      { name: 'HTML5', icon: <FaHtml5 color="#E34F26" />, level: 92 },
      { name: 'CSS3', icon: <FaCss3Alt color="#1572B6" />, level: 88 }
    ]
  },
  {
    title: "Frontend",
    skills: [
      { name: 'React.js', icon: <FaReact color="#61DAFB" />, level: 90 },
      { name: 'Tailwind CSS', icon: <SiTailwindcss color="#38B2AC" />, level: 85 },
      { name: 'Bootstrap', icon: <FaBootstrap color="#7952B3" />, level: 85 },
      { name: 'Responsive Web Design', icon: <FiLayers color="#2563EB" />, level: 90 },
      { name: 'Component-Based UI', icon: <FaReact color="#06B6D4" />, level: 88 }
    ]
  },
  {
    title: "Backend",
    skills: [
      { name: 'Node.js', icon: <FaNodeJs color="#339933" />, level: 85 },
      { name: 'Express.js', icon: <SiExpress color="#64748B" />, level: 86 },
      { name: 'RESTful APIs', icon: <FiServer color="#2563EB" />, level: 88 },
      { name: 'Socket.IO', icon: <SiSocketdotio color="#06B6D4" />, level: 82 }
    ]
  },
  {
    title: "Database",
    skills: [
      { name: 'MongoDB', icon: <SiMongodb color="#47A248" />, level: 86 },
      { name: 'MongoDB Atlas', icon: <SiMongodb color="#10B981" />, level: 84 },
      { name: 'NoSQL', icon: <FiDatabase color="#2563EB" />, level: 85 },
      { name: 'Data Modeling', icon: <FiDatabase color="#06B6D4" />, level: 82 }
    ]
  },
  {
    title: "Tools",
    skills: [
      { name: 'Git', icon: <FaGitAlt color="#F05032" />, level: 88 },
      { name: 'GitHub', icon: <FaGithub color="#64748B" />, level: 90 },
      { name: 'VS Code', icon: <VscCode color="#007ACC" />, level: 95 },
      { name: 'Postman', icon: <SiPostman color="#FF6C37" />, level: 86 }
    ]
  },
  {
    title: "Other & Core Concepts",
    skills: [
      { name: 'JWT Authentication', icon: <SiJsonwebtokens color="#D63AF9" />, level: 86 },
      { name: 'API Integration', icon: <FiLink color="#2563EB" />, level: 88 },
      { name: 'CRUD Operations', icon: <FiDatabase color="#06B6D4" />, level: 90 },
      { name: 'Debugging', icon: <FiTool color="#64748B" />, level: 85 },
      { name: 'Deployment', icon: <FiUploadCloud color="#2563EB" />, level: 84 },
      { name: 'Real-Time Communication', icon: <FiZap color="#06B6D4" />, level: 82 }
    ]
  }
];

const TechStack = () => {
  return (
    <section className={styles.techStack} id="techstack">
      <div className={styles.container}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className={styles.title}>Technical <span className="text-gradient">Skills</span></h2>
          <p className={styles.subtitle}>Programming languages, frontend, backend, database, tools, and core concepts from my resume.</p>
        </motion.div>

        <div className={styles.categories}>
          {techCategories.map((category, index) => (
            <motion.div
              key={index}
              className={styles.categoryBlock}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <h3 className={styles.categoryTitle}>{category.title}</h3>
              <div className={styles.skillGrid}>
                {category.skills.map((skill, idx) => (
                  <div key={idx} className={styles.skillPill}>
                    <span className={styles.skillIcon}>{skill.icon}</span>
                    <span className={styles.skillName}>{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;

