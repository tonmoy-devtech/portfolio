import { SERVICES } from "../../data";
import Reveal from "../Shared/Reveal";
import SectionHeading from "../Shared/SectionHeading";

const Services = () => (
  <section id="services" className="py-20 lg:py-28">
    <div className="container-x">
      <SectionHeading
        eyebrow="What I do"
        title="Services"
        subtitle="From a single landing page to a complete web application, here is how I can help."
      />

      <div className="grid gap-6 md:grid-cols-3">
        {SERVICES.map(({ icon: Icon, title, description, tags }, i) => (
          <Reveal key={title} delay={i * 100} className="card card-hover group flex flex-col p-7">
            <div className="mb-6 flex items-center justify-between">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-brand text-xl text-white shadow-lg shadow-purple-900/30">
                <Icon />
              </span>
              <span className="text-sm font-medium tabular-nums text-white/25">0{i + 1}</span>
            </div>
            <h3 className="text-xl font-semibold">{title}</h3>
            <p className="mt-3 flex-1 leading-relaxed text-[var(--muted)]">{description}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {tags.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
