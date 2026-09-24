import React from 'react';
import { motion } from 'framer-motion';
import styles from './TechStack.module.css';
import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap, FaNodeJs, FaGitAlt, FaGithub
} from 'react-icons/fa';
import { 
  SiTailwindcss, SiExpress, SiMongodb, SiSocketdotio, SiJsonwebtokens
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';
import { FiServer } from 'react-icons/fi';

const techCategories = [
  {
    title: "Languages & Core",
    skills: [
      { name: 'HTML5', icon: <FaHtml5 color="#E34F26" />, level: 90 },
      { name: 'CSS3', icon: <FaCss3Alt color="#1572B6" />, level: 85 },
      { name: 'JavaScript', icon: <FaJs color="#F7DF1E" />, level: 85 }
    ]
  },
  {
    title: "Frontend Development",
    skills: [
      { name: 'React.js', icon: <FaReact color="#61DAFB" />, level: 88 },
      { name: 'Bootstrap', icon: <FaBootstrap color="#7952B3" />, level: 85 },
      { name: 'Tailwind CSS', icon: <SiTailwindcss color="#38B2AC" />, level: 85 },
      { name: 'Responsive Web Design', icon: <FaHtml5 color="#38B2AC" />, level: 90 }
    ]
  },
  {
    title: "Backend & Database",
    skills: [
      { name: 'Node.js', icon: <FaNodeJs color="#339933" />, level: 82 },
      { name: 'Express.js', icon: <SiExpress color="#888888" />, level: 85 },
      { name: 'REST APIs', icon: <FiServer color="#61DAFB" />, level: 88 },
      { name: 'JWT Authentication', icon: <SiJsonwebtokens color="#D63AF9" />, level: 85 },
      { name: 'Socket.IO', icon: <SiSocketdotio color="#010101" />, level: 80 },
      { name: 'MongoDB', icon: <SiMongodb color="#47A248" />, level: 85 }
    ]
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: 'Git & GitHub', icon: <FaGithub color="#ffffff" />, level: 90 },
      { name: 'VS Code', icon: <VscCode color="#007ACC" />, level: 95 }
    ]
  }
];

const TechStack = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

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
          <p className={styles.subtitle}>Full breakdown of core languages, frontend, backend, database, and developer tools from my resume.</p>
        </motion.div>

        <div className={styles.categories}>
          {techCategories.map((category, index) => (
            <motion.div 
              key={index} 
              className={styles.categoryBlock}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={containerVariants}
            >
              <h3 className={styles.categoryTitle}>{category.title}</h3>
              <div className={styles.grid}>
                {category.skills.map((skill, idx) => (
                  <motion.div key={idx} variants={itemVariants} className={styles.skillCard}>
                    <div className={styles.skillHeader}>
                      <div className={styles.skillIcon}>{skill.icon}</div>
                      <span className={styles.skillName}>{skill.name}</span>
                      <span className={styles.skillLevel}>{skill.level}%</span>
                    </div>
                    <div className={styles.progressContainer}>
                      <motion.div 
                        className={styles.progressBar}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                      />
                    </div>
                  </motion.div>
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

