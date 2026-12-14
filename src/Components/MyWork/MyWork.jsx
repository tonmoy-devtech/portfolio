import { FaGithub } from "react-icons/fa6";
import { FiArrowUpRight } from "react-icons/fi";
import { PROJECTS, SOCIALS } from "../../data";
import Reveal from "../Shared/Reveal";
import SectionHeading from "../Shared/SectionHeading";

const ProjectCard = ({ title, description, image, url, tags }, i) => (
  <Reveal key={title} delay={(i % 3) * 100} as="article" className="card card-hover group flex flex-col overflow-hidden">
    <a href={url} target="_blank" rel="noreferrer" className="block" aria-label={`Open ${title} live site`}>
      <div className="relative aspect-[16/10] overflow-hidden border-b border-white/[0.06] bg-[var(--surface-2)]">
        <img
          src={image}
          alt={`${title} screenshot`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-black/60 text-lg opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
          <FiArrowUpRight />
        </span>
      </div>
    </a>
    <div className="flex flex-1 flex-col p-6">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-[var(--muted)]">{description}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {tags.map((t) => (
          <li key={t} className="chip">
            {t}
          </li>
        ))}
      </ul>
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-white/90 transition hover:text-white"
      >
        Live site <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
    </div>
  </Reveal>
);

const MyWork = () => (
  <section id="projects" className="py-20 lg:py-28">
    <div className="container-x">
      <SectionHeading
        eyebrow="Portfolio"
        title="Selected projects"
        subtitle="A few recent client and personal projects. Click any card to open the live site."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{PROJECTS.map(ProjectCard)}</div>

      <Reveal className="mt-12 text-center">
        <a href={SOCIALS.github} target="_blank" rel="noreferrer" className="btn-ghost">
          <FaGithub /> More on GitHub
        </a>
      </Reveal>
    </div>
  </section>
);

export default MyWork;
