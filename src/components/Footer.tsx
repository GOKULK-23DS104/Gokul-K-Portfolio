import { site } from "@/data/site";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t border-line/80 bg-black/40 px-6 py-10 sm:px-8">
      <div className="mx-auto flex max-w-content flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-sm font-bold text-ink">{site.name}</p>
          <p className="mt-1 text-[13px] text-muted font-mono">
            {site.role}
          </p>
        </div>

        <SocialLinks />

        <p className="text-xs font-mono text-muted">
          © 2026 {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

