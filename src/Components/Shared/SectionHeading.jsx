import Reveal from "./Reveal";

const SectionHeading = ({ eyebrow, title, subtitle }) => (
  <Reveal className="mx-auto mb-12 max-w-2xl text-center lg:mb-16">
    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-gradient">{eyebrow}</p>
    <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">{title}</h2>
    {subtitle && <p className="mt-4 text-base leading-relaxed text-[var(--muted)] sm:text-lg">{subtitle}</p>}
  </Reveal>
);

export default SectionHeading;
