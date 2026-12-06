import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';
import process from 'node:process';

function buildPDF(outputPath) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: 'A4',
      margin: 40
    });

    const stream = fs.createWriteStream(outputPath);
    doc.pipe(stream);

    const primaryColor = '#1e3a8a';
    const darkColor = '#1f2937';
    const grayColor = '#4b5563';
    const linkColor = '#2563eb';

    // Header
    doc.fillColor(primaryColor)
       .fontSize(22)
       .font('Helvetica-Bold')
       .text('SHIVANI PANCHAL', { align: 'center' });

    doc.moveDown(0.2);
    doc.fillColor(grayColor)
       .fontSize(12)
       .font('Helvetica')
      .text('MERN STACK DEVELOPER | FULL STACK DEVELOPER', { align: 'center' });

    doc.moveDown(0.3);
    doc.fillColor(darkColor)
       .fontSize(9.5)
       .text('Nagda, Madhya Pradesh, India  |  7354074656  |  shivanipanchal1508@gmail.com', { align: 'center' });

    doc.moveDown(0.2);
    doc.fillColor(linkColor)
       .fontSize(9.5)
      .text('GitHub: github.com/shivani-1508444  |  LinkedIn: linkedin.com/in/shivani1508  |  Portfolio: shivani-panchal-portfolio.vercel.app', { align: 'center' });

    doc.moveDown(0.5);

    // Helper for section headers
    function sectionHeader(title) {
      doc.moveDown(0.4);
      doc.fillColor(primaryColor)
         .fontSize(11)
         .font('Helvetica-Bold')
         .text(title.toUpperCase());
      
      const y = doc.y + 2;
      doc.moveTo(40, y)
         .lineTo(555, y)
         .strokeColor('#cbd5e1')
         .lineWidth(0.8)
         .stroke();
      
      doc.y = y + 5;
    }

    // Professional Summary
    sectionHeader('PROFESSIONAL SUMMARY');
    doc.fillColor(darkColor)
       .fontSize(9.5)
       .font('Helvetica')
       .text(
         'MERN Stack Developer and current MERN Stack Intern at GeekTheory with hands-on experience building full-stack web applications using MongoDB, Express.js, React.js, and Node.js. Experienced in developing responsive user interfaces, RESTful APIs, JWT-based authentication, and real-time features using Socket.IO. Familiar with API testing using Postman, version control with Git and GitHub, and deployment on Vercel and Render. Final-year B.Tech Computer Science student with three deployed projects, seeking a Full Stack Developer or MERN Stack Developer role.',
         { align: 'justify', lineGap: 2.5 }
       );

    // Technical Skills
    sectionHeader('TECHNICAL SKILLS');
    const skills = [
      { label: 'Programming Languages: ', val: 'JavaScript (ES6+), HTML5, CSS3' },
      { label: 'Frontend: ', val: 'React.js, Tailwind CSS, Bootstrap, Responsive Web Design, Component-Based UI' },
      { label: 'Backend: ', val: 'Node.js, Express.js, RESTful APIs, API Integration, JWT Authentication, Socket.IO (WebSockets)' },
      { label: 'Database: ', val: 'MongoDB, MongoDB Atlas, NoSQL, Data Modeling' },
      { label: 'Tools and Platforms: ', val: 'Git, GitHub, VS Code, Postman (API Testing), Vercel, Render' },
      { label: 'Core Concepts: ', val: 'Full-Stack Development, CRUD Operations, Authentication, Real-Time Communication, Version Control, Deployment' }
    ];

    skills.forEach(s => {
      doc.fillColor(darkColor).font('Helvetica-Bold').fontSize(9.5).text(s.label, { continued: true });
      doc.font('Helvetica').text(s.val, { lineGap: 2 });
    });

      // Professional Experience
      sectionHeader('PROFESSIONAL EXPERIENCE');
      doc.fillColor(darkColor).font('Helvetica-Bold').fontSize(10.5).text('MERN Stack Intern | GeekTheory, Ujjain (In-office)');
      doc.font('Helvetica-Oblique').fontSize(9).fillColor(grayColor).text('Oct 2026 – Present');
      doc.fillColor(darkColor).fontSize(9).font('Helvetica');
      const experienceBullets = [
         'Develop responsive web interfaces using React.js while contributing to full-stack development tasks.',
         'Build Node.js and Express.js REST APIs, integrating MongoDB with the React frontend.',
         'Developed a real-time MERN notification dashboard with an admin panel for broadcasting notifications, a live log stream, and toast alerts.',
         'Developed a RESTful API for notification history logs and persisted notification data in MongoDB.',
         'Collaborate with team members using Git and GitHub and follow coding best practices.'
      ];
      experienceBullets.forEach(b => {
         doc.text(`•  ${b}`, { indent: 10, lineGap: 1.5 });
      });

      // Projects
    sectionHeader('PROJECTS');

    // Project 1
    doc.fillColor(darkColor).font('Helvetica-Bold').fontSize(10.5).text('RailSmart – AI-Powered Train Booking System');
    doc.font('Helvetica-Oblique').fontSize(9).fillColor(grayColor)
      .text('Tech Stack: MongoDB Atlas, Express.js, React.js, Node.js, JWT, REST APIs, Socket.IO');
    doc.font('Helvetica').fontSize(9).fillColor(linkColor)
      .text('GitHub: github.com/shivani-1508444/RailSmart-AI-Railway-System  |  Live: rail-smart-ai-railway-system.vercel.app  |  Backend: railsmart-ai-railway-system.onrender.com');
    
    doc.fillColor(darkColor).fontSize(9).font('Helvetica');
    const p1Bullets = [
      'Built an IRCTC-style railway booking platform with 9 pages and 11 database models covering train search, booking, PNR, live status, and dashboard modules.',
      'Implemented 11+ AI-powered features, including an AI RailBot assistant and waitlist prediction.',
      'Implemented JWT authentication, REST APIs, and Socket.IO, with data stored in MongoDB Atlas.',
      'Integrated frontend and backend services through REST APIs, tested endpoints using Postman, and deployed the frontend on Vercel and backend on Render.'
    ];
    p1Bullets.forEach(b => {
      doc.text(`•  ${b}`, { indent: 10, lineGap: 1.5 });
    });

    doc.moveDown(0.3);

    // Project 2
    doc.fillColor(darkColor).font('Helvetica-Bold').fontSize(10.5).text('Smart Resume Analyzer');
    doc.font('Helvetica-Oblique').fontSize(9).fillColor(grayColor)
       .text('Tech Stack: React.js, JavaScript, CSS, LocalStorage');
    doc.font('Helvetica').fontSize(9).fillColor(linkColor)
      .text('GitHub: github.com/shivani-1508444/smart-resume-analyzer  |  Live: smart-resume-analyzer-gules.vercel.app');
    
    doc.fillColor(darkColor).fontSize(9).font('Helvetica');
    const p2Bullets = [
      'Built a four-page resume analyzer that generates ATS scores, previews resumes, analyzes skills, identifies missing skills, and suggests improvements.',
      'Implemented user authentication and LocalStorage-based data management using React.js.'
    ];
    p2Bullets.forEach(b => {
      doc.text(`•  ${b}`, { indent: 10, lineGap: 1.5 });
    });

    doc.moveDown(0.3);

    // Project 3
    doc.fillColor(darkColor).font('Helvetica-Bold').fontSize(10.5).text('Simhastha Website (Team Project)');
    doc.font('Helvetica-Oblique').fontSize(9).fillColor(grayColor)
       .text('Tech Stack: React.js, Bootstrap, CSS');
    doc.font('Helvetica').fontSize(9).fillColor(linkColor)
       .text('GitHub: github.com/shivani-1508444/simhastha-website  |  Live: singhasth2028.vercel.app');
    
    doc.fillColor(darkColor).fontSize(9).font('Helvetica');
    const p3Bullets = [
      'Developed a 10-page responsive website themed around the Ujjain Simhastha Mahakumbh as part of a team project.',
      'Implemented product listing, filtering, and cart functionality.'
    ];
    p3Bullets.forEach(b => {
      doc.text(`•  ${b}`, { indent: 10, lineGap: 1.5 });
    });

    doc.moveDown(0.3);

    // Education
    sectionHeader('EDUCATION');
    doc.fillColor(darkColor).font('Helvetica-Bold').fontSize(10).text('Bachelor of Technology (B.Tech), Computer Science | 2023 – Present (4th Year)');
    doc.font('Helvetica-Oblique').fontSize(9).fillColor(grayColor)
       .text('Shri Guru Sandipani Institute of Science & Technology, Ujjain (RGPV University)');
    doc.font('Helvetica').fontSize(9).fillColor(darkColor)
       .text('CGPA: 7.17/10 (average of 6 semesters) | SGPA: Sem 1 – 7.19, Sem 2 – 6.46, Sem 3 – 7.25, Sem 4 – 7.71, Sem 5 – 6.54, Sem 6 – 7.86');
    
    doc.moveDown(0.2);
    doc.fillColor(darkColor).font('Helvetica-Bold').fontSize(10).text('12th Grade — 76.6%');
    doc.font('Helvetica-Oblique').fontSize(9).fillColor(grayColor)
       .text('Adarsh Higher Secondary School, Nagda (MP Board) | 2023');

    // Certifications
    sectionHeader('CERTIFICATIONS');
    doc.fillColor(darkColor).font('Helvetica').fontSize(9.5)
       .text('Frontend Developer – Skilledu.in (Certificate No: SU0525FA044)');
    doc.text('MERN Stack – Skilledu.in (Certificate No: SU1124ND044)');

    // Languages
    sectionHeader('LANGUAGES');
    doc.fillColor(darkColor).font('Helvetica').fontSize(9.5)
       .text('Hindi, English');

    doc.end();

    stream.on('finish', () => resolve());
    stream.on('error', (err) => reject(err));
  });
}

async function main() {
  const publicPath = path.resolve('public/profilo/resume.pdf');
  const distPath = path.resolve('dist/profilo/resume.pdf');

  fs.mkdirSync(path.dirname(publicPath), { recursive: true });
  fs.mkdirSync(path.dirname(distPath), { recursive: true });

  await buildPDF(publicPath);
  console.log('Successfully generated public/profilo/resume.pdf');

  await buildPDF(distPath);
  console.log('Successfully generated dist/profilo/resume.pdf');
}

main().catch(err => {
  console.error('Error building PDF:', err);
  process.exit(1);
});
