"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/", label: "Home", icon: "🏠" },
  { href: "/syllabus", label: "Syllabus", icon: "📅" },
  { href: "/topics", label: "Topics", icon: "📚" },
  { href: "/prerequisites", label: "Prerequisites", icon: "🧩" },
  { href: "/exercises", label: "Exercises", icon: "✏️" },
  { href: "/youtube", label: "YouTube", icon: "▶️" },
  { href: "/project", label: "Project", icon: "🚀" },
  { href: "/exam", label: "Exam Prep", icon: "🎯" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-slate-200/80 bg-white">
      <div className="border-b border-slate-100 px-5 py-6">
        <Link href="/" className="block">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand">
            OVGU · SoSe 26
          </p>
          <h1 className="mt-1 text-lg font-bold leading-tight text-ink">
            HCAI Study Hub
          </h1>
        </Link>
      </div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-4">
        {nav.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                active
                  ? "bg-brand-light text-brand-dark"
                  : "text-ink-muted hover:bg-surface-muted hover:text-ink"
              }`}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-slate-100 p-4">
        <p className="text-xs text-ink-faint">
          Deploy on{" "}
          <a
            href="https://vercel.com"
            className="text-brand hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            Vercel
          </a>
        </p>
      </div>
    </aside>
  );
}
