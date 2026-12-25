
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
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header studentName={student.name} avatar={student.avatar} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <section className="mb-8">
          <p className="text-sm font-medium text-blue-600">
            Student Operating System
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
            Welcome back, {student.name}!
          </h1>

          <p className="mt-2 text-gray-600">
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
              className="rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:border-gray-400 hover:bg-gray-100"
            >
              Reset to Original Plan
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 text-center text-sm text-gray-500 sm:px-6 lg:px-8">
          EduLens — AI-powered Student Learning Planner
        </div>
      </footer>
    </div>
  );
}
