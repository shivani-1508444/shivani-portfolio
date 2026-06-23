import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Projects.module.css';
import { FiGithub, FiExternalLink, FiSearch } from 'react-icons/fi';

const allProjects = [
  {
    id: 1,
    title: 'Smart Resume Analyzer',
    description: 'Developed a smart Resume Analyzer with ATS score generation, resume preview, skill analysis, missing-skill detection, and personalized improvement suggestions. Implemented user authentication and local-storage-based data management.',
    image: '/projects/project1.png',
    tags: ['React.js', 'JavaScript', 'CSS', 'LocalStorage'],
    category: 'Frontend',
    github: 'https://github.com/shivani-1508444',
    demo: 'https://github.com/shivani-1508444'
  },
  {
    id: 2,
    title: 'Simhastha Website',
    description: 'Developed a responsive team project website based on the Ujjain Simhastha Mahakumbh theme, working closely with Muskan Chaurasiya. Built product listing, filtering, and cart functionality.',
    image: '/projects/project2.png',
    tags: ['React.js', 'Bootstrap', 'CSS'],
    category: 'Full Stack',
    github: 'https://github.com/shivani-1508444',
    demo: 'https://github.com/shivani-1508444'
  },
  {
    id: 3,
    title: 'Online Code Compiler',
    description: 'Built a platform for writing and running code with instant output alongside Ritik Sahu. Developed responsive frontend layouts and a user-friendly interface for a seamless coding experience.',
    image: '/projects/project3.jpg',
    tags: ['HTML', 'CSS', 'JavaScript'],
    category: 'Frontend',
    github: 'https://github.com/shivani-1508444',
    demo: 'https://github.com/shivani-1508444'
  }
];


const categories = ['All', 'Full Stack', 'Frontend', 'Backend'];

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
          <p className={styles.subtitle}>A showcase of my recent technical work and personal projects.</p>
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
                    <img src={project.image} alt={project.title} className={styles.image} />
                    <div className={styles.overlay}>
                      <a href={project.github} target="_blank" rel="noreferrer" className={styles.iconBtn} aria-label="GitHub">
                        <FiGithub />
                      </a>
                      <a href={project.demo} target="_blank" rel="noreferrer" className={styles.iconBtn} aria-label="Live Demo">
                        <FiExternalLink />
                      </a>
                    </div>
                  </div>
                  
                  <div className={styles.content}>
                    <div className={styles.cardHeader}>
                      <span className={styles.categoryBadge}>{project.category}</span>
                    </div>
                    <h3 className={styles.projectTitle}>{project.title}</h3>
                    <p className={styles.projectDescription}>{project.description}</p>
                    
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
            <button className={styles.resetBtn} onClick={() => {setSearchQuery(''); setFilter('All');}}>
              Reset Filters
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Projects;
