import { FiArrowUp, FiMail } from "react-icons/fi";
import { NAV_ITEMS, PROFILE } from "../../data";
import SocialLinks from "../Shared/SocialLinks";

const Footer = () => (
  <footer className="mt-6 border-t border-line bg-surface/40">
    <div className="container-x grid gap-10 py-14 text-center md:grid-cols-[1.4fr_1fr_1fr] md:text-left">
      <div>
        <a href="#home" className="text-2xl font-semibold tracking-tight">
          {PROFILE.shortName}
          <span className="text-gradient">.</span>
        </a>
        <p className="mx-auto mt-3 max-w-sm leading-relaxed text-muted md:mx-0">
          {PROFILE.name}, a {PROFILE.role.toLowerCase()} from Bangladesh building modern, responsive web apps.
        </p>
        <a
          href={`mailto:${PROFILE.email}`}
          className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-fg/90 transition hover:text-fg"
        >
          <FiMail /> {PROFILE.email}
        </a>
      </div>

      <nav aria-label="Footer">
        <p className="mb-4 text-sm font-semibold uppercase tracking-wider">Navigation</p>
        <ul className="mx-auto grid max-w-xs grid-cols-2 gap-x-8 gap-y-2.5 text-muted md:mx-0 md:max-w-none">
          {NAV_ITEMS.map((item) => (
            <li key={item}>
              <a href={`#${item}`} className="capitalize transition hover:text-fg">
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div>
        <p className="mb-4 text-sm font-semibold uppercase tracking-wider">Connect with me</p>
        <SocialLinks className="justify-center md:justify-start" />
        <p className="mt-4 text-sm text-muted">Open to freelance projects and full-time roles.</p>
      </div>
    </div>

    <div className="border-t border-line">
      <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
        </p>
        <a href="#home" className="group inline-flex items-center gap-1.5 transition hover:text-fg">
          Back to top <FiArrowUp className="transition-transform group-hover:-translate-y-0.5" />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
