import React from 'react';
import { motion } from 'framer-motion';
import styles from './BackendShowcase.module.css';
import { FiDatabase, FiServer, FiLock, FiCode, FiLayers, FiGlobe } from 'react-icons/fi';

const mernFeatures = [
  {
    id: 1,
    title: 'RESTful API Architecture',
    description: 'Design and implementation of robust REST APIs following industry standard conventions, HTTP methods, and status codes.',
    icon: <FiServer />,
    endpoints: ['GET /api/v1/users', 'POST /api/v1/posts', 'PUT /api/v1/profile']
  },
  {
    id: 2,
    title: 'Authentication & Security',
    description: 'Secure authentication flows using JWT, bcrypt password hashing, and middleware for role-based access control.',
    icon: <FiLock />,
    endpoints: ['POST /api/auth/login', 'POST /api/auth/register', 'GET /api/auth/verify']
  },
  {
    id: 3,
    title: 'MongoDB & MySQL',
    description: 'Data modeling with Mongoose ODM for MongoDB and structured queries with MySQL. Aggregation pipelines, indexing, and relational data management.',
    icon: <FiDatabase />,
    endpoints: ['db.collection.aggregate()', 'SELECT * FROM users', 'Model.find().populate()']
  },
  {
    id: 4,
    title: 'CRUD Operations',
    description: 'Complete data lifecycle management with error handling, input validation using Joi/express-validator, and pagination.',
    icon: <FiCode />,
    endpoints: ['GET /items?page=1&limit=10', 'DELETE /items/:id', 'PATCH /items/:id']
  },
  {
    id: 5,
    title: 'React.js Frontend',
    description: 'Component-based UI architecture with hooks, state management, responsive layouts using CSS Modules, Bootstrap & Tailwind CSS.',
    icon: <FiLayers />,
    endpoints: ['useState()', 'useEffect()', 'React Router DOM']
  },
  {
    id: 6,
    title: 'Full Stack Deployment',
    description: 'End-to-end MERN stack application deployment with Vercel, environment variables, and production-ready builds.',
    icon: <FiGlobe />,
    endpoints: ['npm run build', 'vercel deploy', 'dotenv config']
  }
];

const BackendShowcase = () => {
  return (
    <section className={styles.backendShowcase} id="backend">
      <div className={styles.container}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className={styles.title}>MERN Stack <span className="text-gradient">Showcase</span></h2>
          <p className={styles.subtitle}>Full-stack expertise — from React UI to Node.js APIs to MongoDB & MySQL databases.</p>
        </motion.div>

        <div className={styles.grid}>
          {mernFeatures.map((feature, index) => (
            <motion.div 
              key={feature.id}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={styles.iconContainer}>
                {feature.icon}
              </div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDescription}>{feature.description}</p>
              
              <div className={styles.endpointsList}>
                <h4>Code Snippets</h4>
                <ul>
                  {feature.endpoints.map((endpoint, i) => (
                    <li key={i}><code>{endpoint}</code></li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BackendShowcase;
