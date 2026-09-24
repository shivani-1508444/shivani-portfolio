import React from 'react';
import { motion } from 'framer-motion';
import styles from './Certifications.module.css';
import { FiAward, FiExternalLink } from 'react-icons/fi';

const certifications = [
  {
    id: 1,
    title: 'Frontend Developer',
    issuer: 'Skilledu.in',
    date: 'May 2025',
    certNo: 'SU0525FA044',
    image: '/certifications/cert1.jpg',
    link: '#'
  }
];


const Certifications = () => {
  return (
    <section className={styles.certifications} id="certifications">
      <div className={styles.container}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className={styles.title}><span className="text-gradient">Certifications</span></h2>
          <p className={styles.subtitle}>Continuous learning and professional validations.</p>
        </motion.div>

        <div className={styles.grid}>
          {certifications.map((cert, index) => (
            <motion.div 
              key={cert.id}
              className={styles.card}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={styles.imageWrapper}>
                <img src={cert.image} alt={cert.title} className={styles.image} onError={(e) => { e.target.src = 'https://via.placeholder.com/400x250'; }} />
                <div className={styles.overlay}>
                  <a href={cert.link} target="_blank" rel="noreferrer" className={styles.verifyBtn}>
                    Verify <FiExternalLink />
                  </a>
                </div>
              </div>
              <div className={styles.content}>
                <div className={styles.certHeader}>
                  <FiAward className={styles.icon} />
                  <span className={styles.date}>{cert.date}</span>
                </div>
                <h3 className={styles.certTitle}>{cert.title}</h3>
                <p className={styles.issuer}>{cert.issuer}</p>
                {cert.certNo && <p className={styles.issuer} style={{fontSize: '0.8rem', opacity: 0.7}}>Cert No: {cert.certNo}</p>}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
