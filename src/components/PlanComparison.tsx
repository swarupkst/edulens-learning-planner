
import type {
  LearningPlan,
  GeneratedLearningPlan,
  PlanChange,
} from "@/types";

interface PlanComparisonProps {
  previousPlan: LearningPlan;
  updatedPlan: LearningPlan;
  result: GeneratedLearningPlan;
}

const statusConfig = {
  new: {
    label: "New",
    className: "bg-green-100 text-green-700",
  },
  modified: {
    label: "Modified",
    className: "bg-amber-100 text-amber-700",
  },
  removed: {
    label: "Removed",
    className: "bg-red-100 text-red-700",
  },
  unchanged: {
    label: "Unchanged",
    className: "bg-gray-100 text-gray-700",
  },
};

function getChange(
  stepId: string,
  changes: PlanChange[]
): PlanChange | undefined {
  return changes.find((change) => change.stepId === stepId);
}

export default function PlanComparison({
  previousPlan,
  updatedPlan,
  result,
}: PlanComparisonProps) {
  const counts = {
    new: result.changes.filter(
      (item) => item.status === "new"
    ).length,

    modified: result.changes.filter(
      (item) => item.status === "modified"
    ).length,

    removed: result.changes.filter(
      (item) => item.status === "removed"
    ).length,

    unchanged: result.changes.filter(
      (item) => item.status === "unchanged"
    ).length,
  };

  const renderStep = (
    step: LearningPlan["steps"][number],
    side: "previous" | "updated"
  ) => {
    const change = getChange(step.id, result.changes);

    const status = change?.status ?? "unchanged";
    const config = statusConfig[status];

    let statusLabel = config.label;

    if (side === "previous" && status === "modified") {
      statusLabel = "Previous Version";
    }

    return (
      <div
        key={`${side}-${step.id}`}
        className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h4 className="font-semibold text-gray-900">
            {step.title}
          </h4>

          <span
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${config.className}`}
          >
            {statusLabel}
          </span>
        </div>

        <p className="mt-2 text-sm leading-6 text-gray-600">
          {step.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-md bg-gray-100 px-3 py-1 text-xs text-gray-600">
            {step.category}
          </span>

          <span className="rounded-md bg-gray-100 px-3 py-1 text-xs text-gray-600">
            {step.estimatedHours} hours
          </span>
        </div>

        {change?.reason && (
          <div className="mt-4 border-t border-gray-100 pt-3">
            <p className="text-xs font-semibold text-gray-700">
              Reason for change
            </p>

            <p className="mt-1 text-sm leading-6 text-gray-600">
              {change.reason}
            </p>
          </div>
        )}
      </div>
    );
  };

  const statusItems = [
    { key: "new", label: "New", value: counts.new },
    {
      key: "modified",
      label: "Modified",
      value: counts.modified,
    },
    {
      key: "removed",
      label: "Removed",
      value: counts.removed,
    },
    {
      key: "unchanged",
      label: "Unchanged",
      value: counts.unchanged,
    },
  ] as const;

  return (
    <section className="mt-10 space-y-6">
      {/* Section Heading */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Plan Comparison
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Compare your previous learning plan with the updated
          version.
        </p>
      </div>

      {/* Change Summary */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
        <h3 className="text-lg font-semibold text-gray-900">
          Change Summary
        </h3>

        <p className="mt-2 text-sm leading-6 text-gray-600">
          {result.summary}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {statusItems.map((item) => (
            <div
              key={item.key}
              className="rounded-xl bg-gray-50 p-4"
            >
              <p className="text-sm text-gray-500">
                {item.label}
              </p>

              <p className="mt-2 text-2xl font-bold text-gray-900">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Plan Comparison Columns */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Previous Plan */}
        <div className="space-y-4">
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Before Update
            </p>

            <h3 className="mt-1 text-lg font-bold text-gray-900">
              {previousPlan.title}
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              {previousPlan.steps.length} learning steps
            </p>
          </div>

          {previousPlan.steps.length > 0 ? (
            previousPlan.steps.map((step) =>
              renderStep(step, "previous")
            )
          ) : (
            <p className="rounded-xl border border-dashed p-5 text-center text-sm text-gray-500">
              No previous learning steps.
            </p>
          )}
        </div>

        {/* Updated Plan */}
        <div className="space-y-4">
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              After Update
            </p>

            <h3 className="mt-1 text-lg font-bold text-gray-900">
              {updatedPlan.title}
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              {updatedPlan.steps.length} learning steps
            </p>
          </div>

          {updatedPlan.steps.length > 0 ? (
            updatedPlan.steps.map((step) =>
              renderStep(step, "updated")
            )
          ) : (
            <p className="rounded-xl border border-dashed p-5 text-center text-sm text-gray-500">
              No updated learning steps.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
