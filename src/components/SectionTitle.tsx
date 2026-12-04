import type { ReactNode } from "react";

export default function SectionTitle({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-12 max-w-2xl">
      <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">{title}</h2>
      {children && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{children}</p>}
    </div>
  );
}
