import type { Metadata } from "next";
import { CertificateBrowser } from "@/components/CertificateBrowser";
import { PageHeader } from "@/components/PageHeader";
import { certificates } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Certificates",
  description: "Course certificates and skill badges.",
};

export default function CertificatesPage() {
  return (
    <>
      <PageHeader
        kicker="Certificates"
        title={
          <>
            Credentials worth <em>keeping.</em>
          </>
        }
        lede="Course certificates and one Google Cloud skill badge. Filter by category or search the title, issuer, and skills."
      />
      <CertificateBrowser items={certificates} />
    </>
  );
}
