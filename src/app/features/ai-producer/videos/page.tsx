import type { Metadata } from "next";
import { VideosView } from "@/components/ai-producer/ProducerPages";

export const metadata: Metadata = { title: "My videos | ClipForge AI Producer" };

export default function VideosPage() {
  return <VideosView />;
}
