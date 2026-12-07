"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Certificate } from "@/content/portfolio";

const filters = ["All", "Interface", "Backend", "Cloud", "Data", "Security", "Delivery"] as const;
type Filter = (typeof filters)[number];

export function CertificateBrowser({ items }: { items: Certificate[] }) {
  const [category, setCategory] = useState<Filter>("All");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const haystack = [item.title, item.issuer, item.year, item.category, ...item.skills]
        .join(" ")
        .toLowerCase();
      const matchesQuery = needle.length === 0 || haystack.includes(needle);
      return matchesCategory && matchesQuery;
    });
  }, [category, items, query]);

  return (
    <div>
      <div className="toolbar">
        <div className="filters" role="group" aria-label="Filter certificates by category">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              className="filter-btn"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="search-label">
          Search certificates
          <input
            className="search"
            type="search"
            value={query}
            placeholder="Issuer, skill, year"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </div>
      <p className="count">
        Showing {visible.length} of {items.length}
      </p>
      {visible.length === 0 ? (
        <p className="empty">No certificates match that filter.</p>
      ) : (
        <div className="cert-grid">
          {visible.map((item) => (
            <article key={item.slug} className="cert-card">
              <Image src={item.image} alt={item.imageAlt} width={160} height={160} unoptimized />
              <div>
                <p className="cert-meta">
                  {item.year} · {item.category}
                </p>
                <h2>
                  <Link href={`/certificates/${item.slug}`}>{item.title}</Link>
                </h2>
                <p className="cert-meta">{item.issuer}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
