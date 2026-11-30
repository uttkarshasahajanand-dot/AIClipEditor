import type { Metadata } from "next";
import { ProjectView } from "@/components/ai-producer/ProducerPages";

export const metadata: Metadata = { title: "Project | ClipForge AI Producer" };

export default function ProjectPage() {
  return <ProjectView />;
}
