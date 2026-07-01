import projectPortfolio from "@/assets/project-portfolio.png";
import servayniCustomer from "@/assets/servayni-customer.png";
import dalabCustomer from "@/assets/dalab customert.png";
import dalabProvider from "@/assets/dalab provider.png";
import dalabRider from "@/assets/dalab rider.png";
import funLearn from "@/assets/funlearn.jpeg";
import smartBook from "@/assets/smartbook.jpeg";
import gamified from "@/assets/gamefied.png";

export const projects = [
  {
    id: 1,
    title: "Servayni — Customer App",
    subtitle: "On-Demand Service Booking Platform",
    description:
      "A full-featured customer-facing web app for booking home services — plumbers, electricians, cleaners and more. Built with a polished Angular UI and real-time service tracking.",
    longDescription:
      "Servayni connects customers with local service providers across Pakistan. Users can browse categories, book appointments, track service status in real time, and manage their booking history — all within a seamless single-page experience.",
    role: "Frontend Developer · Learn2Earn",
    featured: true,
    highlights: [
      "Built end-to-end customer booking flow with Angular & Ionic",
      "Integrated real-time order tracking and status updates",
      "Implemented responsive UI optimised for mobile-first usage",
      "Connected RESTful APIs for auth, bookings, and service listings",
      "Delivered live to production at customer.servayni.com",
    ],
    tags: ["Angular", "Ionic", "TypeScript", "Tailwind CSS", "REST API"],
    image: servayniCustomer,
    demoLink: "https://customer.servayni.com/",
  },
  {
    id: 2,
    title: "Dalab — Business Dashboard",
    subtitle: "Delivery Management & Analytics Platform",
    description:
      "A comprehensive business dashboard for delivery companies to manage orders, monitor riders, and analyse performance through rich data visualisations.",
    longDescription:
      "The Dalab Business Portal gives service providers full visibility into their delivery operations. Features include order management, live rider map tracking, revenue analytics, payout summaries, and configurable settings — all in a dark-mode-first design.",
    role: "Frontend Developer · Learn2Earn",
    featured: true,
    highlights: [
      "Built complex dashboard with charts, tables, and KPI cards",
      "Integrated live rider location tracking on interactive maps",
      "Implemented role-based access control and auth guards",
      "Built reusable Angular component library across the Dalab suite",
      "Optimised data-heavy views with virtual scrolling and lazy loading",
    ],
    tags: ["Angular", "TypeScript", "Chart.js", "Google Maps API", "REST API"],
    image: dalabProvider,
    demoLink: "https://business.dalabdelivery.com/#/dashboard",
  },
  {
    id: 3,
    title: "Dalab — Customer App",
    subtitle: "On-Demand Delivery Platform",
    description:
      "Customer-facing delivery app where users place orders, track deliveries in real time, and manage their address book and payment methods.",
    longDescription:
      "The Dalab Customer App offers a smooth ordering experience — from browsing nearby stores, adding to cart, and choosing delivery slots, to watching a rider navigate to their doorstep on a live map. Built for speed and reliability.",
    role: "Frontend Developer · Learn2Earn",
    featured: true,
    highlights: [
      "Designed and built the complete order placement flow",
      "Integrated live GPS tracking for delivery rider on map",
      "Built cart, checkout, and payment UI with form validation",
      "Implemented push notifications for order status updates",
      "Mobile-first responsive design for cross-device support",
    ],
    tags: ["Angular", "Ionic", "TypeScript", "Google Maps API", "Firebase"],
    image: dalabCustomer,
    demoLink: "https://customer.dalabdelivery.com/#/home",
  },
  {
    id: 4,
    title: "Dalab — Rider App",
    subtitle: "Delivery Driver Earnings & Order Management",
    description:
      "Dedicated app for delivery riders to manage their active orders, view earnings breakdowns, track daily trips, and monitor performance stats.",
    longDescription:
      "The Rider App keeps delivery drivers informed and in control. It surfaces earnings summaries, per-trip payouts, shift history, and upcoming order alerts in a clean, distraction-free interface optimised for one-handed mobile use.",
    role: "Frontend Developer · Learn2Earn",
    featured: true,
    highlights: [
      "Built earnings dashboard with daily, weekly, and monthly views",
      "Implemented order accept/reject flow with countdown timer",
      "Real-time trip tracking and navigation integration",
      "Designed for minimal cognitive load during active deliveries",
      "PWA-ready for installation on Android devices",
    ],
    tags: ["Angular", "Ionic", "TypeScript", "REST API", "PWA"],
    image: dalabRider,
    demoLink: "https://rider.dalabdelivery.com/#/earnings",
  },
  {
    id: 5,
    title: "Gamified STEM Learning",
    subtitle: "Gamified EdTech Platform · Learn2Earn",
    description:
      "A live gamified learning platform where students earn XP, unlock badges, and compete on leaderboards while mastering STEM subjects.",
    longDescription:
      "Built at Learn2Earn, this production app transforms traditional STEM education into an addictive game loop. Students progress through levels, complete challenges, and track their growth — all in a visually rich Ionic Angular interface.",
    role: "Lead Frontend Developer · Learn2Earn",
    featured: true,
    highlights: [
      "Architected the full Ionic Angular app from scratch",
      "Built XP system, level progression, and badge unlock engine",
      "Designed animated quiz engine with real-time score feedback",
      "Implemented leaderboards with live ranking updates",
      "Deployed live at gamefied.learn2earntech.com",
    ],
    tags: ["Ionic", "Angular", "TypeScript", "Animations", "Firebase", "REST API"],
    image: gamified,
    demoLink: "https://gamefied.learn2earntech.com/#/splash",
  },
  {
    id: 6,
    title: "Kids Fun Learning",
    subtitle: "Interactive Learning App for Kids",
    description:
      "A vibrant, child-friendly PWA that makes early education fun through interactive lessons, mini-games, and animated characters.",
    longDescription:
      "Kids Fun Learning delivers bite-sized educational content for young children covering letters, numbers, shapes, and colours. Bright animations, sound effects, and reward systems keep children engaged while genuinely learning.",
    role: "Frontend Developer · Personal / Learn2Earn",
    highlights: [
      "Built fully responsive PWA installable on Android & iOS",
      "Designed child-friendly UI with large tap targets and vivid colours",
      "Integrated animated lesson flows with audio narration support",
      "Implemented progress tracking with local storage persistence",
      "Deployed and live at kidsfunlearning.netlify.app",
    ],
    tags: ["Ionic", "Angular", "TypeScript", "CSS Animations", "PWA", "Netlify"],
    image: funLearn,
    demoLink: "https://kidsfunlearning.netlify.app",
  },
  {
    id: 7,
    title: "SmartBook",
    subtitle: "Digital Notebook & Study Organiser",
    description:
      "A smart digital notebook app for students to organise notes, create study plans, set reminders, and track academic progress.",
    longDescription:
      "SmartBook reimagines the student notebook experience. Users can create richly formatted notes, tag them by subject, set revision reminders, and visualise their study activity over time — all in a clean, distraction-free interface.",
    role: "Frontend Developer · Personal Project",
    highlights: [
      "Built rich text note editor with formatting toolbar",
      "Implemented subject tagging and smart search across notes",
      "Designed study planner with calendar and deadline tracking",
      "Built offline-first architecture with local storage sync",
      "Clean minimal UI optimised for long study sessions",
    ],
    tags: ["Ionic", "Angular", "TypeScript", "RxJS", "Local Storage"],
    image: smartBook,
    demoLink: "#",
  },
  {
    id: 8,
    title: "Developer Portfolio",
    subtitle: "Personal Portfolio Website",
    description:
      "This very site — a premium dark-mode portfolio built with React 19, Framer Motion, Tailwind CSS v4, and a custom multi-layer cursor.",
    longDescription:
      "Designed and built from scratch to showcase frontend craftsmanship. Features include page transitions, scroll-triggered animations, a custom cursor system, interactive tech orbit, and a fully responsive layout.",
    role: "Personal Project",
    highlights: [
      "Custom 3-layer animated cursor with hover state detection",
      "Scroll-triggered section animations with Framer Motion",
      "Tailwind CSS v4 with full custom design token system",
      "React 19 + TypeScript + Vite for blazing-fast DX",
      "Fully responsive from 320px mobile to 4K desktop",
    ],
    tags: ["React", "TypeScript", "Framer Motion", "Tailwind CSS v4", "Vite"],
    image: projectPortfolio,
    demoLink: "#",
    githubLink: "#",
  },
];
