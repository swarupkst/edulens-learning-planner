
// src/components/StudentProfile.tsx

import {
  BriefcaseBusiness,
  Clock3,
  Code2,
  FolderKanban,
  Heart,
} from "lucide-react";

import type { Student } from "@/types";

interface StudentProfileProps {
  student: Student;
}

export default function StudentProfile({
  student,
}: StudentProfileProps) {
  return (
    <section className="rounded-lg border border-[#dceaf0] bg-white p-6 shadow-[0_12px_35px_rgba(23,110,150,0.07)]">

      {/* Profile Heading */}
      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-[#edf5f8] text-xl font-black text-[#176e96]">
          {student.avatar}
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-900">
            {student.name}
          </h2>
          <p className="text-sm text-slate-500">
            Student Learning Profile
          </p>
        </div>
      </div>

      {/* Career and Study Hours */}
      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

        <div className="rounded-lg border border-[#dceaf0] bg-[#f7fbfd] p-4">
          <div className="mb-2 flex items-center gap-2 text-[#176e96]">
            <BriefcaseBusiness size={18} />
            <span className="text-sm font-medium">
              Career Goal
            </span>
          </div>

          <p className="font-semibold text-slate-900">
            {student.careerGoal}
          </p>
        </div>

        <div className="rounded-lg border border-[#dceaf0] bg-[#f7fbfd] p-4">
          <div className="mb-2 flex items-center gap-2 text-[#176e96]">
            <Clock3 size={18} />
            <span className="text-sm font-medium">
              Weekly Study Time
            </span>
          </div>

          <p className="font-semibold text-slate-900">
            {student.weeklyStudyHours} Hours
          </p>
        </div>

      </div>

      {/* Skills */}
      <div className="mb-5">
        <div className="mb-3 flex items-center gap-2">
          <Code2 size={18} className="text-slate-500" />
          <h3 className="font-semibold text-slate-800">
            Current Skills
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {student.currentSkills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-[#dceaf0] bg-[#edf5f8] px-3 py-1.5 text-xs font-bold text-[#176e96]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Interests */}
      <div className="mb-5">
        <div className="mb-3 flex items-center gap-2">
          <Heart size={18} className="text-slate-500" />
          <h3 className="font-semibold text-slate-800">
            Interests
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {student.interests.map((interest) => (
            <span
              key={interest}
              className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700"
            >
              {interest}
            </span>
          ))}
        </div>
      </div>

      {/* Past Projects */}
<div>
  <div className="mb-3 flex items-center gap-2">
    <FolderKanban size={18} className="text-slate-500" />
    <h3 className="font-semibold text-slate-800">
      Past Projects
    </h3>
  </div>

  <ul className="space-y-2">
    {(student.pastProjects ?? []).map((project) => (
      <li
        key={project}
        className="text-sm text-slate-600"
      >
        • {project}
      </li>
    ))}
  </ul>
</div>

    </section>
  );
}
