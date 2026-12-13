import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GitHubCalendar } from 'react-github-calendar';
import styles from './GithubDashboard.module.css';
import { FiGithub, FiStar, FiGitBranch, FiBookOpen } from 'react-icons/fi';
import { GITHUB_USERNAME, fetchGithubPortfolioData } from '../../../services/githubService';

const GithubDashboard = () => {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadGithubData = async () => {
      setLoading(true);
      const { profile: userProfile, repos: userRepos } = await fetchGithubPortfolioData();
      setProfile(userProfile);
      setRepos(userRepos);
      setLoading(false);
    };

    loadGithubData();
  }, []);

  return (
    <section className={styles.dashboard} id="github">
      <div className={styles.container}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className={styles.title}>GitHub <span className="text-gradient">Dashboard</span></h2>
          <p className={styles.subtitle}>Real-time statistics and activity from my GitHub profile.</p>
        </motion.div>

        {loading ? (
          <div className={styles.loadingState}>Loading GitHub data...</div>
        ) : (
          <div className={styles.content}>
            
            {/* Stats Overview */}
            <motion.div 
              className={styles.statsGrid}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className={styles.statCard}>
                <FiBookOpen className={styles.statIcon} />
                <div className={styles.statInfo}>
                  <h3>{profile?.public_repos || 0}</h3>
                  <p>Public Repositories</p>
                </div>
              </div>
              <div className={styles.statCard}>
                <FiStar className={styles.statIcon} />
                <div className={styles.statInfo}>
                  <h3>{repos.reduce((acc, repo) => acc + repo.stargazers_count, 0)}+</h3>
                  <p>Stars Earned</p>
                </div>
              </div>
              <div className={styles.statCard}>
                <FiGithub className={styles.statIcon} />
                <div className={styles.statInfo}>
                  <h3>{profile?.followers || 0}</h3>
                  <p>Followers</p>
                </div>
              </div>
            </motion.div>

            {/* Contribution Graph */}
            <motion.div 
              className={styles.calendarCard}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h3 className={styles.cardTitle}>Contribution Graph</h3>
              <div className={styles.calendarWrapper}>
                <GitHubCalendar 
                  username={GITHUB_USERNAME} 
                  colorScheme="dark"
                  theme={{
                    light: ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'],
                    dark: ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'],
                  }}
                />
              </div>
            </motion.div>

            {/* Recent Repositories */}
            <motion.div 
              className={styles.reposSection}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <h3 className={styles.cardTitle}>Recent Activity & Repositories</h3>
              <div className={styles.reposGrid}>
                {repos.map(repo => (
                  <a href={repo.html_url} target="_blank" rel="noreferrer" key={repo.id} className={styles.repoCard}>
                    <div className={styles.repoHeader}>
                      <FiBookOpen className={styles.repoIcon} />
                      <h4>{repo.name}</h4>
                    </div>
                    <p className={styles.repoDesc}>
                      {repo.description || 'No description available for this repository.'}
                    </p>
                    <div className={styles.repoFooter}>
                      <span className={styles.language}>
                        <span className={styles.langColor} /> {repo.language || 'Markdown'}
                      </span>
                      <div className={styles.repoStats}>
                        <span><FiStar /> {repo.stargazers_count}</span>
                        <span><FiGitBranch /> {repo.forks_count}</span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>

          </div>
        )}
      </div>
    </section>
  );
};

export default GithubDashboard;
