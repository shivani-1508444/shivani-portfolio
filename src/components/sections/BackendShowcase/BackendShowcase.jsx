import React from 'react';
import { motion } from 'framer-motion';
import styles from './BackendShowcase.module.css';
import { FiDatabase, FiServer, FiLock, FiCode, FiLayers, FiGlobe, FiZap } from 'react-icons/fi';

const mernFeatures = [
  {
    id: 1,
    title: '11+ MongoDB Data Models',
    description: 'Designed complex NoSQL database schemas for train search, PNR tracking, seat bookings, user profiles, and waitlist prediction models.',
    icon: <FiDatabase />,
    endpoints: ['mongoose.Schema({ trainNo, route })', 'Model.find().populate("user")', 'aggregation.pipeline()']
  },
  {
    id: 2,
    title: 'Real-Time Socket.IO Integration',
    description: 'Implemented Socket.IO WebSockets for instant live status updates, live seat availability, and AI RailBot live assistant messages.',
    icon: <FiZap />,
    endpoints: ['io.on("connection", socket)', 'socket.emit("liveStatusUpdate")', 'socket.on("trainSearch")']
  },
  {
    id: 3,
    title: 'JWT Authentication & Security',
    description: 'Secure full-stack user authentication flows using JSON Web Tokens (JWT), password hashing with bcrypt, and express middleware protection.',
    icon: <FiLock />,
    endpoints: ['POST /api/auth/login', 'POST /api/auth/register', 'jwt.verify(token, secret)']
  },
  {
    id: 4,
    title: 'RESTful API Architecture',
    description: 'Built robust Express REST APIs for RailSmart (9 pages, 11 DB models), handling search, PNR status, booking, and admin dashboards.',
    icon: <FiServer />,
    endpoints: ['GET /api/trains/search', 'POST /api/bookings/create', 'GET /api/pnr/:pnrNo']
  },
  {
    id: 5,
    title: 'React.js State & UI Architecture',
    description: 'Component-driven frontend development using React hooks, custom state management, Tailwind CSS & Bootstrap for responsive layouts.',
    icon: <FiLayers />,
    endpoints: ['useState() & useEffect()', 'React Context API', 'Responsive Grid & Flexbox']
  },
  {
    id: 6,
    title: 'Deployment & Production',
    description: 'Deployed full-stack web applications to Vercel with environment variable security and optimized bundle sizes.',
    icon: <FiGlobe />,
    endpoints: ['rail-smart-ai-railway-system.vercel.app', 'singhasth2028.vercel.app', 'npm run build']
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
          <h2 className={styles.title}>MERN & Backend <span className="text-gradient">Capabilities</span></h2>
          <p className={styles.subtitle}>Architecture highlights from RailSmart AI Railway System, Smart Resume Analyzer & full-stack projects.</p>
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
                <h4>Key Code Snippets / Endpoints</h4>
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

