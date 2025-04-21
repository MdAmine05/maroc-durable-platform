
import React from "react";
import { Facebook, Linkedin, Instagram } from "lucide-react";

const socials = [
  {
    icon: Facebook,
    label: "Facebook",
    href: "#"
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "#"
  },
  {
    icon: Instagram,
    label: "Instagram",
    href: "#"
  }
];

const SocialLinks: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`flex gap-4 ${className ?? ""}`}>
    {socials.map(({ icon: Icon, label, href }) => (
      <a
        key={label}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="bg-brand-teal/10 hover:bg-brand-teal/20 rounded-full p-2 transition-colors"
      >
        <Icon className="text-brand-blue" size={22} />
      </a>
    ))}
  </div>
);

export default SocialLinks;
