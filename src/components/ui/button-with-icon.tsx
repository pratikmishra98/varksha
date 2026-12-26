// After "Button with Icon" by @shadcnspace (21st.dev), written in this site's plain CSS.
// On hover the icon circle rolls across to the left and turns, and the label makes room.
import { ArrowUpRight } from "lucide-react";

export default function ButtonWithIcon({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="icon-button">
      <span>{children}</span>
      <i aria-hidden="true">
        <ArrowUpRight size={16} />
      </i>
    </a>
  );
}
