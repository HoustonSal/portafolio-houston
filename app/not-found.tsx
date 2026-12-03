import Link from "next/link";

export default function NotFound() {
  return (
    <div className="missing">
      <p className="kicker">404</p>
      <h1>That page is not in the portfolio.</h1>
      <p className="lede">The section may have moved. The index on the home page lists everything that is here.</p>
      <Link className="button" href="/">
        Back home
      </Link>
    </div>
  );
}
