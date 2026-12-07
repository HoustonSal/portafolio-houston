import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DetailPager } from "@/components/DetailPager";
import { certificates, findBySlug, neighbors } from "@/content/portfolio";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return certificates.map((item) => ({ slug: item.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = findBySlug(certificates, slug);
  if (!item) return { title: "Certificate" };
  return {
    title: item.title,
    description: item.summary,
  };
}

export default async function CertificateDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = findBySlug(certificates, slug);
  if (!item) notFound();

  const { previous, next } = neighbors(certificates, item.slug);

  return (
    <article>
      <p className="back-link">
        <Link href="/certificates">All certificates</Link>
      </p>
      <p className="kicker">
        {item.year} · {item.category}
      </p>
      <h1 className="case-title">{item.title}</h1>
      <dl className="meta">
        <div>
          <dt>Issuer</dt>
          <dd>{item.issuer}</dd>
        </div>
        <div>
          <dt>Year</dt>
          <dd>{item.year}</dd>
        </div>
        <div>
          <dt>Category</dt>
          <dd>{item.category}</dd>
        </div>
        {item.credentialId ? (
          <div>
            <dt>Credential id</dt>
            <dd>{item.credentialId}</dd>
          </div>
        ) : null}
      </dl>
      <div className="case-layout section-block">
        <div className="prose">
          <p>{item.summary}</p>
          {item.url ? (
            <p>
              <a className="text-link" href={item.url} target="_blank" rel="noreferrer">
                Open the certificate
              </a>
            </p>
          ) : null}
        </div>
        <aside className="side-block">
          <Image
            src={item.image}
            alt={item.imageAlt}
            width={560}
            height={560}
            unoptimized
            className="seal"
          />
          <h2 className="cluster">Topics</h2>
          <ul className="pills cluster">
            {item.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </aside>
      </div>
      <DetailPager
        previous={
          previous
            ? { href: `/certificates/${previous.slug}`, label: previous.title }
            : undefined
        }
        next={next ? { href: `/certificates/${next.slug}`, label: next.title } : undefined}
      />
    </article>
  );
}
