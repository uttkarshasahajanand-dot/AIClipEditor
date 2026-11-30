import type { Metadata } from "next";
import { InfoPage } from "@/components/home/InfoPage";

export const metadata: Metadata = { title: "Privacy | ClipForge AI" };

export default function Privacy() {
  return (
    <InfoPage eyebrow="Legal" title="Privacy">
      <p className="m-0">ClipForge AI is a product preview and is not a launched service. This page is a placeholder, not a legal policy.</p>
      <p className="m-0">In this preview, forms validate your input in your browser and show a local message. Nothing you type is sent to a server or stored by ClipForge. Projects shown in AI Producer are kept in your browser&apos;s local storage on your own device.</p>
      <p className="m-0">A full privacy policy will be published before any real accounts, uploads or payments are enabled.</p>
    </InfoPage>
  );
}
