import Image from "next/image";

/** Copyright line shown at the bottom of every page. */
export default function Copyright({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400 ${className}`}>
      <Image src="/black-ninja.svg" alt="" width={33} height={36} unoptimized />
      <p>
        &copy; {new Date().getFullYear()} <span className="font-semibold text-slate-600 dark:text-slate-300">Masked Group</span>. All rights reserved.
      </p>
    </div>
  );
}
