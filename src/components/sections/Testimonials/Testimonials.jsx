import { motion } from 'framer-motion';
import styles from './Testimonials.module.css';
import { FaQuoteLeft } from 'react-icons/fa';
import { TESTIMONIALS } from '../../../data/testimonialsData';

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
          {TESTIMONIALS.map((card) => (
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
