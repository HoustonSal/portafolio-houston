"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Experience } from "@/content/portfolio";
import { SampleFigure } from "@/components/SampleFigure";

const filters = ["All", "Frontend", "Full stack", "Leadership", "Backend"] as const;
type Filter = (typeof filters)[number];

export function ExperienceBrowser({ roles }: { roles: Experience[] }) {
  const [focus, setFocus] = useState<Filter>("All");
  const visible = useMemo(
    () => (focus === "All" ? roles : roles.filter((role) => role.focus === focus)),
    [focus, roles],
  );

  return (
    <div>
      <div className="toolbar">
        <div className="filters" role="group" aria-label="Filter roles by focus">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              className="filter-btn"
              aria-pressed={focus === item}
              onClick={() => setFocus(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <p className="count">
          Showing {visible.length} of {roles.length}
        </p>
      </div>
      {visible.length === 0 ? (
        <p className="empty">No roles match this focus.</p>
      ) : (
        <ol className="timeline">
          {visible.map((role) => (
            <li key={role.slug}>
              <article className="role-card">
                <p className="role-when">
                  {role.start} — {role.end}
                  <br />
                  {role.focus}
                </p>
                <div>
                  <h2>{role.role}</h2>
                  <p className="role-company">
                    {role.company} · {role.location}
                  </p>
                  <p>{role.summary}</p>
                  <Link className="text-link" href={`/experience/${role.slug}`}>
                    Read this role
                  </Link>
                </div>
                <SampleFigure src={role.image} alt={role.imageAlt} ratio="1 / 1" />
              </article>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
