import React from 'react';
import { motion } from 'framer-motion';
import styles from './TechStack.module.css';
import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap, FaNodeJs, FaGitAlt, FaGithub
} from 'react-icons/fa';
import { 
  SiTailwindcss, SiExpress, SiMongodb, SiPostman, SiMysql
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';

const techCategories = [
  {
    title: "Frontend Development",
    skills: [
      { name: 'HTML5', icon: <FaHtml5 color="#E34F26" />, level: 90 },
      { name: 'CSS3', icon: <FaCss3Alt color="#1572B6" />, level: 85 },
      { name: 'JavaScript', icon: <FaJs color="#F7DF1E" />, level: 85 },
      { name: 'React.js', icon: <FaReact color="#61DAFB" />, level: 80 },
      { name: 'Tailwind CSS', icon: <SiTailwindcss color="#38B2AC" />, level: 90 },
      { name: 'Bootstrap', icon: <FaBootstrap color="#7952B3" />, level: 85 }
    ]
  },
  {
    title: "Backend & Database",
    skills: [
      { name: 'Node.js', icon: <FaNodeJs color="#339933" />, level: 75 },
      { name: 'Express.js', icon: <SiExpress color="#888888" />, level: 80 },
      { name: 'MongoDB', icon: <SiMongodb color="#47A248" />, level: 80 },
      { name: 'MySQL', icon: <SiMysql color="#4479A1" />, level: 70 }
    ]
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: 'Git', icon: <FaGitAlt color="#F05032" />, level: 85 },
      { name: 'GitHub', icon: <FaGithub color="#ffffff" />, level: 90 },
      { name: 'VS Code', icon: <VscCode color="#007ACC" />, level: 95 },
      { name: 'Postman', icon: <SiPostman color="#FF6C37" />, level: 85 }
    ]
  }
];

const TechStack = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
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
          <h2 className={styles.title}>My <span className="text-gradient">Tech Stack</span></h2>
          <p className={styles.subtitle}>Technologies, tools, and platforms I use to build scalable applications.</p>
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
