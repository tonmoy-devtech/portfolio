import { FaFacebookF, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { FiArrowUp } from "react-icons/fi";
import { NAV_ITEMS, PROFILE, SOCIALS } from "../../data";

const SOCIAL_LINKS = [
  { href: SOCIALS.github, label: "GitHub", icon: FaGithub },
  { href: SOCIALS.linkedin, label: "LinkedIn", icon: FaLinkedinIn },
  { href: SOCIALS.facebook, label: "Facebook", icon: FaFacebookF },
];

const Footer = () => (
  <footer className="mt-8 border-t border-white/[0.06]">
    <div className="container-x grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_auto] md:items-start">
      <div>
        <a href="#home" className="text-2xl font-semibold tracking-tight">
          {PROFILE.shortName}
          <span className="text-gradient">.</span>
        </a>
        <p className="mt-3 max-w-sm leading-relaxed text-[var(--muted)]">
          {PROFILE.name}, a {PROFILE.role.toLowerCase()} from Bangladesh building modern, responsive web apps.
        </p>
      </div>

      <nav aria-label="Footer">
        <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-[var(--muted)]">
          {NAV_ITEMS.map((item) => (
            <li key={item}>
              <a href={`#${item}`} className="capitalize transition hover:text-white">
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex gap-3">
        {SOCIAL_LINKS.map(({ href, label, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-lg text-[var(--muted)] transition hover:border-white/30 hover:text-white"
          >
            <Icon />
          </a>
        ))}
      </div>
    </div>

    <div className="border-t border-white/[0.06]">
      <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-sm text-[var(--muted)] sm:flex-row">
        <p>
          © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
        </p>
        <a href="#home" className="inline-flex items-center gap-1.5 transition hover:text-white">
          Back to top <FiArrowUp />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
