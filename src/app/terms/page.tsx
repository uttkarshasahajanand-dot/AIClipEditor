import type { Metadata } from "next";
import { InfoPage } from "@/components/home/InfoPage";

export const metadata: Metadata = { title: "Terms | ClipForge AI" };

export default function Terms() {
  return (
    <InfoPage eyebrow="Legal" title="Terms">
      <p className="m-0">ClipForge AI is a product preview and is not a launched service. This page is a placeholder, not legal terms.</p>
      <p className="m-0">Plans, prices and features shown on this site are illustrative. Nothing can be purchased, and no service level is promised.</p>
      <p className="m-0">Real terms of service will be published before accounts, uploads or payments are enabled.</p>
    </InfoPage>
  );
}
