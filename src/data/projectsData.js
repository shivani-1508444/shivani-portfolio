export const PROJECT_CATEGORIES = ['All', 'Full Stack', 'Frontend'];

export const PROJECTS = [
  {
    id: 1,
    title: 'RailSmart – AI-Powered Train Booking System',
    subtitle: 'Full Stack Project',
    description: 'IRCTC-style full-stack railway booking platform with 9 pages and 11 database models covering train search, booking, PNR, live status, and dashboard modules.',
    features: [
      '9 pages & 11 database models for train search, booking, PNR, live status, and dashboards',
      '11+ AI-powered features, including an AI RailBot assistant and waitlist prediction',
      'JWT authentication, REST APIs & Socket.IO with MongoDB Atlas, deployed on Vercel & Render',
    ],
    image: '/images/projects/railsmart.png',
    tags: ['MongoDB Atlas', 'Express.js', 'React.js', 'Node.js', 'JWT', 'REST APIs', 'Socket.IO'],
    category: 'Full Stack',
    github: 'https://github.com/shivani-1508444/RailSmart-AI-Railway-System',
    demo: 'https://rail-smart-ai-railway-system.vercel.app/',
    backend: 'https://railsmart-ai-railway-system.onrender.com',
  },
  {
    id: 2,
    title: 'Smart Resume Analyzer',
    subtitle: 'React.js Project',
    description: 'React.js-based four-page ATS-style resume analysis application that generates ATS scores, previews resumes, analyzes skills, identifies missing skills, and suggests improvements.',
    features: [
      'Generates ATS scores, previews resumes, and performs skill & missing-skill analysis',
      'Provides actionable improvement suggestions for uploaded/entered resume content',
      'User authentication and LocalStorage-based data management in React.js',
    ],
    image: '/images/projects/project1.png',
    tags: ['React.js', 'JavaScript', 'CSS', 'LocalStorage'],
    category: 'Frontend',
    github: 'https://github.com/shivani-1508444/smart-resume-analyzer',
    demo: 'https://smart-resume-analyzer-gules.vercel.app',
  },
  {
    id: 3,
    title: 'Simhastha Website',
    subtitle: 'Team Project',
    description: 'A 10-page responsive website themed around the Ujjain Simhastha Mahakumbh, developed as part of a team project with product listing, filtering, and cart functionality.',
    features: [
      'Developed a 10-page responsive website themed around Ujjain Simhastha Mahakumbh',
      'Implemented product listing, filtering, and cart functionality',
      'Built responsive layouts with React.js, Bootstrap, and CSS',
    ],
    image: '/images/projects/project2.png',
    tags: ['React.js', 'Bootstrap', 'CSS'],
    category: 'Frontend',
    github: 'https://github.com/shivani-1508444/simhastha-website',
    demo: 'https://singhasth2028.vercel.app',
  },
];
