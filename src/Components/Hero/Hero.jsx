import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import { PROFILE, SOCIALS, STATS } from "../../data";

const Hero = () => (
  <section id="home" className="relative pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-40">
    <div className="container-x grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
      <div className="order-2 text-center lg:order-1 lg:text-left">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm text-[var(--muted)]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Available for freelance &amp; full-time work
        </p>

        <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
          Hi, I&apos;m <span className="text-gradient">{PROFILE.name}</span>
        </h1>
        <p className="mt-4 text-xl font-medium text-white/90 sm:text-2xl">
          {PROFILE.role} from {PROFILE.location.split(",").pop().trim()}
        </p>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg lg:mx-0">
          I build fast, responsive and accessible web apps with React, Next.js and the MERN stack, from
          single-page apps to larger multi-page websites.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
          <a href="#contact" className="btn-primary w-full sm:w-auto">
            Hire me <FiArrowRight />
          </a>
          <a href={PROFILE.resume} target="_blank" rel="noreferrer" className="btn-ghost w-full sm:w-auto">
            <FiDownload /> Resume
          </a>
          <div className="mt-2 flex gap-3 sm:ml-2 sm:mt-0">
            <a
              href={SOCIALS.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-lg text-[var(--muted)] transition hover:border-white/30 hover:text-white"
            >
              <FaGithub />
            </a>
            <a
              href={SOCIALS.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-lg text-[var(--muted)] transition hover:border-white/30 hover:text-white"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-8">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="flex flex-col-reverse items-center px-2 text-center lg:items-start lg:px-0 lg:pr-6 lg:text-left [&:not(:first-child)]:lg:pl-6"
            >
              <dt className="text-xs uppercase tracking-wider text-[var(--muted)] sm:text-sm">{s.label}</dt>
              <dd className="mb-1 text-3xl font-semibold text-gradient sm:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
        <div className="relative">
          <div className="absolute -inset-6 rounded-full bg-gradient-brand opacity-25 blur-3xl" aria-hidden="true" />
          <div className="relative rounded-full bg-gradient-brand p-[3px]">
            <img
              src="/assets/hero.webp"
              alt={PROFILE.name}
              width="640"
              height="640"
              className="h-56 w-56 rounded-full bg-[var(--surface)] object-cover sm:h-72 sm:w-72 lg:h-[380px] lg:w-[380px]"
            />
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-[var(--surface)]/90 px-4 py-2 text-sm shadow-xl backdrop-blur lg:left-0 lg:translate-x-0">
            <span className="font-semibold text-gradient">React · Next.js · MERN</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
