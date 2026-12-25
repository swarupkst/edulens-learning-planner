
// src/components/LearningPlan.tsx

import { Route, Sparkles } from "lucide-react";

import type { LearningPlan } from "@/types";
import StepCard from "./StepCard";

interface LearningPlanProps {
  plan: LearningPlan;
  onSkipStep: (stepId: string) => void;
}

export default function LearningPlanView({
  plan,
  onSkipStep,
}: LearningPlanProps) {
  const totalHours = plan.steps.reduce(
    (total, step) => total + step.estimatedHours,
    0
  );

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      {/* Heading */}
      <div className="mb-2 flex items-center gap-2">
        <div className="rounded-lg bg-blue-100 p-2 text-blue-700">
          <Route size={20} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Your Learning Roadmap
          </h2>
          <p className="text-sm text-slate-500">
            Your next recommended learning steps
          </p>
        </div>
      </div>

      {/* Summary */}
      <div className="my-5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-4">
        <div>
          <p className="text-xs text-slate-500">
            Current Learning Plan
          </p>
          <p className="font-semibold text-slate-800">
            {plan.title}
          </p>
        </div>

        <div className="text-right">
          <p className="text-xs text-slate-500">
            Total Estimated Time
          </p>
          <p className="font-bold text-blue-700">
            {totalHours} Hours
          </p>
        </div>
      </div>

      {/* Learning Steps */}
      <div className="space-y-3">
        {plan.steps.length > 0 ? (
          plan.steps.map((step, index) => (
            <StepCard
              key={step.id}
              step={step}
              index={index}
              onSkip={() => onSkipStep(step.id)}
            />
          ))
        ) : (
          <p className="rounded-xl border border-dashed border-slate-300 p-5 text-center text-sm text-slate-500">
            You have skipped every step. Choose a life update to build a new plan.
          </p>
        )}
      </div>

      {/* Footer */}
      <div className="mt-5 flex items-start gap-2 rounded-xl border border-blue-100 bg-blue-50 p-4">
        <Sparkles
          size={18}
          className="mt-0.5 shrink-0 text-blue-600"
        />

        <p className="text-sm leading-6 text-blue-800">
          Your learning roadmap can adapt when your
          interests, goals or available study time change.
        </p>
      </div>

    </section>
  );
}
