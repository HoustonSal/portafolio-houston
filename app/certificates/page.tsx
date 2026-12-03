import type { Metadata } from "next";
import { CertificateBrowser } from "@/components/CertificateBrowser";
import { PageHeader } from "@/components/PageHeader";
import { certificates } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Certificates",
  description: "Sample certificates and course credentials.",
};

export default function CertificatesPage() {
  return (
    <>
      <PageHeader
        index="03"
        kicker="Certificates"
        title={
          <>
            Credentials worth <em>keeping.</em>
          </>
        }
        lede="Sample certificates with fake ids. Filter by category or search the title, issuer, and skills."
      />
      <CertificateBrowser items={certificates} />
    </>
  );
}
