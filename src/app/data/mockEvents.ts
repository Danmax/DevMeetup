export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  attendees: number;
  maxAttendees: number;
  image: string;
  description: string;
  speaker: {
    name: string;
    role: string;
    avatar: string;
  };
  tags: string[];
  featured?: boolean;
}

export const categories = [
  "All",
  "Frontend",
  "Backend",
  "Full Stack",
  "DevOps",
  "Mobile",
  "AI/ML",
];

export const mockEvents: Event[] = [
  {
    id: "1",
    title: "React 19 Features & Server Components Deep Dive",
    date: "2026-03-15",
    time: "18:00 - 20:30",
    location: "Tech Hub, Downtown",
    category: "Frontend",
    attendees: 45,
    maxAttendees: 60,
    image: "https://images.unsplash.com/photo-1566915896913-549d796d2166?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXZlbG9wZXIlMjBjb2RpbmclMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzcyNDkyMTQyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Join us for an in-depth exploration of React 19's latest features, including Server Components, Actions, and the new use() hook. We'll build a real-world application together and discuss best practices for modern React development.",
    speaker: {
      name: "Sarah Chen",
      role: "Senior Frontend Engineer @ Meta",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    },
    tags: ["React", "Server Components", "JavaScript"],
    featured: true,
  },
  {
    id: "2",
    title: "Building Scalable Microservices with Node.js",
    date: "2026-03-18",
    time: "19:00 - 21:00",
    location: "Innovation Center",
    category: "Backend",
    attendees: 32,
    maxAttendees: 50,
    image: "https://images.unsplash.com/photo-1582192904915-d89c7250b235?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwY29uZmVyZW5jZSUyMHByZXNlbnRhdGlvbnxlbnwxfHx8fDE3NzI0NjAxOTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Learn how to design and implement scalable microservices architecture using Node.js. We'll cover service discovery, API gateways, message queues, and monitoring strategies for production systems.",
    speaker: {
      name: "Marcus Johnson",
      role: "Principal Engineer @ Amazon",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    },
    tags: ["Node.js", "Microservices", "Architecture"],
    featured: true,
  },
  {
    id: "3",
    title: "Kubernetes Best Practices for Production",
    date: "2026-03-22",
    time: "17:30 - 20:00",
    location: "Cloud Computing Lab",
    category: "DevOps",
    attendees: 28,
    maxAttendees: 40,
    image: "https://images.unsplash.com/photo-1664526937033-fe2c11f1be25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BlcnMlMjBuZXR3b3JraW5nfGVufDF8fHx8MTc3MjUyMjYwM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Master Kubernetes deployment strategies, security configurations, and monitoring. We'll share real-world experiences from managing large-scale K8s clusters and common pitfalls to avoid.",
    speaker: {
      name: "Alex Rivera",
      role: "DevOps Lead @ Google Cloud",
      avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150&h=150&fit=crop",
    },
    tags: ["Kubernetes", "DevOps", "Cloud"],
  },
  {
    id: "4",
    title: "Mobile-First Development with React Native",
    date: "2026-03-25",
    time: "18:30 - 21:00",
    location: "Startup Space",
    category: "Mobile",
    attendees: 38,
    maxAttendees: 55,
    image: "https://images.unsplash.com/photo-1626187777040-ffb7cb2c5450?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBjb3dvcmtpbmd8ZW58MXx8fHwxNzcyNDEwODc2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Discover how to build performant cross-platform mobile applications with React Native. Topics include navigation, state management, native modules, and optimizing for iOS and Android.",
    speaker: {
      name: "Priya Patel",
      role: "Mobile Architect @ Spotify",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    },
    tags: ["React Native", "Mobile", "Cross-Platform"],
    featured: true,
  },
  {
    id: "5",
    title: "Full Stack with Next.js 15 & TypeScript",
    date: "2026-03-28",
    time: "19:00 - 21:30",
    location: "Developer Hub",
    category: "Full Stack",
    attendees: 52,
    maxAttendees: 70,
    image: "https://images.unsplash.com/photo-1653387137517-fbc54d488ed8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGphdmFzY3JpcHQlMjBjb2RlfGVufDF8fHx8MTc3MjUyMjYwNHww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Build modern full-stack applications with Next.js 15, App Router, Server Actions, and TypeScript. We'll create a complete application from database to deployment with best practices.",
    speaker: {
      name: "David Kim",
      role: "Full Stack Developer @ Vercel",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
    },
    tags: ["Next.js", "TypeScript", "Full Stack"],
  },
  {
    id: "6",
    title: "Machine Learning in Production with Python",
    date: "2026-04-02",
    time: "18:00 - 20:30",
    location: "AI Research Center",
    category: "AI/ML",
    attendees: 41,
    maxAttendees: 50,
    image: "https://images.unsplash.com/photo-1531539427495-97c44a449837?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwc3RhcnR1cCUyMHRlYW18ZW58MXx8fHwxNzcyNDMyNzExfDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Learn how to deploy and maintain ML models in production environments. Topics include MLOps, model versioning, A/B testing, monitoring, and scaling ML pipelines.",
    speaker: {
      name: "Dr. Emily Watson",
      role: "ML Engineer @ OpenAI",
      avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop",
    },
    tags: ["Machine Learning", "Python", "MLOps"],
  },
  {
    id: "7",
    title: "GraphQL API Design Patterns",
    date: "2026-04-05",
    time: "17:30 - 19:30",
    location: "Tech Hub, Downtown",
    category: "Backend",
    attendees: 24,
    maxAttendees: 45,
    image: "https://images.unsplash.com/photo-1566915896913-549d796d2166?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXZlbG9wZXIlMjBjb2RpbmclMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzcyNDkyMTQyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Master GraphQL schema design, query optimization, and best practices for building efficient APIs. We'll explore real-world patterns and common challenges.",
    speaker: {
      name: "Tom Anderson",
      role: "Backend Lead @ GitHub",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
    },
    tags: ["GraphQL", "API Design", "Backend"],
  },
  {
    id: "8",
    title: "Advanced Vue 3 Composition API",
    date: "2026-04-10",
    time: "19:00 - 21:00",
    location: "Innovation Center",
    category: "Frontend",
    attendees: 19,
    maxAttendees: 35,
    image: "https://images.unsplash.com/photo-1582192904915-d89c7250b235?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwY29uZmVyZW5jZSUyMHByZXNlbnRhdGlvbnxlbnwxfHx8fDE3NzI0NjAxOTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Deep dive into Vue 3's Composition API, composables, and advanced patterns for building maintainable applications. Includes practical examples and live coding.",
    speaker: {
      name: "Sophie Laurent",
      role: "Vue.js Core Team Member",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop",
    },
    tags: ["Vue.js", "Composition API", "Frontend"],
  },
];
