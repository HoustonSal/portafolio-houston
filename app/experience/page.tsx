import type { Metadata } from "next";
import { ExperienceBrowser } from "@/components/ExperienceBrowser";
import { PageHeader } from "@/components/PageHeader";
import { experience } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Experience",
  description: "Work experience at Tata Consultancy Services and Ordering.",
};

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        kicker="Experience"
        title={
          <>
            Work, in the order <em>it happened.</em>
          </>
        }
        lede="Three roles at Tata Consultancy Services and Ordering. Filter by focus, then open a role for the longer note."
      />
      <ExperienceBrowser roles={experience} />
    </>
  );
}
