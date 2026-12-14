import { useState } from "react";
import toast from "react-hot-toast";
import { FiMail, FiMapPin, FiPhone, FiSend } from "react-icons/fi";
import { PROFILE } from "../../data";
import Reveal from "../Shared/Reveal";
import SectionHeading from "../Shared/SectionHeading";

// Web3Forms public access key (safe to ship in the browser; it only allows sending to this inbox).
const WEB3FORMS_KEY = "0feabc17-69c3-4689-adc2-4326df278ffa";

const CONTACT_ITEMS = [
  { icon: FiMail, label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { icon: FiPhone, label: "Phone", value: PROFILE.phone, href: `tel:${PROFILE.phone}` },
  { icon: FiMapPin, label: "Location", value: PROFILE.location },
];

const Contact = () => {
  const [sending, setSending] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setSending(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, access_key: WEB3FORMS_KEY, subject: `Portfolio message from ${data.name}` }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message || "Something went wrong.");
      form.reset();
      toast.success("Thanks! Your message has been sent.");
    } catch (error) {
      toast.error(`Could not send your message. ${error.message || "Please try again or email me directly."}`);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Contact"
          title="Let's work together"
          subtitle="I'm currently available for new projects. Send me a message about anything you'd like to build and I'll get back to you soon."
        />

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="flex flex-col gap-4">
            {CONTACT_ITEMS.map(({ icon: Icon, label, value, href }) => {
              const body = (
                <>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/[0.05] text-xl text-white">
                    <Icon />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-[var(--muted)]">{label}</span>
                    <span className="block break-words font-medium">{value}</span>
                  </span>
                </>
              );
              return href ? (
                <a key={label} href={href} className="card card-hover flex items-center gap-4 p-5">
                  {body}
                </a>
              ) : (
                <div key={label} className="card flex items-center gap-4 p-5">
                  {body}
                </div>
              );
            })}
          </Reveal>

          <Reveal delay={100}>
            <form onSubmit={onSubmit} className="card grid gap-5 p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium">
                  Your name
                  <input name="name" type="text" required autoComplete="name" placeholder="John Doe" className="input" />
                </label>
                <label className="grid gap-2 text-sm font-medium">
                  Your email
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="john@example.com"
                    className="input"
                  />
                </label>
              </div>
              <label className="grid gap-2 text-sm font-medium">
                Message
                <textarea
                  name="message"
                  rows="6"
                  required
                  placeholder="Tell me a little about your project..."
                  className="input resize-y"
                />
              </label>
              <button type="submit" disabled={sending} className="btn-primary justify-self-start disabled:opacity-60">
                {sending ? "Sending..." : "Send message"} <FiSend />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
