import { permanentRedirect } from "next/navigation";

/** Contact moved to /contact. This keeps old links working. */
export default function OldContactPage() {
  permanentRedirect("/contact");
}
