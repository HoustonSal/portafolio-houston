import Link from "next/link";

export function DetailPager({
  previous,
  next,
}: {
  previous?: { href: string; label: string };
  next?: { href: string; label: string };
}) {
  if (!previous && !next) return null;

  return (
    <nav className={previous && next ? "pager" : "pager single"} aria-label="More in this section">
      {previous ? (
        <Link href={previous.href}>
          <small>Previous</small>
          <strong>{previous.label}</strong>
        </Link>
      ) : null}
      {next ? (
        <Link href={next.href} className="next">
          <small>Next</small>
          <strong>{next.label}</strong>
        </Link>
      ) : null}
    </nav>
  );
}
