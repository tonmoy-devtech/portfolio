import { FaFacebookF, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { SOCIALS } from "../../data";

// Each icon takes its brand colour on hover.
const LINKS = [
  { href: SOCIALS.github, label: "GitHub", icon: FaGithub, hover: "hover:bg-fg hover:text-bg hover:border-fg" },
  {
    href: SOCIALS.linkedin,
    label: "LinkedIn",
    icon: FaLinkedinIn,
    hover: "hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]",
  },
  {
    href: SOCIALS.facebook,
    label: "Facebook",
    icon: FaFacebookF,
    hover: "hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]",
  },
];

const SocialLinks = ({ only, className = "" }) => (
  <ul className={`flex items-center gap-3 ${className}`}>
    {LINKS.filter((l) => !only || only.includes(l.label)).map(({ href, label, icon: Icon, hover }) => (
      <li key={label}>
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={`${label} (opens in a new tab)`}
          title={label}
          className={`icon-btn hover:shadow-lg ${hover}`}
        >
          <Icon aria-hidden="true" />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
