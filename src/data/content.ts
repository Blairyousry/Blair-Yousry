export const ABOUT = [
 'I am Blair Yousry, a Mathematics Education student at Alexandria University with a strong passion for technology and continuous learning. I am currently enrolled in the Digital Egypt Pioneers Initiative (Software Testing track), building practical skills in software testing fundamentals, test design, and tools like Selenium, Postman, and Java.',
  'Through self-learning, I have gained experience in Python, web development, digital marketing, and Microsoft Excel, while developing strong analytical and problem-solving abilities. With a solid foundation in logic and mathematics and a proactive mindset, I approach every task with curiosity and care.',
  'I aim to grow as a software quality assurance professional and contribute effectively to tech-driven projects. I am open to learning opportunities, internships, and roles in software testing and QA.',
];
export const CHIPS = ['Front-end', 'Testing', 'Problem solving', 'Continuous learning'];
export const MARQUEE = ['Blair Yousry', 'Front-end', 'Junior Web Developer', 'Alexandria', 'React', 'Testing'];
export const NAV = ['Home', 'About', 'Skills', 'Education', 'Certificates', 'Projects', 'Contact'];

export type Skill = { name: string; logo?: string; icon?: string; tint?: string };
export const SKILLS: { group: string; items: Skill[] }[] = [
  { group: 'Front-end', items: [{ name: 'HTML', logo: 'html5' }, { name: 'CSS', logo: 'css3' }, { name: 'JavaScript', logo: 'javascript' }, { name: 'React', logo: 'react' }, { name: 'Responsive design', icon: 'responsive' }] },
  { group: 'Soft skills', items: [
    { name: 'Problem Solving', icon: 'bulb', tint: '#e8a13a' },
    { name: 'Team Collaboration', icon: 'users', tint: '#8b7fd4' },
    { name: 'Time Management', icon: 'clock', tint: '#3fae7a' },
    { name: 'Continuous Learning', icon: 'trend', tint: '#e58a2e' },
    { name: 'Public Speaking', icon: 'mic', tint: '#d95f5f' },
    { name: 'Project Management', icon: 'tasks', tint: '#5b8def' },
  ] },
  { group: 'Working with AI', items: [{ name: 'AI-assisted coding', icon: 'spark' }, { name: 'Code review', icon: 'code' }, { name: 'Prompting for UI', icon: 'prompt' }] },
  { group: 'Quality', items: [{ name: 'Manual testing', icon: 'check' }, { name: 'Bug reports', icon: 'bug' }, { name: 'Cross-device checks', icon: 'devices' }] },
  { group: 'Other', items: [{ name: 'Product photography', icon: 'camera' }, { name: 'Video editing', icon: 'video' }, { name: 'Social media content', icon: 'chat' }] },
];

// Text below is carried over from Blair's old site at his request.
export const EDUCATION = {
  university: {
    title: 'University of Alexandria',
    sub: 'Faculty of Education, Mathematics Department',
    when: 'Expected Graduation: 2028',
    focusTitle: 'Academic Focus',
    focus: 'Specializing in Mathematics Education with a strong emphasis on educational technology and innovative teaching methodologies. Developing expertise in curriculum design and digital learning platforms.',
  },
  depi: {
    title: 'Digital Egypt Pioneers Initiative',
    text: "Active participant in Egypt's national initiative to develop digital skills and promote technology innovation. Engaging in advanced training programs focused on software development, artificial intelligence, and digital transformation.",
    tags: ['Software Development', 'Software Tester', 'Digital Transformation'],
  },
};

export const CERT: [string, string][] = [
  ['Getting Started with Microsoft Excel', 'Coursera | Jan 2025'],
  ['ICDL', 'Edraak | Jan 2025'],
  ['Web Design', 'freeCodeCamp | Mar 2025'],
  ['Fundamentals of Digital Marketing', 'Google | Mar 2025'],
  ['Effective Leadership', 'HP LIFE | Mar 2025'],
  ['Python Programming Basics', 'MaharaTech (ITI Mooca) | Jul 2025'],
  ['Java Programming', 'Self-study | Jul 2025'],
];

export const PROJECTS: { tag: string; title: string; text: string; points: string[]; link?: string }[] = [
  { tag: 'Personal project, front-end', title: 'LinkO Tech, laptop store', text: 'Store site for a used-laptop brand. Catalogue of 21 devices, a 7-way filter panel, an interactive 3D logo, and Order buttons that open WhatsApp.', points: ['Responsive, tested at phone width', 'Filters combine with a live device count', '3D logo built with CSS only'], link: 'https://linko-tech.vercel.app/' },
  { tag: 'Team project, 4 months', title: 'Tourism company website and admin dashboard', text: 'Customer website and an admin dashboard that gives staff control of the site content. React front-end in a team of two.', points: ['Much of the code was AI-assisted; I reviewed, tested and fixed it', 'Company details are private'] },
];
