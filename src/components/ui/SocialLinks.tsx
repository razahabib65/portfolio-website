import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { Phone } from "lucide-react";

interface SocialLinksProps {
  className?: string;
  iconSize?: number;
}

function FiverrIcon({ size }: { size: number }) {
  return (
    <span
      style={{ width: size, height: size, fontSize: size * 0.6 }}
      className="inline-flex items-center justify-center rounded-sm bg-[#1DBF73] text-white font-bold leading-none"
    >
      F
    </span>
  );
}

export function SocialLinks({ className = "", iconSize = 20 }: SocialLinksProps) {
  const links = [
    { icon: <FaGithub size={iconSize} />, href: "https://github.com/razahabib65", label: "GitHub" },
    { icon: <FaLinkedin size={iconSize} />, href: "https://www.linkedin.com/in/raza-habib-bb2190376", label: "LinkedIn" },
    { icon: <FaEnvelope size={iconSize} />, href: "mailto:razahabibdeveloper@gmail.com", label: "Email" },
    { icon: <FiverrIcon size={iconSize} />, href: "https://www.fiverr.com/users/razahabib2", label: "Fiverr" },
    { icon: <Phone size={iconSize} />, href: "tel:+923128296539", label: "Phone" },
  ];

  return (
    <div className={`flex items-center gap-6 ${className}`}>
      {links.map((link, idx) => (
        <a
          key={idx}
          href={link.href}
          target={link.href.startsWith("tel:") ? "_self" : "_blank"}
          rel="noopener noreferrer"
          aria-label={link.label}
          className="text-muted-foreground hover:text-primary hover:-translate-y-1 transition-all duration-300"
        >
          {link.icon}
        </a>
      ))}
    </div>
  );
}
