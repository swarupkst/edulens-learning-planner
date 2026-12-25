
// src/components/Header.tsx

import { GraduationCap } from "lucide-react";

interface HeaderProps {
  studentName: string;
  avatar: string;
}

export default function Header({
  studentName,
  avatar,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="rounded-xl bg-blue-600 p-2">
            <GraduationCap className="h-6 w-6 text-white" />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              EduLens
            </h1>
            <p className="text-xs text-slate-500">
              Student Learning Planner
            </p>
          </div>
        </div>

        {/* Student Info */}
        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-semibold text-slate-800">
              {studentName}
            </p>
            <p className="text-xs text-slate-500">
              Student Account
            </p>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
            {avatar}
          </div>
        </div>

      </div>
    </header>
  );
}
