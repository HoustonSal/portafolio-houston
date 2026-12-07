"use client";

import Link from "next/link";
import { useState } from "react";
import type { Hobby } from "@/content/portfolio";
import { SampleFigure } from "@/components/SampleFigure";

export function HobbySpotlight({ hobbies }: { hobbies: Hobby[] }) {
  const [activeSlug, setActiveSlug] = useState(hobbies[0]?.slug ?? "");
  const active = hobbies.find((hobby) => hobby.slug === activeSlug) ?? hobbies[0];

  if (!active) {
    return <p className="empty">Add a hobby in the content file to fill this page.</p>;
  }

  return (
    <div className="hobby-stage">
      <div>
        <SampleFigure
          src={active.image}
          alt={active.imageAlt}
          ratio={active.imageRatio ?? "4 / 3"}
          narrow={active.imageRatio === "3 / 4"}
        />
        <h2 className="cluster">{active.title}</h2>
        <p className="lede cluster">{active.summary}</p>
        <Link className="text-link" href={`/hobbies/${active.slug}`}>
          Open this hobby
        </Link>
      </div>
      <div className="hobby-picks" role="group" aria-label="Choose a hobby">
        {hobbies.map((hobby) => (
          <button
            key={hobby.slug}
            type="button"
            className="hobby-pick"
            aria-pressed={hobby.slug === active.slug}
            onClick={() => setActiveSlug(hobby.slug)}
          >
            <small>{hobby.cadence}</small>
            <strong>{hobby.title}</strong>
          </button>
        ))}
      </div>
    </div>
  );
}
