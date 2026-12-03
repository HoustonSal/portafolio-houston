import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SampleFigure } from "@/components/SampleFigure";
import { about, facts, profile, skillGroups } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Personal",
  description: "Sample personal information, skills, and contact details.",
};

function FactValue({ label, value }: { label: string; value: string }) {
  if (label === "Email") {
    return <a href={`mailto:${value}`}>{value}</a>;
  }
  if (label === "Phone") {
    return <a href={`tel:${value.replace(/[^\d+]/g, "")}`}>{value}</a>;
  }
  return value;
}

export default function PersonalPage() {
  return (
    <>
      <PageHeader
        index="01"
        kicker="Personal"
        title={
          <>
            A person, not only <em>a stack.</em>
          </>
        }
        lede="Sample personal page. Replace the portrait, the facts, and the three biography paragraphs with your own."
      />
      <div className="portrait-grid">
        <div>
          <div className="prose">
            {about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <dl className="fact-grid">
            {facts.map((fact) => (
              <div className="fact" key={fact.label}>
                <dt>
                  <span>{fact.label}</span>
                </dt>
                <dd>
                  <strong>
                    <FactValue label={fact.label} value={fact.value} />
                  </strong>
                </dd>
              </div>
            ))}
          </dl>
          <div className="now-card">
            <p className="kicker on-dark">Currently</p>
            <p>{profile.now}</p>
          </div>
        </div>
        <div>
          <SampleFigure
            src={profile.portrait}
            alt={profile.portraitAlt}
            caption="Sample portrait"
            ratio="4 / 5"
          />
          <ul className="pills cluster">
            {profile.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section className="section-block">
        <h2>Skills to replace</h2>
        <p className="lede">Grouped so you can edit a list without touching the layout.</p>
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <ul className="pills">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
