
// src/components/LifeUpdate.tsx

"use client";

import { useState } from "react";

import {
  Brain,
  Bot,
  Clock,
  Sparkles,
  Send,
} from "lucide-react";

import type {
  LifeUpdate as LifeUpdateData,
  LifeUpdateType,
} from "@/types";

interface LifeUpdateProps {
  currentHours: number;
  onUpdate: (update: LifeUpdateData) => void;
}

const scenarios: {
  type: LifeUpdateType;
  title: string;
  description: string;
  message: string;
  icon: typeof Brain;
  weeklyStudyHours?: number;
}[] = [
  {
    type: "ai-ml",
    title: "Explore AI & Machine Learning",
    description: "I am interested in AI and Machine Learning.",
    message:
      "I am now interested in Artificial Intelligence and Machine Learning.",
    icon: Brain,
  },
  {
    type: "robotics",
    title: "Explore Robotics",
    description: "I want to learn Robotics and hardware.",
    message:
      "I want to explore Robotics and hardware engineering.",
    icon: Bot,
  },
  {
    type: "limited-time",
    title: "Limited Study Time",
    description: "I have less time available for studying.",
    message:
      "I have only 8 hours per week to study now.",
    icon: Clock,
    weeklyStudyHours: 8,
  },
];

export default function LifeUpdate({
  currentHours,
  onUpdate,
}: LifeUpdateProps) {

  const [selectedScenario, setSelectedScenario] =
    useState<LifeUpdateType | null>(null);

  const [message, setMessage] = useState("");

  const [weeklyHours, setWeeklyHours] =
    useState(currentHours);

  const [error, setError] = useState("");

  const [isLoading, setIsLoading] = useState(false);

  function handleScenarioSelect(
    scenario: (typeof scenarios)[number]
  ) {
    setSelectedScenario(scenario.type);
    setMessage(scenario.message);
    if (typeof scenario.weeklyStudyHours === "number") {
      setWeeklyHours(scenario.weeklyStudyHours);
    }
    setError("");
  }

  function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!message.trim()) {
      setError("Please select a scenario or describe your update.");
      return;
    }

    if (weeklyHours < 1 || weeklyHours > 168) {
      setError("Please enter between 1 and 168 hours.");
      return;
    }

    setError("");
    setIsLoading(true);

    const update: LifeUpdateData = {
      type: selectedScenario ?? "custom",
      message: message.trim(),
      weeklyStudyHours: weeklyHours,
    };

    // Simulate a short processing delay
    window.setTimeout(() => {
      onUpdate(update);
      setIsLoading(false);
    }, 500);
  }

  return (
    <section className="rounded-lg border border-[#dceaf0] bg-white p-6 shadow-[0_12px_35px_rgba(23,110,150,0.07)]">

      {/* Heading */}
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-lg bg-[#edf5f8] p-3 text-[#176e96]">
          <Sparkles size={22} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Life Update
          </h2>
          <p className="text-sm text-slate-500">
            Tell us what has changed in your journey.
          </p>
        </div>
      </div>

      {/* Scenarios */}
      <div className="mb-5 space-y-3">
        <p className="text-sm font-semibold text-slate-700">
          Choose a sample scenario
        </p>

        {scenarios.map((scenario) => {
          const Icon = scenario.icon;

          const isSelected =
            selectedScenario === scenario.type;

          return (
            <button
              key={scenario.type}
              type="button"
              onClick={() => handleScenarioSelect(scenario)}
              aria-pressed={isSelected}
              className={`flex w-full items-center gap-3 rounded-lg border p-4 text-left transition ${
                isSelected
                  ? "border-[#176e96] bg-[#edf8fa] ring-1 ring-[#176e96]"
                  : "border-[#dceaf0] hover:border-[#1db9c7] hover:bg-[#f7fbfd]"
              }`}
            >
              <div className="rounded-lg border border-[#dceaf0] bg-white p-2 text-[#176e96]">
                <Icon size={20} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-800">
                  {scenario.title}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {scenario.description}
                </p>
              </div>

              {isSelected && (
                <span className="text-xs font-bold text-[#176e96]">
                  Selected
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Custom Message */}
      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label
            htmlFor="life-update"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Describe your update
          </label>

          <textarea
            id="life-update"
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              setSelectedScenario(null);
              setError("");
            }}
            rows={3}
            maxLength={300}
            placeholder="Tell us about your new interests, goals or schedule..."
            className="w-full resize-none rounded-lg border border-[#dceaf0] p-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#176e96] focus:ring-2 focus:ring-[#d8eef4]"
          />

          <p className="mt-1 text-right text-xs text-slate-400">
            {message.length}/300 characters
          </p>
        </div>

        {/* Weekly Study Hours */}
        <div>
          <label
            htmlFor="study-hours"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Available weekly study hours
          </label>

          <div className="flex items-center gap-3">
            <input
              id="study-hours"
              type="number"
              min="1"
              max="168"
              value={weeklyHours}
              onChange={(event) =>
                setWeeklyHours(Number(event.target.value))
              }
              className="w-24 rounded-lg border border-[#dceaf0] px-3 py-2 text-sm outline-none focus:border-[#176e96] focus:ring-2 focus:ring-[#d8eef4]"
            />

            <span className="text-sm text-slate-500">
              hours per week
            </span>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#ff7a32] px-5 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(255,122,50,0.20)] transition hover:bg-[#ed681f] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Processing...
            </>
          ) : (
            <>
              <Send size={17} />
              Update My Learning Plan
            </>
          )}
        </button>

      </form>
    </section>
  );
}
