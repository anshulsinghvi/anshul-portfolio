import {
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiCode,
  FiCpu,
  FiMessageCircle,
  FiPenTool,
  FiRefreshCw,
  FiTarget,
  FiTrendingUp,
  FiUsers,
  FiZap,
} from 'react-icons/fi';

// ABOUT
export const aboutHighlights = [];

// TECHNICAL SKILLS
export const technicalSkills = [
  { name: 'Python', icon: FiCode },
  { name: 'Java', icon: FiCpu },
  { name: 'HTML', icon: FiCode },
  { name: 'CSS', icon: FiPenTool },
  { name: 'JavaScript', icon: FiZap },
  { name: 'Computer Fundamentals', icon: FiBookOpen },
  { name: 'Problem Solving', icon: FiTarget },
];

// SOFT SKILLS
export const softSkills = [
  { name: 'Communication', icon: FiMessageCircle },
  { name: 'Teamwork', icon: FiUsers },
  { name: 'Adaptability', icon: FiRefreshCw },
  { name: 'Time Management', icon: FiTrendingUp },
  { name: 'Attention to Detail', icon: FiTarget },
];

// EXPERIENCE
export const experienceResponsibilities = [
  'Daily Operations',
  'Customer Handling',
  'Gold Purity Calculations',
  'Jewellery Pricing',
  'Inventory Management',
  'Sales Support',
];

// EDUCATION
export const educationTimeline = [
  {
    title: 'Bachelor of Science (Information Technology)',
    status: 'Completed',
    detail:
      'Built a strong foundation in programming, web technologies, computer fundamentals, and software development.',
  },
];



// LANGUAGES
export const languages = [
  'English',
  'Hindi',
  'Marathi',
  'Marwadi',
];

// REMOVE OPERATIONS / CUSTOMERS / PRICING
export const businessStats = [];

// PROJECT FILTERS
export const projectFilters = [
  { label: 'All', value: 'all' },
  { label: 'Featured', value: 'featured' },
  { label: 'Business Website', value: 'business-website' },
  { label: 'Academic Project', value: 'academic-project' },
];

// PROJECTS
export const projects = [
  {
    title: 'Basil Manpower & Telecaller Management System',
    category: 'Featured Project',
    description:
      'A full-stack manpower and telecaller management platform developed for handling candidate registrations, lead management, client interactions, and recruitment workflows.',

    technologies: [
      'React',
      'Supabase',
      'Tailwind CSS',
      'JavaScript',
    ],

    features: [
      'Candidate Management',
      'Lead Tracking',
      'Admin Dashboard',
      'Contact Forms',
      'Database Integration',
    ],

    github: '#',
    demo: '#',
  },

  {
    title: 'Meghna Jewells Website',
    category: 'Business Website',

    description:
      'A modern jewellery business website built to showcase products, strengthen brand presence, and generate customer inquiries.',

    technologies: [
      'React',
      'Tailwind CSS',
      'JavaScript',
    ],

    features: [
      'Product Showcase',
      'Business Branding',
      'Contact Form',
      'Mobile Responsive',
    ],

    github: '#',
    demo: '#',
  },

  {
    title: 'Smart Traffic Light Control System',
    category: 'Academic Project',

    description:
      'A B.Sc IT final year project focused on improving traffic management through intelligent traffic signal control and congestion reduction techniques.',

    technologies: [
      'Java',
      'System Design',
      'Testing',
    ],

    features: [
      'Traffic Optimization',
      'Congestion Reduction',
      'Signal Management',
      'Documentation',
    ],

    github: '#',
    demo: '#',
  },
];