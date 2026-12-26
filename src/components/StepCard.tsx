
// src/components/StepCard.tsx

import { Clock3, BookOpen } from "lucide-react";

import type { LearningStep } from "@/types";

interface StepCardProps {
  step: LearningStep;
  index: number;
  onSkip: () => void;
}

export default function StepCard({
  step,
  index,
  onSkip,
}: StepCardProps) {
  return (
    <article className="flex gap-4 rounded-lg border border-[#dceaf0] bg-white p-4 transition hover:border-[#1db9c7] hover:shadow-[0_8px_24px_rgba(23,110,150,0.08)]">

      {/* Step Number */}
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#edf5f8] font-black text-[#176e96]">
        {String(index + 1).padStart(2, "0")}
      </div>

      {/* Step Details */}
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-slate-900">
          {step.title}
        </h3>

        <p className="mt-1 text-sm leading-6 text-slate-500">
          {step.description}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-1.5 text-xs text-slate-500">
            <BookOpen size={14} />
            {step.category}
          </span>

          <span className="flex items-center gap-1.5 text-xs text-slate-500">
            <Clock3 size={14} />
            {step.estimatedHours} hours
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onSkip}
        aria-label={`Skip ${step.title}`}
        className="self-start rounded-lg px-3 py-2 text-sm font-medium text-slate-500 transition hover:bg-red-50 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        Skip
      </button>

    </article>
  );
}
