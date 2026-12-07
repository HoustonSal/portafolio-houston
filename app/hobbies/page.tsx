import type { Metadata } from "next";
import { HobbySpotlight } from "@/components/HobbySpotlight";
import { PageHeader } from "@/components/PageHeader";
import { hobbies } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Hobbies",
  description: "Travel, the outdoors, games, food, and sports.",
};

export default function HobbiesPage() {
  return (
    <>
      <PageHeader
        kicker="Hobbies"
        title={
          <>
            Away from the <em>keyboard.</em>
          </>
        }
        lede="Travel, the outdoors, games, food, and the teams I follow. Choose one, then open its page."
      />
      <HobbySpotlight hobbies={hobbies} />
    </>
  );
}
