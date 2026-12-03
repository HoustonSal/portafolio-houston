import Link from "next/link";
import { profile } from "@/content/portfolio";
import { LocalClock, MobileBar, SiteNav } from "@/components/SiteNav";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <div className="shell">
        <aside className="rail">
          <Link href="/" className="brand">
            <span className="brand-name">{profile.name}</span>
            <span className="brand-role">{profile.role}</span>
          </Link>
          <SiteNav />
          <div className="rail-foot">
            <LocalClock />
            <p>{profile.location}</p>
          </div>
        </aside>
        <div className="stage">
          <MobileBar />
          <main id="content">{children}</main>
          <footer className="site-footer">
            <p>
              Sample content. Edit <code>content/portfolio.ts</code> and the files in{" "}
              <code>public/images</code>.
            </p>
            <p>
              © {new Date().getFullYear()} {profile.name}
            </p>
          </footer>
        </div>
      </div>
    </>
  );
}
