import type { Metadata } from "next";
import { HobbySpotlight } from "@/components/HobbySpotlight";
import { PageHeader } from "@/components/PageHeader";
import { hobbies } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Hobbies",
  description: "Sample hobbies with a page for each one.",
};

export default function HobbiesPage() {
  return (
    <>
      <PageHeader
        index="05"
        kicker="Hobbies"
        title={
          <>
            Away from the <em>keyboard.</em>
          </>
        }
        lede="Sample hobbies. Choose one here, then open its page. Swap the titles, the cadence, and the illustrations when you have your own."
      />
      <HobbySpotlight hobbies={hobbies} />
    </>
  );
}
