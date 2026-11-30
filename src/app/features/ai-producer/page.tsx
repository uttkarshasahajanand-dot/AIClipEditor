import type { Metadata } from "next";
import { ProducerBody } from "@/components/ai-producer/ProducerBody";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "AI Producer: edit videos by chatting with AI | ClipForge AI",
  description:
    "Drop in raw footage, add a reference, and describe the edit you want. A front-end demonstration of ClipForge AI Producer.",
};

export default function AiProducerPage() {
  return (
    <ProducerBody
      footer={
        <div className="[&_footer]:bg-transparent">
          <Footer />
        </div>
      }
    />
  );
}
