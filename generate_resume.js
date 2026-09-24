import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';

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
       .text('MERN Stack Developer', { align: 'center' });

    doc.moveDown(0.3);
    doc.fillColor(darkColor)
       .fontSize(9.5)
       .text('Nagda, Madhya Pradesh, India  |  7354074656  |  shivanipanchal1508@gmail.com', { align: 'center' });

    doc.moveDown(0.2);
    doc.fillColor(linkColor)
       .fontSize(9.5)
       .text('github.com/shivani-1508444  |  linkedin.com/in/shivani1508', { align: 'center' });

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
         'Motivated MERN Stack Developer skilled in MongoDB, Express.js, React.js, and Node.js, with a strong foundation in HTML, CSS, and JavaScript. Experienced in building responsive, user-friendly web applications using Bootstrap and Tailwind CSS, and passionate about developing full-stack solutions. Currently in the final year of a B.Tech in Computer Science, with a strong passion for learning new technologies and applying technical knowledge to real-world projects.',
         { align: 'justify', lineGap: 2.5 }
       );

    // Technical Skills
    sectionHeader('TECHNICAL SKILLS');
    const skills = [
      { label: 'Languages & Core: ', val: 'HTML5, CSS3, JavaScript' },
      { label: 'Frontend: ', val: 'React.js, Bootstrap, Tailwind CSS, Responsive Web Design' },
      { label: 'Backend: ', val: 'Node.js, Express.js, REST APIs, JWT Authentication, Socket.IO' },
      { label: 'Database: ', val: 'MongoDB' },
      { label: 'Tools: ', val: 'Git & GitHub, VS Code' },
      { label: 'Soft Skills: ', val: 'Problem Solving, Team Collaboration, Communication Skills, Adaptability, Quick Learning' }
    ];

    skills.forEach(s => {
      doc.fillColor(darkColor).font('Helvetica-Bold').fontSize(9.5).text(s.label, { continued: true });
      doc.font('Helvetica').text(s.val, { lineGap: 2 });
    });

    // Projects
    sectionHeader('PROJECTS');

    // Project 1
    doc.fillColor(darkColor).font('Helvetica-Bold').fontSize(10.5).text('RailSmart – AI-Powered Train Booking System');
    doc.font('Helvetica-Oblique').fontSize(9).fillColor(grayColor)
       .text('Tech Stack: MERN (MongoDB, Express.js, React.js, Node.js), JWT, REST APIs, Socket.IO');
    doc.font('Helvetica').fontSize(9).fillColor(linkColor)
       .text('GitHub: github.com/shivani-1508444/RailSmart-AI-Railway-System  |  Live: rail-smart-ai-railway-system.vercel.app');
    
    doc.fillColor(darkColor).fontSize(9).font('Helvetica');
    const p1Bullets = [
      'Built an IRCTC-style railway booking platform with 9 pages and 11 database models covering search, booking, PNR, live status, and dashboard modules.',
      'Added 11+ AI-powered features including an AI RailBot assistant and waitlist prediction on top of the core booking system.',
      'Implemented JWT authentication, MongoDB data storage, REST APIs, and Socket.IO for secure, real-time application functionality.'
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
       .text('GitHub: github.com/shivani-1508444/smart-resume-analyzer');
    
    doc.fillColor(darkColor).fontSize(9).font('Helvetica');
    const p2Bullets = [
      'Developed a 4-page smart Resume Analyzer with ATS score generation, resume preview, skill analysis, missing-skill detection, and personalized improvement suggestions.',
      'Implemented user authentication and local-storage-based data management using React.js.'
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
      'Developed a 10-page responsive e-commerce website based on the Ujjain Simhastha Mahakumbh theme.',
      'Built product listing, filtering, and cart functionality.'
    ];
    p3Bullets.forEach(b => {
      doc.text(`•  ${b}`, { indent: 10, lineGap: 1.5 });
    });

    doc.moveDown(0.3);

    // Project 4
    doc.fillColor(darkColor).font('Helvetica-Bold').fontSize(10.5).text('Online Code Compiler (Duo Project)');
    doc.font('Helvetica-Oblique').fontSize(9).fillColor(grayColor)
       .text('Tech Stack: HTML, CSS, JavaScript, Python, Dart');
    doc.font('Helvetica').fontSize(9).fillColor(linkColor)
       .text('GitHub: github.com/shivani-1508444/code-complier');
    
    doc.fillColor(darkColor).fontSize(9).font('Helvetica');
    const p4Bullets = [
      'Built a multi-language platform (HTML, CSS, JavaScript, Python, Dart) for writing and running code with instant output.',
      'Integrated Image-to-Text OCR and Voice-to-Text conversion with a responsive, user-friendly interface.'
    ];
    p4Bullets.forEach(b => {
      doc.text(`•  ${b}`, { indent: 10, lineGap: 1.5 });
    });

    // Education
    sectionHeader('EDUCATION');
    doc.fillColor(darkColor).font('Helvetica-Bold').fontSize(10).text('B.Tech in Computer Science (Pursuing)');
    doc.font('Helvetica-Oblique').fontSize(9).fillColor(grayColor)
       .text('Shri Guru Sandipani Institute of Science & Technology, Ujjain (RGPV University) | 2023 – Present');
    
    doc.moveDown(0.2);
    doc.fillColor(darkColor).font('Helvetica-Bold').fontSize(10).text('12th Grade — 76.6%');
    doc.font('Helvetica-Oblique').fontSize(9).fillColor(grayColor)
       .text('Adarsh Higher Secondary School, Nagda (MP Board) | 2023');

    // Certification
    sectionHeader('CERTIFICATION');
    doc.fillColor(darkColor).font('Helvetica').fontSize(9.5)
       .text('Frontend Developer — Issued by Skilledu.in (Certificate No: SU0525FA044)');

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
