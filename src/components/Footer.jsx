import { site } from "../data";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper/70">
      <div className="mx-auto max-w-[1320px] border-t border-paper/15 px-6 pb-10 pt-14 sm:px-10 lg:px-14">
        {/* ---------- TOP ROW ---------- */}
        <div className="grid grid-cols-1 gap-10 text-[10.5px] font-medium uppercase leading-relaxed tracking-[0.18em] md:grid-cols-3 md:gap-8">
          <div className="space-y-1.5">
            <p>Wedding &amp; Portrait Photography</p>
            <p>Events &amp; Commercial Shoots</p>
            <p>Available for Travel</p>
          </div>

          <div className="space-y-1.5 md:text-center">
            <p>Shot with love</p>
            <a
              href="#gallery"
              className="inline-block underline decoration-paper/30 underline-offset-[6px] transition hover:text-paper hover:decoration-paper"
            >
              View Gallery
            </a>
          </div>

          <div className="space-y-1.5 md:text-right">
            <p>Thank you for visiting</p>
            <p>{year}</p>
          </div>
        </div>

        {/* ---------- WORDMARK ---------- */}
        <div className="flex w-full items-center justify-center overflow-hidden py-14 md:py-20">
          <h2 className="w-full select-none text-center font-serif text-[22vw] font-light uppercase leading-none tracking-[0.06em] text-paper/10 md:text-[17vw]">
            {site.firstName}
          </h2>
        </div>

        {/* ---------- BOTTOM ROW ---------- */}
        <div className="flex flex-col items-start justify-between gap-6 border-t border-paper/15 pt-7 text-[10px] font-medium uppercase tracking-[0.18em] sm:flex-row sm:items-center">
          <p>
            &copy; {year} {site.fullName} · Photographer
          </p>

          <div className="flex items-center gap-7">
            <a href="#contact" className="transition hover:text-paper">
              Contact
            </a>
            <a href="#home" className="transition hover:text-paper">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;