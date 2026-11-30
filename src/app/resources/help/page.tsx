import { redirect } from "next/navigation";

export default function HelpIndex() {
  redirect("/resources/help/docs/getting-started");
}
