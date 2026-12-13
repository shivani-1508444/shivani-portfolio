import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Certifications.module.css';
import { FiAward, FiEye, FiDownload, FiX } from 'react-icons/fi';
import { CERTIFICATIONS } from '../../../data/certificationsData';

const Certifications = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (!selectedCert) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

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
          {CERTIFICATIONS.map((cert, index) => (
            <motion.div
              key={cert.id}
              className={styles.card}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div
                className={styles.imageWrapper}
                onClick={() => setSelectedCert(cert)}
                role="button"
                tabIndex={0}
                aria-label={`View ${cert.title} certificate`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedCert(cert);
                  }
                }}
              >
                <img
                  src={cert.image}
                  alt={`${cert.title} Certificate - ${cert.issuer}`}
                  className={styles.image}
                />
                <div className={styles.overlay}>
                  <span className={styles.previewHint}>
                    <FiEye /> Click to Enlarge
                  </span>
                </div>
              </div>

              <div className={styles.content}>
                <div className={styles.certHeader}>
                  <FiAward className={styles.icon} />
                  <span className={styles.date}>{cert.date}</span>
                </div>
                <h3 className={styles.certTitle}>{cert.title}</h3>
                <p className={styles.issuer}>{cert.issuer}</p>
                {cert.certNo && (
                  <p className={styles.certNo}>Cert No: {cert.certNo}</p>
                )}

                <div className={styles.actions}>
                  <button
                    type="button"
                    className={styles.viewBtn}
                    onClick={() => setSelectedCert(cert)}
                  >
                    <FiEye /> View Certificate
                  </button>
                  <a
                    href={cert.image}
                    download={cert.downloadName}
                    className={styles.downloadBtn}
                  >
                    <FiDownload /> Download Certificate
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedCert && (
          <motion.div
            className={styles.modalBackdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCert.title} Certificate Preview`}
          >
            <motion.div
              className={styles.modalContent}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.modalHeader}>
                <div>
                  <h3 className={styles.modalTitle}>{selectedCert.title}</h3>
                  <p className={styles.modalMeta}>
                    {selectedCert.issuer} • {selectedCert.date}
                    {selectedCert.certNo ? ` • Cert No: ${selectedCert.certNo}` : ''}
                  </p>
                </div>
                <button
                  type="button"
                  className={styles.closeBtn}
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                >
                  <FiX />
                </button>
              </div>

              <div className={styles.modalImageWrapper}>
                <img
                  src={selectedCert.image}
                  alt={`${selectedCert.title} Certificate`}
                  className={styles.modalImage}
                />
              </div>

              <div className={styles.modalFooter}>
                <a
                  href={selectedCert.image}
                  download={selectedCert.downloadName}
                  className={styles.viewBtn}
                >
                  <FiDownload /> Download Original
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;
