import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { GitHubCalendar } from 'react-github-calendar';
import styles from './GithubDashboard.module.css';
import { FiGithub, FiStar, FiGitBranch, FiBookOpen } from 'react-icons/fi';

const GITHUB_USERNAME = 'shivani-1508444';

const GithubDashboard = () => {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchGithubData = async () => {
      try {
        setLoading(true);
        // Fetch Profile
        const profileRes = await axios.get(`https://api.github.com/users/${GITHUB_USERNAME}`);
        setProfile(profileRes.data);

        // Fetch Repos
        const reposRes = await axios.get(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`
        );
        setRepos(reposRes.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching GitHub data:", err);
        setError("Unable to load GitHub data. Please check the username or API rate limits.");
        // Fallback dummy data for demo purposes if API fails
        setProfile({
          public_repos: 4,
          followers: 10,
          following: 5,
          avatar_url: '/profilo/profile.jpg',
          login: GITHUB_USERNAME
        });
        setRepos([
          { id: 1, name: 'RailSmart-AI-Railway-System', description: 'IRCTC-style AI-powered railway booking platform with 9 pages, 11 DB models & Socket.IO', stargazers_count: 5, forks_count: 2, language: 'JavaScript', html_url: 'https://github.com/shivani-1508444/RailSmart-AI-Railway-System' },
          { id: 2, name: 'smart-resume-analyzer', description: 'Smart Resume Analyzer with ATS score calculation, skill analysis & improvement advice.', stargazers_count: 4, forks_count: 1, language: 'JavaScript', html_url: 'https://github.com/shivani-1508444/smart-resume-analyzer' },
          { id: 3, name: 'simhastha-website', description: '10-page responsive e-commerce web platform themed around Ujjain Simhastha Mahakumbh.', stargazers_count: 3, forks_count: 1, language: 'JavaScript', html_url: 'https://github.com/shivani-1508444/simhastha-website' },
          { id: 4, name: 'code-complier', description: 'Multi-language code compilation platform with instant output, OCR & Voice-to-Text.', stargazers_count: 2, forks_count: 1, language: 'JavaScript', html_url: 'https://github.com/shivani-1508444/code-complier' }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchGithubData();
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
