import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Projects.module.css';
import { FiGithub, FiExternalLink, FiSearch, FiCheckCircle } from 'react-icons/fi';

const allProjects = [
  {
    id: 1,
    title: 'RailSmart – AI-Powered Train Booking System',
    subtitle: 'Flagship Project',
    description: 'An IRCTC-style full-stack railway booking platform featuring 9 responsive pages, 11 database models, AI RailBot assistant, waitlist prediction, PNR tracking, and real-time Socket.IO updates.',
    features: [
      '9 pages & 11 database models covering search, booking, PNR, live status, and dashboards',
      '11+ AI features including AI RailBot assistant and waitlist prediction model',
      'JWT authentication, MongoDB data storage, REST APIs & Socket.IO real-time capabilities'
    ],
    image: '/projects/railsmart.png',
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT', 'Socket.IO', 'REST APIs'],
    category: 'Full Stack',
    github: 'https://github.com/shivani-1508444/RailSmart-AI-Railway-System',
    demo: 'https://rail-smart-ai-railway-system.vercel.app'
  },
  {
    id: 2,
    title: 'Smart Resume Analyzer',
    subtitle: 'Personal Project',
    description: 'A 4-page intelligent resume parsing and evaluation platform with real-time ATS score calculation, resume preview, skill gap analysis, missing-skill detection, and actionable improvement suggestions.',
    features: [
      'ATS score generation, skill gap detection & personalized improvement feedback',
      'User authentication & local-storage based client data management',
      'Modular 4-page React.js architecture with clean, intuitive user UI'
    ],
    image: '/projects/project1.png',
    tags: ['React.js', 'JavaScript', 'CSS3', 'LocalStorage', 'ATS Analysis'],
    category: 'Frontend',
    github: 'https://github.com/shivani-1508444/smart-resume-analyzer',
    demo: 'https://github.com/shivani-1508444/smart-resume-analyzer'
  },
  {
    id: 3,
    title: 'Simhastha Website',
    subtitle: 'Team Project',
    description: 'A 10-page responsive e-commerce web platform built for the Ujjain Simhastha Mahakumbh theme, featuring cultural showcases, product cataloging, category filtering, and shopping cart logic.',
    features: [
      'Developed 10 responsive pages tailored to Ujjain Simhastha Mahakumbh theme',
      'Integrated product listing, category filtering, and dynamic cart functionality',
      'Mobile-first responsive design using Bootstrap and modular CSS'
    ],
    image: '/projects/project2.png',
    tags: ['React.js', 'Bootstrap', 'CSS3', 'E-Commerce'],
    category: 'Full Stack',
    github: 'https://github.com/shivani-1508444/simhastha-website',
    demo: 'https://singhasth2028.vercel.app'
  },
  {
    id: 4,
    title: 'Online Code Compiler',
    subtitle: 'Duo Project',
    description: 'A multi-language web-based code execution environment supporting HTML, CSS, JavaScript, Python, and Dart with instant live output rendering, Image-to-Text OCR, and Voice-to-Text code transcription.',
    features: [
      'Supports HTML, CSS, JavaScript, Python, and Dart code compilation & instant output',
      'Integrated Image-to-Text OCR and Voice-to-Text accessibility conversions',
      'Clean interactive code workspace with high-contrast UI'
    ],
    image: '/projects/project3.jpg',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Python', 'Dart', 'OCR', 'Voice-to-Text'],
    category: 'Tools',
    github: 'https://github.com/shivani-1508444/code-complier',
    demo: 'https://github.com/shivani-1508444/code-complier'
  }
];

const categories = ['All', 'Full Stack', 'Frontend', 'Tools'];

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProjects, setFilteredProjects] = useState(allProjects);

  useEffect(() => {
    let result = allProjects;

    if (filter !== 'All') {
      result = result.filter(project => project.category === filter);
    }

    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(project =>
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    setFilteredProjects(result);
  }, [filter, searchQuery]);

  return (
    <section className={styles.projects} id="projects">
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className={styles.title}>Featured <span className="text-gradient">Projects</span></h2>
          <p className={styles.subtitle}>Directly from my resume — real full-stack web applications and AI-driven platforms.</p>
        </motion.div>

        <div className={styles.controls}>
          <div className={styles.filters}>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`${styles.filterBtn} ${filter === cat ? styles.active : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className={styles.searchBar}>
            <FiSearch className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search projects by name, tech..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
          </div>
        </div>

        <motion.div layout className={styles.grid}>
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className={styles.cardWrapper}
              >
                <div className={styles.card}>
                  <div className={styles.imageWrapper}>
                    <img src={project.image} alt={project.title} className={styles.image} onError={(e) => { e.target.src = 'https://via.placeholder.com/600x400'; }} />
                    <div className={styles.overlay}>
                      <a href={project.github} target="_blank" rel="noreferrer" className={styles.iconBtn} aria-label="GitHub Repository">
                        <FiGithub />
                      </a>
                      {project.demo && (
                        <a href={project.demo} target="_blank" rel="noreferrer" className={styles.iconBtn} aria-label="Live Demo">
                          <FiExternalLink />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className={styles.content}>
                    <div className={styles.cardHeader}>
                      <span className={styles.categoryBadge}>{project.category}</span>
                      <span className={styles.subtitleBadge}>{project.subtitle}</span>
                    </div>
                    <h3 className={styles.projectTitle}>{project.title}</h3>
                    <p className={styles.projectDescription}>{project.description}</p>

                    {project.features && (
                      <ul className={styles.featureList} style={{ listStyle: 'none', padding: 0, margin: '0.8rem 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        {project.features.map((feat, idx) => (
                          <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.4rem', marginBottom: '0.3rem' }}>
                            <FiCheckCircle style={{ color: 'var(--primary)', marginTop: '0.2rem', flexShrink: 0 }} />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className={styles.tags}>
                      {project.tags.map(tag => (
                        <span key={tag} className={styles.tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={styles.noResults}
          >
            <p>No projects found matching your criteria.</p>
            <button className={styles.resetBtn} onClick={() => { setSearchQuery(''); setFilter('All'); }}>
              Reset Filters
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Projects;

