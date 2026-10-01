import React from 'react';
import styles from './Loader.module.css';
import { motion } from 'framer-motion';

const Loader = () => {
  return (
    <div className={styles.loaderContainer}>
      <motion.div
        className={styles.spinner}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
      />
      <motion.h2 
        className={styles.text}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ yoyo: Infinity, duration: 0.8 }}
      >
        Shivani.
      </motion.h2>
    </div>
  );
};

export default Loader;
