export const personalInfo = {
  name: "Sk Nafis Akbar",
  title: "Frontend Engineer",
  tagline: "Building high-performance web experiences with React & Next.js",
  email: "sknafisakbar@gmail.com",
  phone: "+880-1611770880",
  location: "Dhaka, Bangladesh",
  github: "https://github.com/Piash-Akbar",
  linkedin: "https://linkedin.com/in/",
  summary:
    "Frontend Engineer with 2+ years of professional experience building high-performance, scalable web applications using React.js, Next.js, and TypeScript. Delivered 6+ production-grade SaaS platforms, e-commerce solutions, and client-facing applications. Experienced in component-driven architecture, state management, REST API integration, and responsive mobile-first design.",
};

export const skills = [
  {
    category: "Frontend",
    items: [
      "React.js",
      "Next.js (App Router)",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
    ],
  },
  {
    category: "UI & Styling",
    items: [
      "Tailwind CSS",
      "shadcn/ui",
      "SCSS",
      "Bootstrap",
      "Material UI",
      "Styled Components",
    ],
  },
  {
    category: "State & Data",
    items: [
      "Zustand",
      "Context API",
      "Redux",
      "React Hook Form",
      "Zod",
      "REST APIs",
    ],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "Django",
      "FastAPI",
      "MongoDB",
      "PostgreSQL",
    ],
  },
  {
    category: "Tools & DevOps",
    items: ["Git", "Docker", "Vercel", "Vite", "Webpack", "Linux"],
  },
  {
    category: "Other",
    items: [
      "Firebase",
      "Stripe",
      "OAuth 2.0",
      "JWT Auth",
      "SEO",
      "Lighthouse",
    ],
  },
];

export const projects = [
  {
    title: "Sales CRM Platform",
    description:
      "Full-stack SaaS CRM for sales team management with Kanban-style pipeline, analytics dashboards, meeting scheduling, and role-based access control.",
    longDescription:
      "Architected a comprehensive CRM platform for DeshIT-BD featuring drag-and-drop lead management, interactive analytics dashboards with ApexCharts, proposal tracking, and a real-time notification system. Implemented Admin and Sales Person roles with JWT authentication and token refresh.",
    tech: [
      "Next.js 15",
      "TypeScript",
      "Zustand",
      "shadcn/ui",
      "Express 5",
      "MongoDB",
    ],
    github: "https://github.com/Piash-Akbar/CRM",
    live: "https://crm-blond-kappa.vercel.app/login",
    highlights: [
      "Kanban sales pipeline with drag-and-drop",
      "Interactive analytics dashboards (ApexCharts)",
      "RBAC with JWT auth & token refresh",
      "15+ forms with React Hook Form + Zod",
    ],
    featured: true,
  },
  {
    title: "LuxeBook",
    description:
      "Premium service booking platform with Stripe payment integration, automated email confirmations, and an admin dashboard with revenue analytics.",
    longDescription:
      "Built an end-to-end booking platform with secure Stripe Checkout payment processing, webhook handling for real-time confirmations, and automated email notifications via Nodemailer. Features a comprehensive admin dashboard with real-time stats and booking lifecycle management.",
    tech: [
      "Next.js 14",
      "TypeScript",
      "Tailwind CSS",
      "Firebase",
      "Stripe",
    ],
    github: "https://github.com/Piash-Akbar/luxebook_service_booking",
    live: "https://luxebook-service-booking.vercel.app/",
    highlights: [
      "Stripe Checkout with webhook handling",
      "Admin dashboard with revenue tracking",
      "Automated email via Nodemailer/SMTP",
      "Firebase Firestore real-time database",
    ],
    featured: true,
  },
  {
    title: "Artist Portfolio & Class Organizer",
    description:
      "Portfolio showcase with Google Calendar integration for class scheduling, conflict detection, payment tracking, and student CRM.",
    longDescription:
      "Developed a full-stack application for a music educator combining a dynamic portfolio showcase with studio management tools. Features Google Calendar API integration via OAuth 2.0 for real-time class scheduling with automatic conflict detection.",
    tech: ["Next.js", "Tailwind CSS", "Google Calendar API", "Vercel"],
    github:
      "https://github.com/Piash-Akbar/Artist-Portfolio-and-Class-Organizer",
    live: "https://violinanirban.vercel.app",
    highlights: [
      "Google Calendar API (OAuth 2.0)",
      "Automatic scheduling conflict detection",
      "Student CRM with payment tracking",
      "67 commits, production-deployed",
    ],
    featured: true,
  },
  {
    title: "E-Commerce Application",
    description:
      "Responsive e-commerce frontend with product catalog, cart management, and checkout flow optimized for SEO and performance.",
    longDescription:
      "Developed a responsive e-commerce application with product browsing, cart functionality, and checkout flow. Optimized for SEO and page speed using Next.js SSR/SSG and image optimization.",
    tech: ["Next.js", "Tailwind CSS", "Vercel"],
    github: "https://github.com/Piash-Akbar/e-commerce-216",
    live: "https://e-commerce-216.vercel.app",
    highlights: [
      "Mobile-first responsive design",
      "SSR/SSG for SEO optimization",
      "next/image optimization",
      "Product catalog & cart system",
    ],
    featured: false,
  },
  {
    title: "Full-Stack CRUD Applications",
    description:
      "React frontend consuming Django REST Framework APIs with PostgreSQL, demonstrating clean component architecture and API integration patterns.",
    longDescription:
      "Built full-stack applications with React frontends consuming Django REST Framework APIs. Implemented clean component architecture, API service layers, and error handling patterns with PostgreSQL persistence.",
    tech: ["React", "Django REST Framework", "PostgreSQL"],
    github: "https://github.com/Piash-Akbar/React-Django-CRUD",
    highlights: [
      "Full CRUD operations",
      "Django REST Framework APIs",
      "PostgreSQL database",
      "Clean component architecture",
    ],
    featured: false,
  },
];

export const experience = [
  {
    role: "Software Engineer",
    company: "Qbits Ltd.",
    location: "Dhaka, Bangladesh",
    period: "June 2024 - Present",
    description: [
      "Designed and developed 6+ production web applications using React.js, Next.js (App Router), TypeScript, and Tailwind CSS for clients across SaaS, e-commerce, and service booking domains.",
      "Architected full-featured SaaS CRM platform with Kanban pipeline, analytics dashboards, and role-based access control using Next.js 15, Zustand, and shadcn/ui.",
      "Built premium service booking platform with end-to-end Stripe Checkout, Firebase Firestore, and automated email notifications.",
      "Engineered responsive, reusable UI component libraries following atomic design principles.",
      "Optimized frontend performance using Next.js SSR/SSG/ISR, achieving 90+ Lighthouse scores.",
      "Collaborated with UI/UX designers and backend engineers in Agile/Scrum environment.",
    ],
  },
  {
    role: "Research Assistant (Data Analysis & ML)",
    company: "Shahjalal University of Science and Technology",
    location: "Sylhet, Bangladesh",
    period: "",
    description: [
      "Collaborated with PhD researcher on clinical research datasets using Pandas, NumPy, SciPy, and Matplotlib.",
      "Applied scikit-learn ML models for exploratory analysis and hypothesis validation.",
    ],
  },
];

export const education = [
  {
    degree: "M.Sc. in Physics",
    institution: "Shahjalal University of Science and Technology",
    location: "Sylhet, Bangladesh",
    year: "2024",
  },
  {
    degree: "B.Sc. in Physics",
    institution: "Shahjalal University of Science and Technology",
    location: "Sylhet, Bangladesh",
    year: "2022",
    cgpa: "3.23 / 4.00",
  },
];
