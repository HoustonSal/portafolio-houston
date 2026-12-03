import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DetailPager } from "@/components/DetailPager";
import { SampleFigure } from "@/components/SampleFigure";
import { experience, findBySlug, neighbors } from "@/content/portfolio";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return experience.map((role) => ({ slug: role.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const role = findBySlug(experience, slug);
  if (!role) return { title: "Role" };
  return {
    title: `${role.role} at ${role.company}`,
    description: role.summary,
  };
}

export default async function ExperienceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const role = findBySlug(experience, slug);
  if (!role) notFound();

  const { previous, next } = neighbors(experience, role.slug);

  return (
    <article>
      <p className="back-link">
        <Link href="/experience">All experience</Link>
      </p>
      <p className="kicker">
        {role.start} — {role.end} · {role.focus}
      </p>
      <h1 className="case-title">{role.role}</h1>
      <p className="lede cluster">
        {role.company} · {role.location}
      </p>
      <dl className="meta">
        <div>
          <dt>Company</dt>
          <dd>{role.company}</dd>
        </div>
        <div>
          <dt>Location</dt>
          <dd>{role.location}</dd>
        </div>
        <div>
          <dt>Years</dt>
          <dd>
            {role.start} — {role.end}
          </dd>
        </div>
        <div>
          <dt>Focus</dt>
          <dd>{role.focus}</dd>
        </div>
      </dl>
      <div className="section-block">
        <SampleFigure src={role.image} alt={role.imageAlt} caption="Sample illustration" />
      </div>
      <div className="case-layout section-block">
        <div className="case-copy prose">
          {role.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div>
            <h2>What shipped</h2>
            <ol className="highlights">
              {role.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </div>
        </div>
        <aside className="side-block">
          <h2>Stack</h2>
          <ul className="pills">
            {role.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      </div>
      <DetailPager
        previous={
          previous
            ? { href: `/experience/${previous.slug}`, label: previous.role }
            : undefined
        }
        next={next ? { href: `/experience/${next.slug}`, label: next.role } : undefined}
      />
    </article>
  );
}
