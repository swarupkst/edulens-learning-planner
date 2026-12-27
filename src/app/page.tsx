
"use client";

import { useState } from "react";

import Header from "@/components/Header";
import StudentProfile from "@/components/StudentProfile";
import LearningPlanView from "@/components/LearningPlan";
import LifeUpdate from "@/components/LifeUpdate";
import PlanComparison from "@/components/PlanComparison";

import { student, initialLearningPlan } from "@/data/student";

import {
  compareLearningPlans,
  generateLearningPlan,
} from "@/lib/plan-generator";

import type {
  LifeUpdate as LifeUpdateData,
  LearningPlan,
  GeneratedLearningPlan,
} from "@/types";

export default function Home() {
  const [lifeUpdate, setLifeUpdate] =
    useState<LifeUpdateData | null>(null);

  const [previousPlan, setPreviousPlan] =
    useState<LearningPlan>(initialLearningPlan);

  const [currentPlan, setCurrentPlan] =
    useState<LearningPlan>(initialLearningPlan);

  const [generatedResult, setGeneratedResult] =
    useState<GeneratedLearningPlan | null>(null);

  // Generate a new learning plan after a life update.
  const handleLifeUpdate = (update: LifeUpdateData) => {
    setPreviousPlan(currentPlan);

    const result = generateLearningPlan(currentPlan, update);

    setLifeUpdate(update);
    setCurrentPlan(result.plan);
    setGeneratedResult(result);
  };

  const handleSkipStep = (stepId: string) => {
    const skippedStep = currentPlan.steps.find(
      (step) => step.id === stepId
    );

    if (!skippedStep) {
      return;
    }

    const updatedPlan: LearningPlan = {
      ...currentPlan,
      id: `plan-${Date.now()}`,
      steps: currentPlan.steps.filter((step) => step.id !== stepId),
    };

    setPreviousPlan(currentPlan);
    setCurrentPlan(updatedPlan);
    setGeneratedResult({
      plan: updatedPlan,
      changes: compareLearningPlans(
        currentPlan,
        updatedPlan,
        `You chose to skip "${skippedStep.title}", so it was removed from your active plan.`
      ),
      summary: `You skipped "${skippedStep.title}". The rest of your learning plan remains unchanged.`,
    });
  };

  // Restore the original learning plan.
  const handleReset = () => {
    setLifeUpdate(null);
    setPreviousPlan(initialLearningPlan);
    setCurrentPlan(initialLearningPlan);
    setGeneratedResult(null);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <Header studentName={student.name} avatar={student.avatar} />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <section className="mb-8">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#176e96]">
            Student Operating System
          </p>

          <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight text-[#17283b] sm:text-5xl">
            Welcome back,{" "}
            <span className="text-[#176e96]">{student.name}</span>
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-7 text-[#66808f]">
            Manage your learning journey and adapt your study plan
            as your priorities change.
          </p>
        </section>

        {/* Student Profile */}
        <section className="mb-8">
          <StudentProfile
            student={{
              ...student,
              weeklyStudyHours:
                lifeUpdate?.weeklyStudyHours ?? student.weeklyStudyHours,
            }}
          />
        </section>

        {/* Current Learning Plan */}
        <section className="mb-8">
          <LearningPlanView
            plan={currentPlan}
            onSkipStep={handleSkipStep}
          />
        </section>

        {/* Life Update Section */}
        <section className="mb-8">
          <LifeUpdate
            key={`${lifeUpdate?.type ?? "initial"}:${lifeUpdate?.weeklyStudyHours ?? student.weeklyStudyHours}:${lifeUpdate?.message ?? ""}`}
            currentHours={
              lifeUpdate?.weeklyStudyHours ??
              student.weeklyStudyHours
            }
            onUpdate={handleLifeUpdate}
          />
        </section>

        {/* Before and After Comparison */}
        {generatedResult && (
          <PlanComparison
            previousPlan={previousPlan}
            updatedPlan={currentPlan}
            result={generatedResult}
          />
        )}

        {/* Reset Button */}
        {generatedResult && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={handleReset}
              className="rounded-xl border border-[#dceaf0] bg-white px-6 py-3 text-sm font-bold text-[#176e96] shadow-sm transition hover:border-[#176e96] hover:shadow-md"
            >
              Reset to Original Plan
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-[#dceaf0] bg-white/80">
        <div className="mx-auto max-w-7xl px-4 py-6 text-center text-sm text-gray-500 sm:px-6 lg:px-8">
          <p>EduLens — AI-powered Student Learning Planner</p>
          <br />
          <p>
    Developed by&nbsp;
  <a
    href="https://www.swarupkst.com"
    className="font-bold text-blue-600 hover:text-blue-800"
  >
     Swarup Biswas
  </a>
</p>
        </div>
      </footer>
    </div>
  );
}
