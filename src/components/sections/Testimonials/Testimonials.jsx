import React from 'react';
import { motion } from 'framer-motion';
import styles from './Testimonials.module.css';
import { FaQuoteLeft } from 'react-icons/fa';

const feedbackCards = [
  {
    id: 1,
    title: 'Team Feedback',
    text: 'Shivani quickly picked up new React concepts and contributed to building a polished project site. Her positive attitude and attention to detail made her a valuable teammate.'
  },
  {
    id: 2,
    title: 'Project Collaboration',
    text: 'Her willingness to learn and support the team helped us move faster. Shivani delivered thoughtful UI work and kept the development process smooth.'
  }
];

const Testimonials = () => {
  return (
    <section className={styles.testimonials} id="testimonials">
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className={styles.title}>Testimonials</h2>
          <p className={styles.subtitle}>Feedback from project teams, mentors, and collaborators.</p>
        </motion.div>

        <div className={styles.cardGrid}>
          {feedbackCards.map((card) => (
            <motion.div
              key={card.id}
              className={styles.testimonialCard}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: card.id * 0.1 }}
            >
              <div className={styles.quoteIcon}>
                <FaQuoteLeft />
              </div>
              <h3 className={styles.cardTitle}>{card.title}</h3>
              <p className={styles.text}>{card.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
