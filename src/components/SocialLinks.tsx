import { Linkedin, Github } from "lucide-react";
import type { SocialLink } from "@/types";

const iconMap: Record<string, React.ReactNode> = {
  linkedin: <Linkedin size={18} />,
  scholar: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-24L0 9.5l4.838 3.94A8 8 0 0 1 12 9a8 8 0 0 1 7.162 4.44L24 9.5z" />
    </svg>
  ),
  github: <Github size={18} />,
  twitter: (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
};

const colorMap: Record<string, string> = {
  linkedin: "bg-blue-600 hover:bg-blue-700",
  scholar: "bg-blue-500 hover:bg-blue-600",
  github: "bg-gray-800 hover:bg-gray-900",
  twitter: "bg-black hover:bg-gray-800",
};

interface SocialLinksProps {
  links: SocialLink[];
}

export default function SocialLinks({ links }: SocialLinksProps) {
  return (
    <div className="flex items-center gap-2 mt-4">
      {links.map((link) => (
        <a
          key={link.platform}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.label}
          className={`flex items-center justify-center w-9 h-9 rounded-lg text-white transition-colors ${colorMap[link.platform] ?? "bg-gray-600 hover:bg-gray-700"}`}
        >
          {iconMap[link.platform]}
        </a>
      ))}
    </div>
  );
}
