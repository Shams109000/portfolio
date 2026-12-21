// Central source of truth for verified portfolio data.
// Edit placeholder fields marked [EDIT] with your official employment details.

const BASE = import.meta.env.BASE_URL || '/portfolio/';

export const asset = (path) => `${BASE}${path.replace(/^\/+/, '')}`;

export const PROFILE = {
  fullName: 'MD SHAMS ALAM ANSARI',
  shortName: 'SHAMS',
  roleLine: 'Full-Stack Developer | MERN Stack Developer',
  headline: 'Building Digital Experiences That Make an Impact.',
  heroIntro:
    'I am a Full-Stack Developer with professional experience in frontend and backend development. I build modern, scalable, and user-focused web applications using React, Node.js, Express, and MongoDB. I enjoy transforming ideas into functional digital products through thoughtful design and clean engineering.',
  location: 'Asansol, West Bengal, India',
  email: 'shamsalam804@gmail.com',
  github: 'https://github.com/Shams109000',
  linkedin: 'https://www.linkedin.com/in/md-shams-alam-ansari-28b458189/',
  resumeUrl: asset('MD_Shams_Alam_Ansari_Experience_Resume.pdf'),
  portraitUrl: asset('about.png'),
  availabilityText: 'Open to Full-Stack Developer Opportunities',
  yearsExperience: '1 Year',
};

export const ABOUT = {
  paragraphs: [
    'I am a Computer Applications postgraduate student and Full-Stack Developer with professional experience in frontend and backend development.',
    'My interests include building complete web applications, designing responsive user interfaces, developing REST APIs, implementing authentication systems, and managing databases.',
    'I enjoy solving development challenges, learning modern technologies, and transforming ideas into practical digital products.',
  ],
  highlights: [
    {
      index: '01',
      title: 'Full-Stack Development',
      desc: 'End-to-end web engineering across React interfaces, Express servers, and MongoDB persistence.',
    },
    {
      index: '02',
      title: 'Frontend & Backend Development',
      desc: 'Balanced industry exposure building user-facing workflows alongside server-side business logic.',
    },
    {
      index: '03',
      title: 'REST API Development',
      desc: 'Structured, maintainable endpoints connecting client applications with data models and third-party services.',
    },
    {
      index: '04',
      title: 'Authentication & Authorization',
      desc: 'JWT flows, session handling, OTP verification, MPIN login, and role-based access control.',
    },
    {
      index: '05',
      title: 'Database Management',
      desc: 'Schema design, Mongoose modeling, querying, filtering, pagination, and batch-based tracking.',
    },
    {
      index: '06',
      title: 'Responsive Web Applications',
      desc: 'Clean, mobile-first layouts crafted for consistent usability across desktop, tablet, and mobile.',
    },
  ],
};

export const EXPERIENCE = {
  period: '11 July 2024 – 11 July 2025',
  duration: '1 Year',
  companyName: 'Step To Soft Private Limited',
  companyUrl: 'https://www.steptosoft.com/',
  companyIsPlaceholder: false,
  designation: 'Full-Stack Developer (MERN)',
  designationIsPlaceholder: false,
  focus: 'Frontend & Backend Development',
  summary:
    'One year of hands-on professional experience contributing primarily across both frontend and backend web application development — shipping features, integrating REST APIs, managing database operations, and improving application reliability.',
  tracks: [
    {
      id: 'all',
      label: 'All Responsibilities',
      items: [
        'Frontend development for responsive, component-driven web application interfaces.',
        'Backend development implementing server-side logic and multi-role workflows.',
        'Building and maintaining full-stack web application features end to end.',
        'REST API development and integration between frontend clients and backend services.',
        'Database-related operations including schema modeling, queries, and updates.',
        'Debugging, resolving issues, and improving overall application functionality.',
        'Working across frontend and backend technologies in a collaborative workflow.',
      ],
    },
    {
      id: 'frontend',
      label: 'Frontend Focus',
      items: [
        'Frontend development for multi-module web application screens and admin interfaces.',
        'Building and maintaining responsive UI features aligned with functional requirements.',
        'Integrating REST APIs cleanly with state updates, validation, and user feedback.',
        'Debugging UI/UX defects and refining existing frontend workflows.',
      ],
    },
    {
      id: 'backend',
      label: 'Backend & APIs',
      items: [
        'Backend development covering core business logic, routes, and controllers.',
        'Designing and integrating REST APIs for application modules and administrative tasks.',
        'Implementing authentication, role-based authorization, and secure file-handling flows.',
        'Database-related operations, data validation, and debugging server-side issues.',
      ],
    },
  ],
  appliedIn: [
    'Hospital & Doctor Management Platform',
    'Frontend & Backend Feature Delivery',
    'REST API & Database Operations',
    'Role-Based Auth & Cloud Storage (AWS S3)',
  ],
};

export const SKILL_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'tools', label: 'Tools & Integrations' },
];

export const SKILLS = [
  // Frontend
  {
    name: 'HTML5',
    category: 'frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
    tag: 'Markup',
  },
  {
    name: 'CSS3',
    category: 'frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
    tag: 'Styling',
  },
  {
    name: 'JavaScript',
    category: 'frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
    tag: 'Language',
  },
  {
    name: 'React.js',
    category: 'frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
    tag: 'UI Library',
  },
  {
    name: 'Vite',
    category: 'frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg',
    tag: 'Build Tool',
  },
  {
    name: 'Bootstrap',
    category: 'frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg',
    tag: 'CSS Framework',
  },
  {
    name: 'Material UI',
    category: 'frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/materialui/materialui-original.svg',
    tag: 'Components',
  },
  {
    name: 'Tailwind CSS',
    category: 'frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
    tag: 'Utility CSS',
  },

  // Backend
  {
    name: 'Node.js',
    category: 'backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
    tag: 'Runtime',
  },
  {
    name: 'Express.js',
    category: 'backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg',
    invertOnDark: true,
    tag: 'Web Framework',
  },
  {
    name: 'REST APIs',
    category: 'backend',
    lucide: 'Webhook',
    tag: 'Architecture',
  },
  {
    name: 'JWT Authentication',
    category: 'backend',
    lucide: 'KeyRound',
    tag: 'Security',
  },
  {
    name: 'Role-Based Access Control',
    category: 'backend',
    lucide: 'ShieldCheck',
    tag: 'Authorization',
  },

  // Database
  {
    name: 'MongoDB',
    category: 'database',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg',
    tag: 'NoSQL DB',
  },
  {
    name: 'Mongoose',
    category: 'database',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongoose/mongoose-original.svg',
    tag: 'ODM',
  },

  // Tools & Integrations
  {
    name: 'Git',
    category: 'tools',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
    tag: 'Version Control',
  },
  {
    name: 'GitHub',
    category: 'tools',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg',
    invertOnDark: true,
    tag: 'Code Hosting',
  },
  {
    name: 'GitLab',
    category: 'tools',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/gitlab/gitlab-original.svg',
    tag: 'CI / Repos',
  },
  {
    name: 'VS Code',
    category: 'tools',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg',
    tag: 'Editor',
  },
  {
    name: 'Postman',
    category: 'tools',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg',
    tag: 'API Testing',
  },
  {
    name: 'AWS S3',
    category: 'tools',
    lucide: 'CloudUpload',
    tag: 'Cloud Storage',
  },
  {
    name: 'Cloudinary',
    category: 'tools',
    lucide: 'ImagePlus',
    tag: 'Media CDN',
  },
  {
    name: 'Stripe',
    category: 'tools',
    lucide: 'CreditCard',
    tag: 'Payments',
  },
  {
    name: 'Razorpay',
    category: 'tools',
    lucide: 'WalletCards',
    tag: 'Payments',
  },
];

export const CULINARY_COMPASS = {
  id: 'culinary-compass',
  eyebrow: 'Flagship Full-Stack Project',
  name: 'Culinary Compass',
  subtitle: 'Smart Pantry & Recipe Discovery System',
  description:
    'Culinary Compass is a full-stack web application designed to make food management and recipe discovery smarter. Users can manage their digital pantry, discover recipes based on available ingredients, track expiry dates, and organize shopping lists in one place.',
  githubUrl: 'https://github.com/Shams109000/culinary-compass',
  // Set liveUrl once your verified production deployment URL is ready.
  liveUrl: "https://backend-steel-theta-51.vercel.app/",
  stack: [
    'React.js',
    'Vite',
    'Node.js',
    'Express.js',
    'MongoDB',
    'Mongoose',
    'JWT Authentication',
    'REST APIs',
    'Cloudinary',
  ],
  features: [
    'Secure user registration and login',
    'Email verification & OTP functionality',
    'Digital pantry management with batch tracking',
    'Recipe discovery based on available ingredients',
    'Missing ingredient identification',
    'Smart shopping list with PDF download',
    'Pantry expiry-date tracking & alerts',
    'FIFO-based ingredient consumption',
    'Recipe image uploads (Cloudinary)',
    'User & admin role management',
    'Responsive multi-screen interface',
  ],
  screenshots: [
    {
      src: asset('projects/culinary-compass/01_home.png'),
      label: 'Landing & Quick Match',
      route: 'culinary-compass / home',
      caption: 'Interactive fridge ingredient picker showing instant recipe matches and missing items.',
    },
    {
      src: asset('projects/culinary-compass/08_dashboard.png'),
      label: 'Chef Dashboard',
      route: 'culinary-compass / dashboard',
      caption: 'Overview of active pantry batches, available recipes, shopping items, and expiry warnings.',
    },
    {
      src: asset('projects/culinary-compass/09_pantry_batches_expiry.png'),
      label: 'FIFO Pantry Batches',
      route: 'culinary-compass / my-kitchen',
      caption: 'Batch-level ingredient inventory tracking with expiry badges and consume actions.',
    },
    {
      src: asset('projects/culinary-compass/15_cook_from_fridge.png'),
      label: 'Cook from My Fridge',
      route: 'culinary-compass / cook-from-fridge',
      caption: 'Matches pantry inventory against recipes and highlights 100% ready-to-cook dishes.',
    },
    {
      src: asset('projects/culinary-compass/14_recipe_details.png'),
      label: 'Recipe Details',
      route: 'culinary-compass / recipes/:id',
      caption: 'Missing ingredient detection, one-click add-to-list, and step-by-step instructions.',
    },
    {
      src: asset('projects/culinary-compass/17_shopping_list.png'),
      label: 'Shopping List & PDF',
      route: 'culinary-compass / shopping-list',
      caption: 'Organized grocery checklist with check-off management and client-side PDF export.',
    },
    {
      src: asset('projects/culinary-compass/13_explore.png'),
      label: 'Explore Catalog',
      route: 'culinary-compass / explore',
      caption: 'Searchable recipe discovery catalog with category filtering and sorting.',
    },
  ],
};

export const HOSPITAL_PROJECT = {
  id: 'hospital-platform',
  badge: 'Professional Experience Project',
  name: 'Hospital & Doctor Management Platform',
  subtitle: 'Company Project · Contributed During Employment',
  description:
    'Contributed to the development of a Hospital & Doctor Management Platform designed to streamline doctor management, appointment scheduling, and administrative workflows.',
  note:
    'Work completed during my one-year professional employment (July 2024 – July 2025). Source repository and live environment remain private to the organization; the visual alongside is a conceptual architecture view rather than a company screenshot.',
  contributions: [
    'Developed and maintained backend functionalities across core workflows.',
    'Worked on doctor and appointment management modules.',
    'Implemented appointment slot management logic.',
    'Worked on MPIN-based login functionality.',
    'Implemented OTP-based password reset functionality.',
    'Worked with role-based authorization across user types.',
    'Integrated AWS S3 for secure file storage and signed URLs.',
    'Contributed to application functionality across frontend and backend where applicable.',
  ],
  stack: [
    'React.js',
    'Node.js',
    'Express.js',
    'MongoDB',
    'REST APIs',
    'AWS S3 (Signed URLs)',
    'Role-Based Auth',
    'MPIN & OTP Flows',
  ],
};

export const OTHER_FEATURED_PROJECTS = [
  {
    id: 'wanderlust',
    index: '03',
    name: 'Wanderlust',
    subtitle: 'Travel Accommodation Platform (Airbnb-Inspired)',
    description:
      'A travel accommodation platform inspired by Airbnb, allowing users to explore and manage property listings, leave reviews, and navigate full CRUD workflows with session-based authentication.',
    image: asset('airbnb.png'),
    route: 'wanderlust-2rlr.onrender.com/listings',
    stack: ['JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'EJS', 'MVC Architecture'],
    highlights: [
      'Property listing CRUD operations & review system',
      'User authentication & authorization workflows',
      'Server-side rendering with EJS & MVC structure',
      'Deployed live on Render',
    ],
    liveUrl: 'https://wanderlust-2rlr.onrender.com/listings',
    codeUrl: 'https://github.com/Shams109000/wanderlustProject',
  },
  {
    id: 'ecommerce',
    index: '04',
    name: 'E-Commerce Application',
    subtitle: 'Full-Stack Product Browsing & Shopping Platform',
    description:
      'A web application providing structured product browsing and an organized shopping experience with separate frontend and backend repositories.',
    image: asset('ecommerce2.png'),
    imagePosition: 'left top',
    imageFit: 'cover',
    route: 'e-commerce / catalog',
    stack: ['React.js', 'Material UI', 'Redux', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    highlights: [
      'Product search & category / rating filtering',
      'Price sorting & paginated product catalog',
      'User authentication & Redux state management',
      'Modular frontend + backend REST API integration',
    ],
    liveUrl: null,
    codeUrl: 'https://github.com/Shams109000/A-part-of-Ecommerce-Website-front-ned-',
    backendCodeUrl: 'https://github.com/Shams109000/A-part-of-Ecommerce-Website-back-end-',
  },
];

export const ARCHIVE_PROJECTS = [
  {
    name: 'Task Manager',
    desc: 'Task management web app with CRUD operations and Local Storage persistence.',
    tech: ['React.js', 'Bootstrap'],
    image: asset('task-manager.png'),
    codeUrl: 'https://github.com/Shams109000/todo-list',
  },
  {
    name: 'Zerodha Clone',
    desc: 'Responsive frontend recreation of the Zerodha trading platform interface.',
    tech: ['React.js', 'HTML5', 'CSS3'],
    image: asset('zerodha.png'),
    codeUrl: 'https://github.com/Shams109000/zerodhaClone',
  },
  {
    name: 'Tic Tac Toe Game',
    desc: 'Interactive React game demonstrating clean component state management.',
    tech: ['React.js', 'JavaScript'],
    image: asset('tic-tac-toe.png'),
    codeUrl: 'https://github.com/Shams109000/tic-tac-toe',
  },
];

export const TIMELINE = [
  {
    id: 'bca',
    type: 'education',
    period: '2019 – 2022',
    badge: 'Undergraduate Education',
    title: 'Bachelor of Computer Applications (BCA)',
    institution: 'Bidhan Chandra College, Asansol',
    meta: 'CGPA: 9.0',
    description:
      'Built strong foundations in computer science, programming fundamentals, databases, and web technologies.',
  },
  {
    id: 'experience',
    type: 'experience',
    period: '11 July 2024 – 11 July 2025',
    badge: 'Professional Experience · 1 Year',
    title: 'Full-Stack Developer (MERN)',
    institution: 'Step To Soft Private Limited',
    institutionUrl: 'https://www.steptosoft.com/',
    meta: 'Frontend & Backend',
    description:
      'One year of hands-on professional experience developing and maintaining web application features across frontend and backend, REST APIs, database operations, and cloud integrations.',
  },
  {
    id: 'mca',
    type: 'education',
    period: '2025 – 2027',
    badge: 'Postgraduate Education · Pursuing',
    title: 'Master of Computer Applications (MCA)',
    institution: 'Asansol Engineering College',
    meta: 'Currently Pursuing · CGPA: 8.94',
    description:
      'Deepening engineering foundations in software architecture, database systems, algorithms, and full-stack application development.',
  },
];

export const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'BCA Foundation',
    period: '2019 – 2022',
    detail: 'Core CS, programming, and web development fundamentals at Bidhan Chandra College.',
  },
  {
    step: '02',
    title: 'Full-Stack Industry Experience',
    period: 'Jul 2024 – Jul 2025',
    detail: '1 year building frontend and backend features, APIs, auth flows, and AWS S3 integrations.',
  },
  {
    step: '03',
    title: 'MCA Studies',
    period: '2025 – 2027',
    detail: 'Advancing computer applications and software engineering at Asansol Engineering College.',
  },
  {
    step: '04',
    title: 'Full-Stack Applications',
    period: 'MERN Stack',
    detail: 'Built Wanderlust (deployed on Render) and the E-Commerce search/sort/pagination application.',
  },
  {
    step: '05',
    title: 'Culinary Compass',
    period: 'Flagship Build',
    detail: 'Engineered smart pantry batch tracking, FIFO consumption, OTP auth, recipe matching & PDF export.',
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
