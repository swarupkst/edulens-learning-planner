
// src/types/index.ts

export interface Student {
  id: string;
  name: string;
  avatar: string;
  currentSkills: string[];
  interests: string[];
  pastProjects: string[];
  careerGoal: string;
  weeklyStudyHours: number;
}

export interface LearningStep {
  id: string;
  title: string;
  description: string;
  estimatedHours: number;
  category: string;
}

export interface LearningPlan {
  id: string;
  title: string;
  steps: LearningStep[];
}


export type LifeUpdateType =
  | "ai-ml"
  | "robotics"
  | "limited-time"
  | "custom";

export interface LifeUpdate {
  type: LifeUpdateType;
  message: string;
  weeklyStudyHours: number;
}


// src/types/index.ts

export interface PlanChange {
  stepId: string;
  status: "new" | "modified" | "removed" | "unchanged";
  reason: string;
}

export interface GeneratedLearningPlan {
  plan: LearningPlan;
  changes: PlanChange[];
  summary: string;
}
