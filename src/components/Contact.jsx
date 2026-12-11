import { site } from "../data";
import Reveal from "./Reveal";

const details = [
  { label: "Name", value: site.fullName },
  { label: "Location", value: site.location },
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
];

const Contact = () => {
  const mailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${site.email}&su=${encodeURIComponent(
    "Photoshoot Enquiry"
  )}&body=${encodeURIComponent("Hi, I saw your portfolio and would like to book a shoot.")}`;

  return (
    <section id="contact" className="scroll-mt-20 bg-ink text-paper">
      <div className="mx-auto max-w-[1320px] px-6 py-20 sm:px-10 sm:py-28 lg:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* ---------- MESSAGE ---------- */}
          <Reveal className="lg:col-span-7">
            <p className="mb-5 text-[10.5px] font-medium uppercase tracking-[0.22em] text-paper/55">Contact Me</p>

            <h2 className="font-serif text-4xl font-light uppercase leading-[1.08] tracking-[0.04em] text-paper sm:text-5xl lg:text-6xl">
              Let&rsquo;s create
              <br />
              something
              <br />
              beautiful
            </h2>

            <p className="mt-7 max-w-lg text-[14.5px] leading-[1.85] text-paper/70">
              Planning a wedding, portrait session, event or brand shoot? Share your date and idea and I&rsquo;ll get
              back to you within 24 hours.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href={site.instagram} target="_blank" rel="noreferrer" className="btn btn-light-solid">
                Instagram
              </a>
              <a href={site.whatsapp} target="_blank" rel="noreferrer" className="btn btn-light">
                WhatsApp
              </a>
              <a href={mailLink} target="_blank" rel="noreferrer" className="btn btn-light">
                Send Email
              </a>
            </div>
          </Reveal>

          {/* ---------- DETAILS ---------- */}
          <Reveal delay={0.15} className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-paper/15">
              {details.map((item, index) => {
                const inner = (
                  <>
                    <span className="text-[9.5px] font-medium uppercase tracking-[0.22em] text-paper/50">
                      {item.label}
                    </span>
                    <strong className="mt-1.5 block break-all font-serif text-2xl font-normal tracking-[0.02em] text-paper sm:text-[1.7rem]">
                      {item.value}
                    </strong>
                  </>
                );

                const classes = `block px-7 py-6 transition-colors duration-300 ${
                  index > 0 ? "border-t border-paper/15" : ""
                }`;

                return item.href ? (
                  <a key={item.label} href={item.href} className={`${classes} hover:bg-paper/5`}>
                    {inner}
                  </a>
                ) : (
                  <div key={item.label} className={classes}>
                    {inner}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;