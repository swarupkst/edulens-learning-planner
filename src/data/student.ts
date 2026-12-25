
// src/data/student.ts

import type { Student, LearningPlan } from "@/types";

// Fictional Student Profile
export const student: Student = {
  id: "student-001",
  name: "Alex Morgan",
  avatar: "AM",

  currentSkills: [
    "HTML",
    "CSS",
    "JavaScript",
    "Basic Git",
  ],

  interests: [
    "Web Development",
    "UI/UX Design",
    "Technology",
  ],

  pastProjects: [
    "Responsive personal portfolio",
    "JavaScript task tracker",
  ],

  careerGoal: "Frontend Engineer",

  weeklyStudyHours: 15,
};

// Initial Learning Plan
export const initialLearningPlan: LearningPlan = {
  id: "plan-001",
  title: "Frontend Development Roadmap",

  steps: [
    {
      id: "step-001",
      title: "Master Advanced JavaScript",
      description:
        "Learn ES6+, asynchronous programming, promises and modern JavaScript concepts.",

      estimatedHours: 12,
      category: "Programming",
    },

    {
      id: "step-002",
      title: "Learn React.js Fundamentals",
      description:
        "Understand components, props, state, hooks and component-based architecture.",

      estimatedHours: 18,
      category: "Frontend Development",
    },

    {
      id: "step-003",
      title: "Build a Portfolio Project",
      description:
        "Create and deploy a responsive portfolio application using React.js.",

      estimatedHours: 15,
      category: "Practical Project",
    },
  ],
};
