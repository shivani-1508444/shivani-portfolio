import fs from 'fs';
import path from 'path';

const components = [
  { path: 'src/components/layout/Navbar', name: 'Navbar' },
  { path: 'src/components/layout/Footer', name: 'Footer' },
  { path: 'src/components/ui/Loader', name: 'Loader' },
  { path: 'src/components/ui/CustomCursor', name: 'CustomCursor' },
  { path: 'src/components/sections/Hero', name: 'Hero' },
  { path: 'src/components/sections/About', name: 'About' },
  { path: 'src/components/sections/TechStack', name: 'TechStack' },
  { path: 'src/components/sections/Projects', name: 'Projects' },
  { path: 'src/components/sections/BackendShowcase', name: 'BackendShowcase' },
  { path: 'src/components/sections/Experience', name: 'Experience' },
  { path: 'src/components/sections/GithubDashboard', name: 'GithubDashboard' },
  { path: 'src/components/sections/Certifications', name: 'Certifications' },
  { path: 'src/components/sections/Services', name: 'Services' },
  { path: 'src/components/sections/Testimonials', name: 'Testimonials' },
  { path: 'src/components/sections/Contact', name: 'Contact' }
];

components.forEach(comp => {
  const dirPath = path.resolve(comp.path);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }

  const jsxFile = path.join(dirPath, `${comp.name}.jsx`);
  const cssFile = path.join(dirPath, `${comp.name}.module.css`);

  if (!fs.existsSync(jsxFile)) {
    fs.writeFileSync(jsxFile, `import React from 'react';
import styles from './${comp.name}.module.css';

const ${comp.name} = () => {
  return (
    <section className={styles.container} id="${comp.name.toLowerCase()}">
      <h2>${comp.name}</h2>
    </section>
  );
};

export default ${comp.name};
`);
  }

  if (!fs.existsSync(cssFile)) {
    fs.writeFileSync(cssFile, `.container {
  padding: 4rem 2rem;
  width: 100%;
}
`);
  }
});

console.log('Components scaffolded successfully.');
