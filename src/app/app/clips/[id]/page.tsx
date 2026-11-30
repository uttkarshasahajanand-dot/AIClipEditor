import { EditorView } from "@/components/studio/EditorView";

export default async function Page({ params }: PageProps<"/app/clips/[id]">) {
  const { id } = await params;
  return <EditorView id={id} />;
}
