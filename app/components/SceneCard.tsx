"use client";

import { useMemo } from "react";

type SceneCardProps = {
  role: string;
  title: string;
  lines: string[];
  emphasis?: number[];
};

export function SceneCard({ role, title, lines, emphasis = [] }: SceneCardProps) {
  const highlighted = useMemo(() => new Set(emphasis), [emphasis]);

  return (
    <article className="scene-card" aria-label={`${role} scene`}>
      <span className="role">{role}</span>
      <h2>{title}</h2>
      {lines.map((line, index) => (
        <p key={index} className={highlighted.has(index) ? "whisper" : undefined}>
          {line}
        </p>
      ))}
    </article>
  );
}
