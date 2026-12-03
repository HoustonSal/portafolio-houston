import type { Metadata } from "next";
import { ExperienceBrowser } from "@/components/ExperienceBrowser";
import { PageHeader } from "@/components/PageHeader";
import { experience } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Experience",
  description: "Sample work experience for a full-stack developer.",
};

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        index="02"
        kicker="Experience"
        title={
          <>
            Work, in the order <em>it happened.</em>
          </>
        }
        lede="Four sample roles. Filter by focus, then open a role for the longer note. Replace every entry in the content file."
      />
      <ExperienceBrowser roles={experience} />
    </>
  );
}
