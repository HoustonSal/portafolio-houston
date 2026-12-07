import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SampleFigure } from "@/components/SampleFigure";
import Link from "next/link";
import { about, facts, hobbies, profile, skillGroups } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Personal",
  description: "Contact details, languages, and skills for Houston Salgado.",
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
        kicker="Personal"
        title={
          <>
            A person, not only <em>a stack.</em>
          </>
        }
        lede="Contact details, languages, the work I do from Guadalajara, and what I do away from it."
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
            caption="Snowboarding"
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
        <h2>Skills</h2>
        <p className="lede">Frontend, backend, and the tools I use on the job.</p>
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

      <section className="section-block">
        <h2>Away from work</h2>
        <p className="lede">Travel, the outdoors, games, food, and the teams I follow.</p>
        <div className="skill-grid">
          {hobbies.map((hobby) => (
            <article className="skill-card" key={hobby.slug}>
              <h3>
                <Link href={`/hobbies/${hobby.slug}`}>{hobby.title}</Link>
              </h3>
              <p>{hobby.summary}</p>
              {hobby.details.length > 0 ? (
                <ul className="detail-list">
                  {hobby.details.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
