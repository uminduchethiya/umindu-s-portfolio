import profileImage from '../assets/img/profile-umindu.jpg';
import sterlingPayrollImg from '../assets/img/steringbpo.png';
import valhallaImg from '../assets/img/valhallaperformace.png';
import simpleEnglishImg from '../assets/img/simpleenglish.png';
import ventureBridgeImg from '../assets/img/venturebridgee.png';
import popPizzaImg from '../assets/img/poppizza.png';

export const siteMeta = {
  name: 'Umindu Chethiya',
  title: 'Software Engineer | Full-Stack Developer',
  tagline:
    'Building scalable applications, secure APIs and reliable enterprise software solutions.',
  email: 'uminduchethiya@gmail.com',
  phone: '+94 77 293 3146',
  location: 'Galle, Sri Lanka',
  linkedin: 'https://www.linkedin.com/in/uminduchethiya',
  github: 'https://github.com/uminduchethiya',
  cvPath: '/Umindu_Chethiya_CV.pdf',
  profileImage,
};

export const aboutContent = {
  paragraphs: [
    'Software Engineer with approximately three years of commercial experience building enterprise web and mobile applications, with a strong focus on backend engineering in PHP and Laravel.',
    'I design RESTful APIs, role-based access control, automated workflows and relational database structures using MVC, layered and service–repository architectures. I collaborate with QA engineers and cross-functional teams in Agile environments to deliver secure, maintainable software.',
  ],
  highlights: [
    '~3 years commercial software development',
    'BEng (Hons) in Software Engineering',
    'Enterprise web & mobile applications',
    'RESTful APIs & system integrations',
    'Database design & software architecture',
  ],
};

export const experience = [
  {
    company: 'WebAppClouds LLC',
    role: 'Associate Software Engineer',
    period: 'December 2025 – Present',
    summary:
      'Develop and maintain enterprise Laravel/MySQL platforms including CrewPanel EMS and the Inventory Management System.',
    responsibilities: [
      'Build RESTful APIs secured with Laravel Passport (OAuth 2.0) for mobile and cross-system integrations.',
      'Implement RBAC and department-level access control with Spatie Laravel Permission and custom middleware.',
      'Automate business processes with queues, jobs, task scheduling and Laravel Notifications.',
      'Enforce data integrity with Form Request validation and service-layer logic; integrate IMS with CRM.',
      'Debug production issues, optimize queries and ship enhancements with QA and cross-functional teams.',
    ],
  },
  {
    company: 'Sterling BPO Solutions',
    role: 'Associate Software Engineer',
    period: 'May 2024 – March 2025',
    summary:
      'Delivered logistics mobile and manufacturing web solutions in an Agile team.',
    responsibilities: [
      'Developed and maintained the Brownways Australia logistics mobile app (React Native, Laravel, MySQL).',
      'Built and maintained the Wilson Transformer Company manufacturing management web application (Node.js, React).',
      'Applied layered architecture to keep modules separate and code maintainable.',
      'Collaborated using Bitbucket and Trello within cross-functional delivery cycles.',
    ],
  },
  {
    company: 'Sterling BPO Solutions',
    role: 'Intern Software Engineer',
    period: 'October 2023 – April 2024',
    summary:
      'Built payroll and gym management platforms as part of the engineering team.',
    responsibilities: [
      'Developed the Sterling BPO Payroll System and Valhalla Performance gym platform (.NET, Laravel, React, MySQL).',
      'Applied MVC architecture, version control with GitHub, and developer testing practices.',
    ],
  },
];

export const projects = [
  {
    id: 'crewpanel',
    name: 'CrewPanel – Employee Management System (EMS)',
    company: 'WebAppClouds LLC',
    featured: true,
    description:
      'Enterprise HR management platform designed to streamline employee management and organizational workflows.',
    role: 'Associate Software Engineer — backend services, APIs, RBAC and database design.',
    highlights: [
      'Employee, attendance and leave management',
      'Recruitment and interview scheduling',
      'Performance appraisal workflows',
      'RBAC with department-level restrictions',
      'RESTful APIs for mobile integration',
      'Scheduled tasks, queues and notifications',
    ],
    technologies: [
      'Laravel',
      'PHP',
      'MySQL',
      'JavaScript',
      'jQuery',
      'Laravel Passport',
      'Spatie Permission',
      'Yajra DataTables',
    ],
    image: null,
    link: null,
  },
  {
    id: 'ims',
    name: 'IMS – Inventory Management System',
    company: 'WebAppClouds LLC',
    featured: true,
    description:
      'Enterprise inventory platform for stock operations, reporting and CRM-aligned business workflows.',
    role: 'Full-stack development — modules, APIs, scheduled jobs and production support.',
    highlights: [
      'Inventory and stock management',
      'IMS–CRM REST integration',
      'Service-layer data exchange',
      'Validation rules and database reports',
      'Live system maintenance with QA teams',
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'jQuery', 'Blade'],
    image: null,
    link: null,
  },
  {
    id: 'payroll',
    name: 'Sterling BPO Payroll System',
    company: 'Sterling BPO Solutions',
    featured: false,
    description:
      'Payroll processing backend from attendance data, including payslips, salary history, leave calculations and statutory deductions.',
    role: 'Intern / Associate Engineer — backend modules and payroll logic.',
    highlights: [
      'Attendance-to-payroll processing',
      'Payslips and salary history',
      'Leave and statutory deductions',
    ],
    technologies: ['Laravel', 'MySQL', 'Tailwind CSS', 'JavaScript'],
    image: sterlingPayrollImg,
    link: null,
  },
  {
    id: 'wilson',
    name: 'Wilson Transformer Company – Manufacturing Management',
    company: 'Sterling BPO Solutions',
    featured: false,
    description:
      'Web application supporting manufacturing operations and business workflows for Wilson Transformer Company.',
    role: 'Associate Software Engineer — React frontend and Node.js backend features.',
    highlights: [
      'Manufacturing workflow support',
      'Layered modular architecture',
      'Cross-team Agile delivery',
    ],
    technologies: ['Node.js', 'React', 'MySQL'],
    image: null,
    link: null,
  },
  {
    id: 'brownways',
    name: 'Brownways Australia – Logistics Mobile Application',
    company: 'Sterling BPO Solutions',
    featured: false,
    description:
      'Mobile logistics application for field operations, backed by Laravel APIs and MySQL.',
    role: 'Associate Software Engineer — mobile app and API integration.',
    highlights: [
      'React Native mobile client',
      'Laravel REST API backend',
      'Operational logistics workflows',
    ],
    technologies: ['React Native', 'Laravel', 'MySQL'],
    image: null,
    link: null,
  },
  {
    id: 'lms',
    name: 'Student Learning Management System',
    company: 'INSAASH Pvt. Ltd. (Freelance)',
    featured: false,
    description:
      'Student LMS platforms for assignments, assessments, live sessions, payments and content delivery.',
    role: 'Full-stack developer — features across web stack and integrations.',
    highlights: [
      'Assignments and live learning sessions',
      'Grading and video content delivery',
      'Payment flows and notifications',
    ],
    technologies: ['Laravel', 'React', 'MySQL', 'JavaScript'],
    image: simpleEnglishImg,
    link: 'https://students.simpleenglish.lk/',
    secondaryLink: {
      label: 'MathsOnline',
      url: 'https://students.mathsonline.lk/student/login',
    },
  },
  {
    id: 'valhalla',
    name: 'Valhalla Performance – Gym Management Platform',
    company: 'Sterling BPO Solutions',
    featured: false,
    description:
      'Gym management platform for schedules, progress tracking and client engagement.',
    role: 'Intern Software Engineer — .NET, Laravel and React implementation.',
    highlights: [
      'Workout schedules and progress tracking',
      'Client engagement features',
      'MVC-based codebase',
    ],
    technologies: ['.NET', 'Laravel', 'React', 'MySQL'],
    image: valhallaImg,
    link: null,
  },
  {
    id: 'venturebridge',
    name: 'VentureBridge – AI Startup Matchmaking',
    company: 'Personal / Academic',
    featured: false,
    description:
      'Platform concept connecting startups with investors using intelligent matchmaking and analytics.',
    role: 'Full-stack developer — application architecture and features.',
    highlights: ['Matchmaking workflows', 'Analytics views', 'Communication tools'],
    technologies: ['Laravel', 'React', 'MySQL'],
    image: ventureBridgeImg,
    link: 'https://github.com/uminduchethiya/venturebridge',
  },
  {
    id: 'poppizza',
    name: 'PopPizza – Online Ordering',
    company: 'Personal project',
    featured: false,
    description:
      'Online pizza ordering website with menu browsing, toppings, payments and order tracking.',
    role: 'Solo developer.',
    highlights: ['Menu and customization', 'Checkout flow', 'Order tracking UI'],
    technologies: ['Laravel', 'JavaScript', 'MySQL'],
    image: popPizzaImg,
    link: 'https://github.com/uminduchethiya/poppizza',
  },
];

export const skillCategories = [
  {
    title: 'Backend',
    items: ['PHP', 'Laravel', 'C#', '.NET Core'],
  },
  {
    title: 'Frontend',
    items: [
      'React',
      'JavaScript',
      'jQuery',
      'Blade',
      'HTML',
      'CSS',
      'Bootstrap',
      'Tailwind CSS',
    ],
  },
  {
    title: 'Mobile',
    items: ['React Native'],
  },
  {
    title: 'Databases',
    items: ['MySQL', 'PostgreSQL', 'SQL Server'],
  },
  {
    title: 'Laravel ecosystem',
    items: [
      'Laravel Passport — OAuth 2.0 API auth',
      'Spatie Laravel Permission — RBAC',
      'Yajra DataTables — server-side tables',
      'Eloquent ORM',
      'Queues & Jobs',
      'Task Scheduling',
      'Middleware',
      'Form Request Validation',
    ],
  },
  {
    title: 'Software architecture',
    items: [
      'MVC',
      'Layered Architecture',
      'Service–Repository Pattern',
      'SOLID Principles',
      'RESTful APIs',
    ],
  },
  {
    title: 'Cloud & storage',
    items: ['AWS S3'],
  },
  {
    title: 'Development tools',
    items: ['Git', 'GitHub', 'Bitbucket', 'Composer', 'Postman'],
  },
];

export const exploringSkills = [
  'AI Engineering',
  'LLM Integration',
  'RAG',
  'Python',
  'FastAPI',
  'Spring Boot',
];

export const education = [
  {
    qualification: 'BEng (Hons) in Software Engineering',
    institution: 'London Metropolitan University (via ESOFT)',
    period: '2024 – 2025',
  },
  {
    qualification: 'Higher National Diploma in Software Engineering (Merit)',
    institution: 'NIBM',
    period: '2022 – 2023',
  },
  {
    qualification: 'Diploma in Software Engineering',
    institution: 'NIBM',
    period: '2023 – 2024',
  },
  {
    qualification: 'Diploma in ICT (Distinction)',
    institution: 'ICBT',
    period: '2020 – 2021',
  },
  {
    qualification: 'G.C.E. Advanced Level',
    institution: 'St. Aloysius College, Galle',
    period: null,
  },
];

export const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];