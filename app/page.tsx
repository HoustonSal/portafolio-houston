import Link from "next/link";
import { SampleFigure } from "@/components/SampleFigure";
import {
  certificates,
  education,
  experience,
  hobbies,
  navigation,
  profile,
  skillGroups,
} from "@/content/portfolio";

export default function HomePage() {
  const latest = experience[0];
  const skills = skillGroups.flatMap((group) => group.items);
  const ticker = [...skills, ...skills];

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">
            {profile.location} · {profile.availability}
          </p>
          <h1>
            <span className="hero-name">{profile.name}</span>
            <span className="hero-role">{profile.role}</span>
          </h1>
          <p className="lede">{profile.headline}</p>
          <p className="lede">{profile.lede}</p>
          <div className="hero-actions">
            <Link className="button" href="/experience">
              See the work
            </Link>
            <Link className="button secondary" href="/personal">
              Personal info
            </Link>
          </div>
        </div>
        <SampleFigure
          src={profile.portrait}
          alt={profile.portraitAlt}
          caption="Sample portrait. Replace public/images/portrait.svg."
          ratio="4 / 5"
        />
      </section>

      <ul className="stats">
        <li>
          <strong>{experience.length}</strong>
          <span>sample roles</span>
        </li>
        <li>
          <strong>{certificates.length}</strong>
          <span>sample certificates</span>
        </li>
        <li>
          <strong>
            {education.start}–{education.end}
          </strong>
          <span>{education.degree}</span>
        </li>
      </ul>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {ticker.map((skill, index) => (
            <span key={`${skill}-${index}`}>{skill}</span>
          ))}
        </div>
      </div>

      <section className="section-block">
        <h2>Sections</h2>
        <p className="lede">Each part of the portfolio has its own page. The copy and pictures are placeholders.</p>
        <ul className="contents-list">
          {navigation.slice(1).map((item) => (
            <li key={item.href}>
              <Link className="contents-link" href={item.href}>
                <span className="nav-index">{item.index}</span>
                <span className="contents-label">{item.label}</span>
                <span className="contents-desc">{item.description}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section-block">
        <h2>Right now</h2>
        <div className="snapshot">
          <article className="panel">
            <p className="kicker">Latest role</p>
            <h3>{latest.role}</h3>
            <p>
              {latest.company} · {latest.start}—{latest.end}
            </p>
            <p>{latest.summary}</p>
            <Link className="text-link" href={`/experience/${latest.slug}`}>
              Open the case note
            </Link>
          </article>
          <article className="panel">
            <p className="kicker">Also on file</p>
            <h3>
              {hobbies.length} hobbies, one degree
            </h3>
            <p>
              {education.field} at {education.school}, plus a certificates page you can filter.
            </p>
            <Link className="text-link" href="/education">
              Read the degree
            </Link>
          </article>
        </div>
      </section>
    </>
  );
}
