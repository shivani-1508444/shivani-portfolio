import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Projects.module.css';
import { FiGithub, FiExternalLink, FiSearch, FiCheckCircle, FiServer } from 'react-icons/fi';
import { PROJECTS, PROJECT_CATEGORIES } from '../../../data/projectsData';

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const query = searchQuery.trim().toLowerCase();
  const filteredProjects = PROJECTS.filter((project) =>
    (filter === 'All' || project.category === filter) &&
    (!query ||
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
      project.tags.some((tag) => tag.toLowerCase().includes(query)))
  );

  return (
    <section className={styles.projects} id="projects">
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <span className={styles.sectionEyebrow}>Portfolio</span>
          <h2 className={styles.title}>
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className={styles.subtitle}>
            Deployed full-stack and React.js applications built with the MERN stack.
          </p>
        </motion.div>

        <div className={styles.controls}>
          <div className={styles.filters} role="tablist" aria-label="Project categories">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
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
              aria-label="Search projects"
            />
          </div>
        </div>

        <motion.div layout className={styles.grid}>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                key={project.id}
                className={styles.card}
              >
                <div className={styles.imageWrapper}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className={styles.image}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/600x400';
                    }}
                  />
                </div>

                <div className={styles.content}>
                  <div className={styles.cardHeader}>
                    <span className={styles.categoryBadge}>{project.category}</span>
                    <span className={styles.subtitleBadge}>{project.subtitle}</span>
                  </div>

                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <p className={styles.projectDescription}>{project.description}</p>

                  {project.features && (
                    <ul className={styles.featureList}>
                      {project.features.map((feat, idx) => (
                        <li key={idx}>
                          <FiCheckCircle className={styles.featureIcon} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className={styles.tags}>
                    {project.tags.map((tag) => (
                      <span key={tag} className={styles.tag}>{tag}</span>
                    ))}
                  </div>

                  <div className={styles.cardActions}>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className={styles.primaryAction}
                      >
                        <FiExternalLink /> Live Demo
                      </a>
                    )}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.secondaryAction}
                    >
                      <FiGithub /> GitHub
                    </a>
                    {project.backend && (
                      <a
                        href={project.backend}
                        target="_blank"
                        rel="noreferrer"
                        className={styles.secondaryAction}
                      >
                        <FiServer /> API
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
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
            <button
              type="button"
              className={styles.resetBtn}
              onClick={() => {
                setSearchQuery('');
                setFilter('All');
              }}
            >
              Reset Filters
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Projects;
