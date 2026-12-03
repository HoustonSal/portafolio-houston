import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SampleFigure } from "@/components/SampleFigure";
import { education } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Bachelor's degree",
  description: `${education.degree} in ${education.field} at ${education.school}. Sample education page.`,
};

export default function EducationPage() {
  return (
    <>
      <PageHeader
        index="04"
        kicker="Bachelor's degree"
        title={
          <>
            The bachelor&apos;s <em>degree.</em>
          </>
        }
        lede={education.summary}
      />
      <div className="split">
        <div className="prose">
          {education.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <SampleFigure
          src={education.image}
          alt={education.imageAlt}
          caption="Sample campus illustration"
          ratio="3 / 2"
        />
      </div>

      <dl className="meta">
        <div>
          <dt>Degree</dt>
          <dd>{education.degree}</dd>
        </div>
        <div>
          <dt>Field</dt>
          <dd>{education.field}</dd>
        </div>
        <div>
          <dt>School</dt>
          <dd>{education.school}</dd>
        </div>
        <div>
          <dt>Campus</dt>
          <dd>{education.campus}</dd>
        </div>
        <div>
          <dt>Years</dt>
          <dd>
            {education.start} — {education.end}
          </dd>
        </div>
        <div>
          <dt>GPA</dt>
          <dd>{education.gpa}</dd>
        </div>
      </dl>

      <section className="section-block split">
        <div>
          <h2>Coursework</h2>
          <ul className="course-list">
            {education.coursework.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
        </div>
        <blockquote>
          <p className="thesis">“{education.thesis}”</p>
          <p>{education.thesisNote}</p>
        </blockquote>
      </section>
    </>
  );
}
