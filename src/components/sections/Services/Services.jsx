import React from 'react';
import { motion } from 'framer-motion';
import styles from './Services.module.css';
import { FiLayout, FiServer, FiSmartphone, FiDatabase } from 'react-icons/fi';

const services = [
  {
    id: 1,
    title: 'Frontend Development',
    description: 'Creating beautiful, responsive, and interactive user interfaces using React.js, Tailwind CSS, and modern web animations.',
    icon: <FiLayout />
  },
  {
    id: 2,
    title: 'Backend Development',
    description: 'Building robust, scalable server-side architectures and RESTful APIs using Node.js, Express, and secure authentication flows.',
    icon: <FiServer />
  },
  {
    id: 3,
    title: 'Database Management',
    description: 'Designing optimized NoSQL database structures, aggregation pipelines, and efficient queries using MongoDB and Mongoose.',
    icon: <FiDatabase />
  },
  {
    id: 4,
    title: 'Responsive Web Design',
    description: 'Ensuring your applications look and function flawlessly across all devices, from mobile phones to large desktop screens.',
    icon: <FiSmartphone />
  }
];

const Services = () => {
  return (
    <section className={styles.services} id="services">
      <div className={styles.container}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className={styles.title}>My <span className="text-gradient">Services</span></h2>
          <p className={styles.subtitle}>Comprehensive MERN stack solutions tailored to your business needs.</p>
        </motion.div>

        <div className={styles.grid}>
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={styles.iconWrapper}>
                {service.icon}
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDescription}>{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
