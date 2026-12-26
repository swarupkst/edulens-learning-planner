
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
    <section className="rounded-lg border border-[#dceaf0] bg-white p-6 shadow-[0_12px_35px_rgba(23,110,150,0.07)]">

      {/* Heading */}
      <div className="mb-2 flex items-center gap-2">
        <div className="rounded-lg bg-[#edf5f8] p-2 text-[#176e96]">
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
      <div className="my-5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#dceaf0] bg-[#f7fbfd] p-4">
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
          <p className="font-black text-[#176e96]">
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
      <div className="mt-5 flex items-start gap-2 rounded-lg border border-[#dceaf0] bg-[#edf8fa] p-4">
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
