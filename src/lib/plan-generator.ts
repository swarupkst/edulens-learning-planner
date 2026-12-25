
// src/lib/plan-generator.ts

import type {
  LearningPlan,
  LearningStep,
  LifeUpdate,
  GeneratedLearningPlan,
  PlanChange,
} from "@/types";

// Generate a unique ID for generated steps
function createStep(
  id: string,
  title: string,
  description: string,
  estimatedHours: number,
  category: string
): LearningStep {
  return {
    id,
    title,
    description,
    estimatedHours,
    category,
  };
}

// AI / Machine Learning Roadmap
const aiSteps: LearningStep[] = [
  createStep(
    "ai-step-001",
    "Learn Python Fundamentals",
    "Understand Python syntax, data structures, functions and essential libraries.",
    10,
    "Programming"
  ),
  createStep(
    "ai-step-002",
    "Study Machine Learning Basics",
    "Explore supervised learning, unsupervised learning and model evaluation.",
    15,
    "Artificial Intelligence"
  ),
  createStep(
    "ai-step-003",
    "Build a Simple ML Project",
    "Apply machine learning concepts to a small dataset and build a predictive model.",
    12,
    "Practical Project"
  ),
];

// Robotics Roadmap
const roboticsSteps: LearningStep[] = [
  createStep(
    "robotics-step-001",
    "Learn Electronics Fundamentals",
    "Understand voltage, current, resistors and basic electronic circuits.",
    10,
    "Electronics"
  ),
  createStep(
    "robotics-step-002",
    "Explore Microcontrollers",
    "Learn the basics of Arduino, sensors and hardware programming.",
    15,
    "Robotics"
  ),
  createStep(
    "robotics-step-003",
    "Build a Basic Robotics Project",
    "Create a simple sensor-based robotic prototype.",
    15,
    "Practical Project"
  ),
];

export function compareLearningPlans(
  previousPlan: LearningPlan,
  updatedPlan: LearningPlan,
  reason: string
): PlanChange[] {
  const changes = updatedPlan.steps.map((step): PlanChange => {
    const previousStep = previousPlan.steps.find(
      (item) => item.id === step.id
    );

    if (!previousStep) {
      return { stepId: step.id, status: "new", reason };
    }

    const unchanged =
      previousStep.title === step.title &&
      previousStep.description === step.description &&
      previousStep.estimatedHours === step.estimatedHours &&
      previousStep.category === step.category;

    return {
      stepId: step.id,
      status: unchanged ? "unchanged" : "modified",
      reason: unchanged
        ? "This learning step remains unchanged."
        : reason,
    };
  });

  for (const step of previousPlan.steps) {
    if (!updatedPlan.steps.some((item) => item.id === step.id)) {
      changes.push({ stepId: step.id, status: "removed", reason });
    }
  }

  return changes;
}

// Limited Study Time Roadmap
function createLimitedTimePlan(
  originalPlan: LearningPlan,
  weeklyHours: number
): LearningStep[] {
  // Keep the most relevant original tasks
  const prioritizedSteps = [...originalPlan.steps]
    .sort((a, b) => a.estimatedHours - b.estimatedHours)
    .slice(0, 3);

  // Adjust the scope according to available study time
  return prioritizedSteps.map((step) => ({
    ...step,
    estimatedHours: Math.max(
      2,
      Math.min(
        step.estimatedHours,
        Math.round(weeklyHours * 0.75)
      )
    ),
    description:
      `Focus on the essential concepts with a smaller, manageable learning scope. ${step.description}`,
  }));
}

// Main Plan Generator
export function generateLearningPlan(
  originalPlan: LearningPlan,
  update: LifeUpdate
): GeneratedLearningPlan {

  let newSteps: LearningStep[];
  let summary: string;
  let reason: string;

  switch (update.type) {

    case "ai-ml":
      newSteps = aiSteps;
      summary =
        "Your roadmap now focuses on Artificial Intelligence and Machine Learning.";
      reason =
        "Your new interest in AI/ML requires Python and machine learning foundations.";
      break;

    case "robotics":
      newSteps = roboticsSteps;
      summary =
        "Your roadmap now focuses on Robotics and hardware development.";
      reason =
        "Your interest in Robotics requires electronics and microcontroller knowledge.";
      break;

    case "limited-time":
      newSteps = createLimitedTimePlan(
        originalPlan,
        update.weeklyStudyHours
      );

      summary =
        `Your learning plan has been adjusted for ${update.weeklyStudyHours} available study hours per week.`;

      reason =
        "Your reduced availability requires a more focused and manageable learning scope.";
      break;

    default:
      // For custom updates, preserve the current roadmap.
      newSteps = originalPlan.steps.map((step) => ({ ...step }));

      summary =
        "Your update has been received. Your existing roadmap is preserved until a specific learning direction is selected.";

      reason =
        "This custom update does not match a predefined learning scenario, so the current roadmap remains unchanged.";
  }


  const generatedPlan: LearningPlan = {
    id: `plan-${Date.now()}`,
    title:
      update.type === "ai-ml"
        ? "AI & Machine Learning Roadmap"
        : update.type === "robotics"
          ? "Robotics Learning Roadmap"
          : update.type === "limited-time"
            ? "Focused Learning Roadmap"
            : originalPlan.title,
    steps: newSteps,
  };

  return {
    plan: generatedPlan,
    changes: compareLearningPlans(originalPlan, generatedPlan, reason),
    summary,
  };
}
