import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DetailPager } from "@/components/DetailPager";
import { SampleFigure } from "@/components/SampleFigure";
import { findBySlug, hobbies, neighbors } from "@/content/portfolio";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return hobbies.map((hobby) => ({ slug: hobby.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const hobby = findBySlug(hobbies, slug);
  if (!hobby) return { title: "Hobby" };
  return {
    title: hobby.title,
    description: hobby.summary,
  };
}

export default async function HobbyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const hobby = findBySlug(hobbies, slug);
  if (!hobby) notFound();

  const { previous, next } = neighbors(hobbies, hobby.slug);
  const others = hobbies.filter((item) => item.slug !== hobby.slug);

  return (
    <article>
      <p className="back-link">
        <Link href="/hobbies">All hobbies</Link>
      </p>
      <p className="kicker">{hobby.cadence}</p>
      <h1 className="case-title">{hobby.title}</h1>
      <p className="lede cluster">{hobby.summary}</p>
      <div className="section-block">
        <SampleFigure
          src={hobby.image}
          alt={hobby.imageAlt}
          ratio={hobby.imageRatio ?? "16 / 9"}
          narrow={hobby.imageRatio === "3 / 4"}
        />
      </div>
      {hobby.details.length > 0 ? (
        <ul className="detail-list section-block">
          {hobby.details.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      ) : null}
      <section className="section-block">
        <h2>Other hobbies</h2>
        <ul className="pills cluster">
          {others.map((item) => (
            <li key={item.slug}>
              <Link href={`/hobbies/${item.slug}`}>{item.title}</Link>
            </li>
          ))}
        </ul>
      </section>
      <DetailPager
        previous={previous ? { href: `/hobbies/${previous.slug}`, label: previous.title } : undefined}
        next={next ? { href: `/hobbies/${next.slug}`, label: next.title } : undefined}
      />
    </article>
  );
}
