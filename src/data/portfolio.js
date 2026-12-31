export const profile = {
  name: 'Ajith Kumaran V',
  shortName: 'Ajith',
  role: 'MERN Stack Developer',
  subtitle: 'Full Stack & React Developer',
  badge: 'Immediate Joiner',
  experienceYears: '1.5+ Years',
  location: 'Tamil Nadu, India – 600 081',
  email: 'ajithvel1997@gmail.com',
  phone: '+91 70101 05036',
  phoneRaw: '+917010105036',
  summary:
    `Immediate Joiner with 1.5+ Years Experience as Full Stack & React Developer. Highly motivated and detail-oriented Full Stack Web Developer with hands-on experience in building scalable, responsive web applications. Proficient in React.js, Node.js, Express.js, and MongoDB, with a strong understanding of modern frontend and backend technologies.`,
  about:
    `Full Stack Web Developer with 1.5+ years of hands-on experience in building scalable, responsive web applications. Proficient in React.js, Node.js, Express.js, and MongoDB, with a strong understanding of modern frontend and backend technologies.

I specialize in creating end-to-end web applications, developing secure REST APIs, designing dynamic role-based login systems with JWT and OTP verification, and engineering responsive user interfaces with reusable component architecture.

Experienced across the full development lifecycle from frontend UI design in React.js and Bootstrap to backend integration with Node.js, Express.js, MongoDB, PHP, and MySQL.`,
  education: {
    degree: 'Bachelor of Engineering (Mechanical)',
    institution: 'Anna University, Chennai',
    location: 'Chennai, Tamil Nadu',
  }
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const highlights = [
  { label: 'Experience', value: '1.5+ Years' },
  { label: 'Notice Period', value: 'Immediate' },
  { label: 'Primary Stack', value: 'MERN Stack' },
  { label: 'Projects Delivered', value: '10+' },
]

export const experiences = [
  {
    role: 'Full Stack / React Developer',
    company: 'Nimatooz Smile Mobility',
    location: 'Aranthangi, Tamil Nadu',
    period: 'MAR 2025 - Present',
    current: true,
    type: 'Full-time',
    description:
      'Leading development of scalable, responsive web applications and modular React.js component architectures. Implementing dynamic form validations, role-based routing, and seamless REST API integrations for modern digital platforms.',
    skills: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript (ES6+)', 'REST APIs', 'Bootstrap']
  },
  {
    role: 'Web Developer / Full Stack',
    company: 'Quadruple Automation Pvt Ltd',
    location: 'Chennai, Tamil Nadu',
    period: 'JULY 2024 - JAN 2025',
    current: false,
    type: 'Full-time',
    description:
      'Developed and maintained interactive web portals, custom admin dashboards, and automation systems. Handled CRUD operations, secure authentication, responsive UI layouts, and backend database integrations.',
    skills: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'PHP', 'MySQL', 'Bootstrap', 'Git']
  }
]

export const educationList = [
  {
    degree: 'Bachelor of Engineering (Mechanical)',
    institution: 'Anna University',
    location: 'Chennai, Tamil Nadu',
    period: 'Graduated',
    description: 'Developed strong problem-solving, analytical thinking, and engineering methodologies, applying them to modern full-stack web software development.'
  }
]

export const projectHighlights = [
  {
    title: 'Admin Dashboards & Portals',
    description: 'Built role-based administrative dashboards with data visualization, analytics cards, and granular user access controls.'
  },
  {
    title: 'E-commerce Platforms',
    description: 'Engineered responsive e-commerce web applications with interactive product catalogs, cart management, and secure checkout workflows.'
  },
  {
    title: 'Course Management Systems',
    description: 'Created dynamic course management platforms with student/instructor dashboards, lesson modules, and enrollment systems.'
  },
  {
    title: 'Product Catalogs & Corporate Sites',
    description: 'Developed high-performance corporate sites and responsive product catalogs with optimized loading and clean UX.'
  }
]

export const skills = [
  'React.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'JavaScript (ES6+)',
  'REST APIs',
  'JWT & OTP Auth',
  'Bootstrap',
  'Git & GitHub'
]

export const skillCategories = [
  {
    title: 'Frontend Technologies',
    skills: [
      'React.js',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Bootstrap',
      'Responsive UI Design',
      'Component-Based Architecture'
    ]
  },
  {
    title: 'Backend & Database',
    skills: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'REST API Development',
      'CRUD Operations'
    ]
  },
  {
    title: 'Auth & Security',
    skills: [
      'JWT Authentication',
      'OTP Verification',
      'Role-Based Login / RBAC',
      'Role-Based Routing',
      'Dynamic Form Validations',
      'Version Control (Git & GitHub)'
    ]
  },
  {
    title: 'Tools & Workflow',
    skills: [
      'Git & GitHub',
      'Postman',
      'VS Code',
      'Figma (UI Reference)',
      'NPM',
      'Vite'
    ]
  },
  {
    title: 'Additional Technologies',
    skills: [
      'PHP',
      'MySQL',
      'jQuery (basic)',
      'Chrome DevTools',
      'Cross-Browser Compatibility'
    ]
  },
  {
    title: 'Development Practices',
    skills: [
      'Reusable UI Components',
      'Clean Code Principles',
      'Mobile-First Development',
      'Performance Optimization',
      'Agile / Collaborative Dev'
    ]
  }
]

export const projects = [
  {
    title: 'SlotStudio | Meeting Room Booking',
    category: 'mern',
    badge: 'Interactive Demo',
    schedule: true,
    description: 'Find a room by capacity, reserve a time and export a calendar invite. MongoDB prevents double bookings when two visitors choose the same slot.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'iCalendar'],
    links: [{ label: 'Live Demo', href: 'https://slotstudio-ajith.vercel.app/' }],
  },
  {
    title: 'TaskFlow | Project Management',
    category: 'mern',
    badge: 'Interactive Demo',
    boardPreview: true,
    description: 'Plan milestones, move tasks across a Kanban board and track hours. Try three team roles in a private demo workspace with sample projects.',
    tech: ['React', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    links: [{ label: 'Live Demo', href: 'https://taskflow-ajith.vercel.app/' }],
  },
  {
    title: 'MERN Stack E-Commerce Platform',
    category: 'mern',
    badge: 'Full Stack MERN',
    description: 'A full-featured full-stack e-commerce web application with user authentication (JWT), dynamic product catalog, category filters, cart management, and secure order processing with MongoDB backend.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST API', 'Bootstrap'],
    links: [
      { label: 'GitHub Source', href: 'https://github.com/Aji1897' },
    ],
  },
  {
    title: 'Admin Dashboard & Role-Based Portal',
    category: 'mern',
    badge: 'Enterprise Dashboard',
    description: 'Enterprise administrative dashboard featuring role-based login system with JWT and OTP verification, dynamic form validations, role-based routing, interactive metrics, and granular CRUD management.',
    tech: ['React.js', 'Node.js', 'Express.js', 'JWT Auth', 'MongoDB', 'Bootstrap'],
    links: [
      { label: 'GitHub Source', href: 'https://github.com/Aji1897' },
    ],
  },
  {
    title: 'Course Management System (CMS)',
    category: 'mern',
    badge: 'Learning Platform',
    description: 'Interactive course and learning management system supporting role-based dashboards for admins and learners, dynamic curriculum modules, enrollment trackers, and RESTful API endpoints.',
    tech: ['React.js', 'Express.js', 'Node.js', 'MongoDB', 'CSS Modules'],
    links: [
      { label: 'GitHub Source', href: 'https://github.com/Aji1897' },
    ],
  },
  {
    title: 'DataXWorks CMS & Client Portal',
    category: 'web',
    badge: 'Live Portal',
    description: 'Custom corporate web platform and Content Management System featuring client control dashboards, dynamic data tables, and secure backend integration.',
    tech: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'HTML5/CSS3'],
    links: [
      { label: 'Live Website', href: 'https://dataxworks.com/' },
    ],
  },
  {
    title: 'Active Power Electrical Business Platform',
    category: 'web',
    badge: 'Live Website',
    description: 'Professional commercial services web platform with responsive layout design, interactive service list panels, contact capture forms, and performance optimization.',
    tech: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript'],
    links: [
      { label: 'Live Website', href: 'https://activepowerelectrical.com/' },
    ],
  },
  {
    title: 'Nimatooz Interactive Components Showcase',
    category: 'frontend',
    badge: 'React Platform',
    description: 'Modern business presentation site re-architected into modular React.js functional components with custom glassmorphism styling, responsive layouts, and fluid transitions.',
    tech: ['React.js', 'JavaScript (ES6+)', 'CSS Modules', 'Bootstrap'],
    links: [
      { label: 'GitHub Source', href: 'https://github.com/Aji1897' },
    ],
  },
]

export const socials = [
  { label: 'GitHub', href: 'https://github.com/Aji1897' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ajith-kumaran-v-a5a745400' },
  { label: 'Email', href: 'mailto:ajithvel1997@gmail.com' },
  { label: 'Phone', href: 'tel:+917010105036' },
]
