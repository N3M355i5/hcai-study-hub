import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-surface-muted">
      <Sidebar />
      <main className="ml-64 min-h-screen">
        <div className="mx-auto max-w-5xl px-8 py-10">{children}</div>
      </main>
    </div>
  );
}

export function PageHeader({
  title,
  description,
  badge,
}: {
  title: string;
  description?: string;
  badge?: string;
}) {
  return (
    <header className="mb-8">
      {badge && (
        <span className="badge mb-3 bg-brand-light text-brand-dark">
          {badge}
        </span>
      )}
      <h1 className="text-3xl font-bold tracking-tight text-ink">{title}</h1>
      {description && (
        <p className="mt-2 max-w-2xl text-lg text-ink-muted">{description}</p>
      )}
    </header>
  );
}
