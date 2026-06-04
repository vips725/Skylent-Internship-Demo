export interface Course {
  id: string;
  title: string;
  category: string;
  duration: string;
  rating: number;
  enrolled: number;
  progress: number; // 0-100
  instructor: string;
  instructorBio: string;
  description: string;
  skills: string[];
  thumbnailColor: string;
  modules: {
    id: string;
    title: string;
    lessons: {
      id: string;
      title: string;
      duration: string;
      completed: boolean;
    }[];
  }[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  title: string;
  questionsCount: number;
  timeLimit: number; // in minutes
  difficulty: "Easy" | "Medium" | "Hard";
  subject: string;
  questions: QuizQuestion[];
}

export const mockCourses: Course[] = [
  {
    id: "c1",
    title: "React & TypeScript Mastery",
    category: "Web Dev",
    duration: "42h",
    rating: 4.9,
    enrolled: 12400,
    progress: 68,
    instructor: "Sarah Drasner",
    instructorBio: "Senior Frontend Engineer and international speaker.",
    description: "Master modern React and TypeScript to build scalable, robust applications.",
    skills: ["React", "TypeScript", "State Management", "Component Patterns"],
    thumbnailColor: "bg-blue-500",
    modules: [
      {
        id: "m1",
        title: "Getting Started",
        lessons: [
          { id: "l1", title: "Introduction to TypeScript", duration: "15:00", completed: true },
          { id: "l2", title: "Setup and Configuration", duration: "20:00", completed: true },
        ],
      },
      {
        id: "m2",
        title: "Advanced Components",
        lessons: [
          { id: "l3", title: "Render Props", duration: "25:00", completed: false },
          { id: "l4", title: "Custom Hooks", duration: "30:00", completed: false },
        ],
      },
    ],
  },
  {
    id: "c2",
    title: "Python for Data Science",
    category: "Data Science",
    duration: "38h",
    rating: 4.8,
    enrolled: 9800,
    progress: 30,
    instructor: "Wes McKinney",
    instructorBio: "Creator of pandas, data scientist.",
    description: "Learn Python from the ground up for data analysis and visualization.",
    skills: ["Python", "Pandas", "NumPy", "Data Visualization"],
    thumbnailColor: "bg-green-500",
    modules: [
      {
        id: "m1",
        title: "Python Basics",
        lessons: [
          { id: "l1", title: "Syntax and Types", duration: "20:00", completed: true },
          { id: "l2", title: "Control Flow", duration: "25:00", completed: true },
        ],
      },
    ],
  },
  {
    id: "c3",
    title: "UI/UX Design Fundamentals",
    category: "Design",
    duration: "24h",
    rating: 4.7,
    enrolled: 6200,
    progress: 0,
    instructor: "Gary Hustwit",
    instructorBio: "Independent filmmaker and design enthusiast.",
    description: "A comprehensive guide to creating intuitive user interfaces and experiences.",
    skills: ["Figma", "User Research", "Wireframing", "Prototyping"],
    thumbnailColor: "bg-pink-500",
    modules: [
      {
        id: "m1",
        title: "Design Principles",
        lessons: [
          { id: "l1", title: "Color Theory", duration: "18:00", completed: false },
          { id: "l2", title: "Typography", duration: "22:00", completed: false },
        ],
      },
    ],
  },
  {
    id: "c4",
    title: "Machine Learning with PyTorch",
    category: "AI/ML",
    duration: "56h",
    rating: 4.9,
    enrolled: 4100,
    progress: 0,
    instructor: "Yann LeCun",
    instructorBio: "Chief AI Scientist.",
    description: "Deep dive into building neural networks using PyTorch.",
    skills: ["PyTorch", "Deep Learning", "Neural Networks"],
    thumbnailColor: "bg-purple-500",
    modules: [],
  },
  {
    id: "c5",
    title: "Node.js Backend Architecture",
    category: "Backend",
    duration: "31h",
    rating: 4.6,
    enrolled: 7300,
    progress: 0,
    instructor: "Ryan Dahl",
    instructorBio: "Software engineer and creator of Node.js.",
    description: "Build robust backend architectures using Node.js.",
    skills: ["Node.js", "Express", "API Design", "Architecture"],
    thumbnailColor: "bg-emerald-500",
    modules: [],
  },
  {
    id: "c6",
    title: "AWS Cloud Practitioner",
    category: "Cloud",
    duration: "28h",
    rating: 4.8,
    enrolled: 15000,
    progress: 0,
    instructor: "Jeff Barr",
    instructorBio: "Cloud evangelist.",
    description: "Prepare for the AWS Cloud Practitioner certification.",
    skills: ["AWS", "Cloud Computing", "Infrastructure"],
    thumbnailColor: "bg-orange-500",
    modules: [],
  },
  {
    id: "c7",
    title: "Figma Advanced Techniques",
    category: "Design",
    duration: "18h",
    rating: 4.7,
    enrolled: 3900,
    progress: 0,
    instructor: "Figma Team",
    instructorBio: "Official Figma instructors.",
    description: "Master variables, auto-layout, and advanced prototyping.",
    skills: ["Figma", "Design Systems", "Prototyping"],
    thumbnailColor: "bg-rose-500",
    modules: [],
  },
  {
    id: "c8",
    title: "SQL & Database Design",
    category: "Backend",
    duration: "22h",
    rating: 4.5,
    enrolled: 8700,
    progress: 0,
    instructor: "Michael Stonebraker",
    instructorBio: "Database researcher.",
    description: "Learn robust database design and SQL fundamentals.",
    skills: ["SQL", "PostgreSQL", "Database Design"],
    thumbnailColor: "bg-slate-500",
    modules: [],
  },
];

export const mockQuizzes: Quiz[] = [
  {
    id: "q1",
    title: "JavaScript Fundamentals Quiz",
    questionsCount: 10,
    timeLimit: 15,
    difficulty: "Medium",
    subject: "JavaScript",
    questions: [
      {
        id: "qq1",
        question: "What is the output of `typeof null` in JavaScript?",
        options: ["'null'", "'object'", "'undefined'", "throws an error"],
        correctAnswerIndex: 1,
        explanation: "In JavaScript, typeof null returns 'object'. This is considered a historical bug in the language.",
      },
      {
        id: "qq2",
        question: "Which keyword is used to declare a block-scoped variable that cannot be reassigned?",
        options: ["var", "let", "const", "static"],
        correctAnswerIndex: 2,
        explanation: "The `const` keyword declares a block-scoped local variable that cannot be reassigned.",
      },
      {
        id: "qq3",
        question: "What does `Array.isArray([])` return?",
        options: ["true", "false", "undefined", "'array'"],
        correctAnswerIndex: 0,
        explanation: "Array.isArray() correctly identifies arrays and returns true.",
      },
    ],
  },
  {
    id: "q2",
    title: "CSS Layout Mastery",
    questionsCount: 8,
    timeLimit: 10,
    difficulty: "Easy",
    subject: "CSS",
    questions: [],
  },
  {
    id: "q3",
    title: "React Hooks Deep Dive",
    questionsCount: 12,
    timeLimit: 20,
    difficulty: "Hard",
    subject: "React",
    questions: [],
  },
  {
    id: "q4",
    title: "Python Data Structures",
    questionsCount: 10,
    timeLimit: 15,
    difficulty: "Medium",
    subject: "Python",
    questions: [],
  },
  {
    id: "q5",
    title: "Git & Version Control",
    questionsCount: 8,
    timeLimit: 10,
    difficulty: "Easy",
    subject: "Tools",
    questions: [],
  },
];

export const mockCertificates = [
  { id: "cert1", courseId: "c1", title: "React & TypeScript Mastery", date: "2025-01-15", locked: false },
  { id: "cert2", courseId: "c2", title: "Python for Data Science", date: "2025-02-10", locked: true },
  { id: "cert3", courseId: "c3", title: "UI/UX Design Fundamentals", date: "2025-02-28", locked: true },
];

export const mockProgressData = [
  { day: "Mon", hours: 2.5 },
  { day: "Tue", hours: 3.8 },
  { day: "Wed", hours: 1.2 },
  { day: "Thu", hours: 4.5 },
  { day: "Fri", hours: 2.0 },
  { day: "Sat", hours: 5.5 },
  { day: "Sun", hours: 4.0 },
];

export const mockSkillsData = [
  { subject: "Frontend", A: 120, fullMark: 150 },
  { subject: "Backend", A: 98, fullMark: 150 },
  { subject: "Design", A: 86, fullMark: 150 },
  { subject: "DevOps", A: 50, fullMark: 150 },
  { subject: "Data", A: 75, fullMark: 150 },
];
