
// src/components/Header.tsx

import Image from "next/image";

interface HeaderProps {
  studentName: string;
  avatar: string;
}

export default function Header({
  studentName,
  avatar,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-[#dceaf0] bg-white/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-6 lg:px-8">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image
            src="/edulens-logo.png"
            alt="EduLens"
            width={32}
            height={32}
            className="h-10 w-10"
            priority
          />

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
