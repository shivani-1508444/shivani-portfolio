import { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './Contact.module.css';
import { FiMail, FiPhone, FiMapPin, FiSend, FiGithub, FiLinkedin } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      
      setTimeout(() => setStatus(''), 5000);
    }, 1500);
  };

  return (
    <section className={styles.contact} id="contact">
      <div className={styles.container}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className={styles.title}>Get In <span className="text-gradient">Touch</span></h2>
          <p className={styles.subtitle}>Have a project in mind or looking for a developer? Let's talk!</p>
        </motion.div>

        <div className={styles.content}>
          <motion.div 
            className={styles.contactInfo}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3>Contact Information</h3>
            <p>I'm currently open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!</p>
            
            <div className={styles.infoItems}>
              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}><FiMail /></div>
                <div>
                  <h4>Email</h4>
                  <a href="mailto:shivanipanchal1508@gmail.com" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>
                    shivanipanchal1508@gmail.com
                  </a>
                </div>
              </div>
              
              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}><FiPhone /></div>
                <div>
                  <h4>Phone</h4>
                  <a href="tel:+917354074656" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>
                    +91 73540 74656
                  </a>
                </div>
              </div>
              
              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}><FiMapPin /></div>
                <div>
                  <h4>Location</h4>
                  <p>Nagda, Madhya Pradesh, India</p>
                </div>
              </div>
            </div>

            <div className={styles.socialLinks}>
              <a href="https://github.com/shivani-1508444" target="_blank" rel="noreferrer" className={styles.socialLink}>
                <FiGithub /> GitHub
              </a>
              <a href="https://linkedin.com/in/shivani1508" target="_blank" rel="noreferrer" className={styles.socialLink}>
                <FiLinkedin /> LinkedIn
              </a>
            </div>
          </motion.div>

          <motion.div 
            className={styles.contactFormWrapper}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name}
                  onChange={handleChange}
                  required 
                  placeholder="John Doe"
                />
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="email">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleChange}
                  required 
                  placeholder="john@example.com"
                />
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="message">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  value={formData.message}
                  onChange={handleChange}
                  required 
                  placeholder="Hello Shivani, I'd like to discuss a project..."
                  rows="5"
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className={styles.submitBtn} 
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Sending...' : (
                  <>Send Message <FiSend /></>
                )}
              </button>
              
              {status === 'success' && (
                <p className={styles.successMsg}>Your message has been sent successfully!</p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
