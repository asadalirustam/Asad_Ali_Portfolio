export const projectsData = [
  {
    _id: '1',
    title: 'Uni LMS',
    category: 'Full-Stack MERN Web App',
    hook: 'A comprehensive university learning management system for modern academics.',
    description: 'A full-featured LMS built for university-level academics — handles course enrollment, content delivery, assignment submission, and result tracking. Demonstrates role-based workflows (student/faculty), structured MongoDB schemas for courses & results, and a clean dashboard-driven UX for managing academic content end-to-end.',
    longDescription: `Uni LMS is a comprehensive Learning Management System purpose-built for university environments. The platform handles the entire academic workflow — from course creation and enrollment to content delivery, assignment submission, and result tracking.\n\nKey highlights include role-based access control separating student and faculty experiences, structured MongoDB schemas modeling courses, assignments, and academic results, and an intuitive dashboard-driven UX that makes managing academic content straightforward.\n\nThe system demonstrates real-world full-stack architecture with secure authentication, RESTful API design, and a responsive React frontend that works seamlessly across devices.`,
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    liveUrl: 'https://promotezz-lms.vercel.app/',
    thumbnail: '/assets/projects/uni-lms.webp',
    order: 1,
  },
  {
    _id: '2',
    title: 'School LMS',
    category: 'Full-Stack MERN Web App',
    hook: 'A school administration and learning platform designed for simplicity.',
    description: 'A school-focused LMS covering class, student, and teacher management alongside academic content delivery. Highlights secure authentication flows, scalable backend architecture, and an administration-friendly UI built for non-technical school staff.',
    longDescription: `School LMS is a streamlined learning management platform tailored for school-level institutions. It combines class management, student/teacher administration, and academic content delivery into a single, cohesive system.\n\nDesigned with non-technical administrators in mind, the platform features intuitive navigation, clear data visualization, and straightforward workflows. The backend architecture is built for scalability, with secure authentication flows and well-organized MongoDB collections.\n\nThe project showcases the ability to build user-centric applications that solve real operational challenges in educational environments, emphasizing accessibility and ease of use.`,
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    liveUrl: 'https://school-eight-lemon.vercel.app/login',
    thumbnail: '/assets/projects/school-lms.webp',
    order: 2,
  },
  {
    _id: '3',
    title: 'Merchant',
    category: 'Full-Stack MERN Web App',
    hook: 'A complete e-commerce platform with production-ready architecture.',
    description: 'A complete e-commerce application: product catalog, cart, and secure checkout flow, with user authentication, role-based access control, and order management. Showcases real-world e-commerce architecture — the kind of system that maps directly to production online stores.',
    longDescription: `Merchant is a full-featured e-commerce platform demonstrating production-grade web application architecture. The system covers the complete shopping experience — from product browsing and cart management to secure checkout and order tracking.\n\nBuilt with the MERN stack, Merchant features user authentication with JWT tokens, role-based access control (admin/customer), comprehensive product catalog management, and an order lifecycle system that mirrors real-world e-commerce operations.\n\nThe architecture is designed to be payment-ready, with structured order management, inventory considerations, and a clean separation between admin and customer-facing interfaces.`,
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    liveUrl: 'https://merchant-kappa.vercel.app',
    thumbnail: '/assets/projects/merchant.webp',
    order: 3,
  },
  {
    _id: '4',
    title: 'Travelling Owl',
    category: 'Full-Stack MERN Web App',
    hook: 'A travel booking website with destination discovery and seamless booking.',
    description: 'A travel platform with destination listings and booking functionality, backed by custom-built RESTful APIs and a database-driven backend for managing travel packages and bookings. Emphasizes a clean, conversion-focused, responsive front-end UI.',
    longDescription: `Travelling Owl is a travel booking platform that combines beautiful destination discovery with seamless booking functionality. The application features curated travel package listings, detailed destination information, and a streamlined booking flow designed to maximize conversions.\n\nThe platform is powered by custom-built RESTful APIs that manage the complete travel package lifecycle — from creation and listing to booking and confirmation. The MongoDB backend efficiently handles destination data, user bookings, and package availability.\n\nThe front-end emphasizes visual storytelling with large imagery, smooth interactions, and a mobile-first responsive design that ensures a premium experience across all devices.`,
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    liveUrl: 'https://travelling-owl.vercel.app/',
    thumbnail: '/assets/projects/travelling-owl.webp',
    order: 4,
  },
];

export const skillsData = {
  frontend: [
    { name: 'React.js', level: 90 },
    { name: 'HTML5', level: 95 },
    { name: 'CSS3', level: 90 },
    { name: 'JavaScript (ES6+)', level: 88 },
    { name: 'Responsive Design', level: 92 },
    { name: 'UI/UX Design', level: 80 },
  ],
  backend: [
    { name: 'Node.js', level: 85 },
    { name: 'Express.js', level: 85 },
    { name: 'REST APIs', level: 88 },
  ],
  database: [
    { name: 'MongoDB', level: 85 },
  ],
  tools: [
    { name: 'Git / GitHub', level: 85 },
  ],
  softSkills: [
    { name: 'Strong Communication', level: 90 },
    { name: 'Fast Learner', level: 95 },
    { name: 'Team Player', level: 92 },
    { name: 'Adaptability', level: 90 },
  ],
};

export const educationData = [
  {
    degree: 'BS Artificial Intelligence',
    institution: 'The Islamia University Bahawalpur, Rahim Yar Khan Campus',
    period: 'In Progress',
    status: 'current',
    description: 'Currently pursuing a degree in Artificial Intelligence, building a strong foundation in computer science, machine learning, and intelligent systems.',
  },
  {
    degree: 'Web Development (MERN Stack)',
    institution: 'IT Center, Rahim Yar Khan',
    period: '2025',
    status: 'completed',
    description: 'Completed intensive training in full-stack web development with the MERN stack (MongoDB, Express.js, React.js, Node.js), building production-ready applications.',
  },
  {
    degree: 'Higher Secondary School',
    institution: 'Khawaja Fareed College',
    period: '2023 – 2025',
    status: 'completed',
    description: 'Completed higher secondary education with a focus on science subjects, developing analytical and problem-solving skills.',
  },
  {
    degree: 'Secondary School',
    institution: 'The Educator',
    period: '2021 – 2023',
    status: 'completed',
    description: 'Completed secondary education with strong academic performance, building a foundation in mathematics and sciences.',
  },
];

export const personalInfo = {
  name: 'Asad Ali Rustam',
  email: 'asadalirustam703@gmail.com',
  phone: '+92 323-3855844',
  location: 'Rahim Yar Khan, Pakistan',
  github: 'https://github.com/asadalirustam',
  profileSummary: "Aspiring Web Developer with hands-on experience building responsive, full-stack web applications using the MERN stack. Passionate about crafting clean, efficient code and delivering seamless user experiences. With a strong foundation in JavaScript, React.js, Node.js, and MongoDB, I bring creative problem-solving and a keen eye for modern UI/UX design to every project.",
  roles: ['MERN Stack Developer', 'Full-Stack Engineer', 'UI/UX-minded Builder'],
};
