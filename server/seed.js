import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import Project from './models/Project.js';

const projects = [
  {
    title: 'Uni LMS',
    category: 'Full-Stack MERN Web App',
    hook: 'A comprehensive university learning management system for modern academics.',
    description: 'A full-featured LMS built for university-level academics — handles course enrollment, content delivery, assignment submission, and result tracking. Demonstrates role-based workflows (student/faculty), structured MongoDB schemas for courses & results, and a clean dashboard-driven UX for managing academic content end-to-end.',
    longDescription: `Uni LMS is a comprehensive Learning Management System purpose-built for university environments. The platform handles the entire academic workflow — from course creation and enrollment to content delivery, assignment submission, and result tracking.

Key highlights include role-based access control separating student and faculty experiences, structured MongoDB schemas modeling courses, assignments, and academic results, and an intuitive dashboard-driven UX that makes managing academic content straightforward.

The system demonstrates real-world full-stack architecture with secure authentication, RESTful API design, and a responsive React frontend that works seamlessly across devices.`,
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    liveUrl: 'https://promotezz-lms.vercel.app/',
    thumbnail: '/assets/projects/uni-lms.webp',
    order: 1,
  },
  {
    title: 'School LMS',
    category: 'Full-Stack MERN Web App',
    hook: 'A school administration and learning platform designed for simplicity.',
    description: 'A school-focused LMS covering class, student, and teacher management alongside academic content delivery. Highlights secure authentication flows, scalable backend architecture, and an administration-friendly UI built for non-technical school staff.',
    longDescription: `School LMS is a streamlined learning management platform tailored for school-level institutions. It combines class management, student/teacher administration, and academic content delivery into a single, cohesive system.

Designed with non-technical administrators in mind, the platform features intuitive navigation, clear data visualization, and straightforward workflows. The backend architecture is built for scalability, with secure authentication flows and well-organized MongoDB collections.

The project showcases the ability to build user-centric applications that solve real operational challenges in educational environments, emphasizing accessibility and ease of use.`,
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    liveUrl: 'https://school-eight-lemon.vercel.app/login',
    thumbnail: '/assets/projects/school-lms.webp',
    order: 2,
  },
  {
    title: 'Merchant',
    category: 'Full-Stack MERN Web App',
    hook: 'A complete e-commerce platform with production-ready architecture.',
    description: 'A complete e-commerce application: product catalog, cart, and secure checkout flow, with user authentication, role-based access control, and order management. Showcases real-world e-commerce architecture — the kind of system that maps directly to production online stores.',
    longDescription: `Merchant is a full-featured e-commerce platform demonstrating production-grade web application architecture. The system covers the complete shopping experience — from product browsing and cart management to secure checkout and order tracking.

Built with the MERN stack, Merchant features user authentication with JWT tokens, role-based access control (admin/customer), comprehensive product catalog management, and an order lifecycle system that mirrors real-world e-commerce operations.

The architecture is designed to be payment-ready, with structured order management, inventory considerations, and a clean separation between admin and customer-facing interfaces.`,
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    liveUrl: 'https://merchant-kappa.vercel.app',
    thumbnail: '/assets/projects/merchant.webp',
    order: 3,
  },
  {
    title: 'Travelling Owl',
    category: 'Full-Stack MERN Web App',
    hook: 'A travel booking website with destination discovery and seamless booking.',
    description: 'A travel platform with destination listings and booking functionality, backed by custom-built RESTful APIs and a database-driven backend for managing travel packages and bookings. Emphasizes a clean, conversion-focused, responsive front-end UI.',
    longDescription: `Travelling Owl is a travel booking platform that combines beautiful destination discovery with seamless booking functionality. The application features curated travel package listings, detailed destination information, and a streamlined booking flow designed to maximize conversions.

The platform is powered by custom-built RESTful APIs that manage the complete travel package lifecycle — from creation and listing to booking and confirmation. The MongoDB backend efficiently handles destination data, user bookings, and package availability.

The front-end emphasizes visual storytelling with large imagery, smooth interactions, and a mobile-first responsive design that ensures a premium experience across all devices.`,
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    liveUrl: 'https://travelling-owl.vercel.app/',
    thumbnail: '/assets/projects/travelling-owl.webp',
    order: 4,
  },
];

async function seed() {
  try {
    await connectDB();
    
    // Clear existing projects
    await Project.deleteMany({});
    console.log('🗑️  Cleared existing projects');
    
    // Insert new projects
    const inserted = await Project.insertMany(projects);
    console.log(`✅ Seeded ${inserted.length} projects successfully`);
    
    inserted.forEach(p => {
      console.log(`   → ${p.title} (order: ${p.order})`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    process.exit(1);
  }
}

seed();
