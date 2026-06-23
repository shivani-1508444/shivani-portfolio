import React from 'react';
import { motion } from 'framer-motion';
import styles from './Experience.module.css';
import { FiBookOpen, FiCode, FiBriefcase, FiAward } from 'react-icons/fi';

const timelineData = [
  {
    id: 1,
    year: '2020',
    title: 'The Beginning: HTML, CSS & JavaScript',
    description: 'Started my journey into web development by mastering the core building blocks of the web. Built responsive landing pages and interactive scripts.',
    icon: <FiBookOpen />,
    tech: ['HTML5', 'CSS3', 'Vanilla JS']
  },
  {
    id: 2,
    year: '2021',
    title: 'Frontend Mastery: React.js',
    description: 'Transitioned to modern component-based architecture. Learned state management, hooks, and routing to build complex Single Page Applications.',
    icon: <FiCode />,
    tech: ['React.js', 'Redux', 'Tailwind CSS']
  },
  {
    id: 3,
    year: '2022',
    title: 'Backend Engineering: Node & Express',
    description: 'Expanded my skill set to the server side. Built robust RESTful APIs, handled authentication, and managed server-side logic efficiently.',
    icon: <FiServer />,
    tech: ['Node.js', 'Express.js', 'JWT']
  },
  {
    id: 4,
    year: '2023',
    title: 'Data Persistence: MongoDB',
    description: 'Dived into NoSQL databases. Designed complex data models, aggregation pipelines, and integrated Mongoose for seamless data interactions.',
    icon: <FiDatabase />,
    tech: ['MongoDB', 'Mongoose', 'Aggregation']
  },
  {
    id: 5,
    year: '2024 - Present',
    title: 'Full Stack MERN Developer',
    description: 'Synthesized all skills to build complete, production-ready MERN stack applications. Open to internships and full-time opportunities.',
    icon: <FiAward />,
    tech: ['MERN Stack', 'System Architecture', 'Deployment']
  }
];

// Re-importing missing icons directly here to avoid missing imports error
import { FiServer, FiDatabase } from 'react-icons/fi';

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
          <h2 className={styles.title}>Experience & <span className="text-gradient">Learning Journey</span></h2>
          <p className={styles.subtitle}>My progression from learning the basics to mastering the MERN Stack.</p>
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
