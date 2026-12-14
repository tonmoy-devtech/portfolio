import { FiMapPin } from "react-icons/fi";
import useInView from "../../hooks/useInView";
import { PROFILE, SKILLS, TOOLS } from "../../data";
import Reveal from "../Shared/Reveal";
import SectionHeading from "../Shared/SectionHeading";

const SkillBar = ({ name, level, animate, index }) => (
  <div>
    <div className="mb-2 flex items-center justify-between text-sm sm:text-base">
      <span className="font-medium">{name}</span>
      <span className="tabular-nums text-[var(--muted)]">{level}%</span>
    </div>
    <div
      className="h-2 overflow-hidden rounded-full bg-white/[0.07]"
      role="progressbar"
      aria-label={name}
      aria-valuenow={level}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full bg-gradient-brand transition-[width] duration-1000 ease-out"
        style={{ width: animate ? `${level}%` : "0%", transitionDelay: `${index * 70}ms` }}
      />
    </div>
  </div>
);

const About = () => {
  const [skillsRef, skillsVisible] = useInView({ threshold: 0.2 });

  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="About me" title="Turning ideas into polished web apps" />

        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal className="card overflow-hidden p-3">
            <img
              src="/assets/tonmoy.webp"
              alt={`Portrait of ${PROFILE.name}`}
              width="614"
              height="570"
              loading="lazy"
              className="h-80 w-full rounded-xl object-cover object-[70%_center] sm:h-96 lg:h-[420px]"
            />
            <div className="flex items-center justify-between px-2 pb-1 pt-4">
              <div>
                <p className="font-semibold">{PROFILE.name}</p>
                <p className="text-sm text-[var(--muted)]">{PROFILE.role}</p>
              </div>
              <p className="flex items-center gap-1.5 text-sm text-[var(--muted)]">
                <FiMapPin /> {PROFILE.location}
              </p>
            </div>
          </Reveal>

          <Reveal delay={100} className="flex flex-col">
            <div className="space-y-4 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              <p>
                I&apos;m a front-end developer with <span className="font-medium text-white">3.5+ years of experience</span>{" "}
                building websites and web apps for clients and my own products. My focus is clean, reusable React
                code and interfaces that feel fast on every device.
              </p>
              <p>
                On the back end I work with Node.js, Express and MongoDB, so I can take a project from the
                first design to a deployed, full-stack app. I&apos;m a quick learner who enjoys solving problems
                and shipping on time.
              </p>
            </div>

            <div ref={skillsRef} className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {SKILLS.map((s, i) => (
                <SkillBar key={s.name} {...s} index={i} animate={skillsVisible} />
              ))}
            </div>

            <div className="mt-8">
              <p className="mb-3 text-sm font-medium uppercase tracking-wider text-[var(--muted)]">Also working with</p>
              <ul className="flex flex-wrap gap-2">
                {TOOLS.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
