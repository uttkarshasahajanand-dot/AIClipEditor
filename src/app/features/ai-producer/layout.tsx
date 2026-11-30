import { ProducerShell } from "@/components/ai-producer/ProducerShell";

export default function AiProducerLayout({ children }: LayoutProps<"/features/ai-producer">) {
  return <ProducerShell>{children}</ProducerShell>;
}
