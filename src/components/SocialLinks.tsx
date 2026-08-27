import { site } from "@/data/site";

type SocialLinksProps = {
  className?: string;
  variant?: "row" | "column";
};

export default function SocialLinks({
  className = "",
  variant = "row",
}: SocialLinksProps) {
  const items = [
    { label: "GitHub", href: site.github, external: true },
    { label: "LinkedIn", href: site.linkedin, external: true },
    { label: "Email", href: `mailto:${site.email}`, external: false },
    { label: "Phone", href: `tel:${site.phone.replace(/\s+/g, "")}`, external: false },
  ];

  return (
    <ul
      className={`flex ${
        variant === "row" ? "flex-row gap-6" : "flex-col gap-3"
      } ${className}`}
    >
      {items.map((item) => (
        <li key={item.label}>
          <a
            href={item.href}
            aria-label={item.label}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            className="text-sm text-muted hover:text-ink focus-visible:text-ink transition-colors duration-200 outline-none focus-visible:underline underline-offset-4"
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
