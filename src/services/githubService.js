import axios from 'axios';

export const GITHUB_USERNAME = 'shivani-1508444';

const FALLBACK_PROFILE = {
  public_repos: 3,
  followers: 10,
  following: 5,
  avatar_url: '/images/profile/profile.jpg',
  login: GITHUB_USERNAME,
};

const FALLBACK_REPOS = [
  {
    id: 1,
    name: 'RailSmart-AI-Railway-System',
    description: 'IRCTC-style AI-powered railway booking platform with 9 pages, 11 DB models & Socket.IO',
    stargazers_count: 5,
    forks_count: 2,
    language: 'JavaScript',
    html_url: 'https://github.com/shivani-1508444/RailSmart-AI-Railway-System',
  },
  {
    id: 2,
    name: 'smart-resume-analyzer',
    description: 'React.js web app for ATS-style resume analysis, skill gap detection & improvement suggestions.',
    stargazers_count: 4,
    forks_count: 1,
    language: 'JavaScript',
    html_url: 'https://github.com/shivani-1508444/smart-resume-analyzer',
  },
  {
    id: 3,
    name: 'simhastha-website',
    description: '10-page responsive website themed around Ujjain Simhastha Mahakumbh with product listing, filtering & cart.',
    stargazers_count: 3,
    forks_count: 1,
    language: 'JavaScript',
    html_url: 'https://github.com/shivani-1508444/simhastha-website',
  },
];

/**
 * Fetches GitHub user profile and recently updated repositories, falling back to static data on failure.
 */
export const fetchGithubPortfolioData = async (username = GITHUB_USERNAME) => {
  try {
    const [profileRes, reposRes] = await Promise.all([
      axios.get(`https://api.github.com/users/${username}`),
      axios.get(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`),
    ]);
    return {
      profile: profileRes.data,
      repos: reposRes.data,
    };
  } catch (err) {
    console.error('Error fetching GitHub data:', err);
    return {
      profile: FALLBACK_PROFILE,
      repos: FALLBACK_REPOS,
    };
  }
};
