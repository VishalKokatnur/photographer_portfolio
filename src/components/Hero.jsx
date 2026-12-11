// import { useEffect } from "react";
// import { motion } from "framer-motion";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import { site, heroImage } from "../data";

// export default function Hero() {
//   useEffect(() => { AOS.init({ duration: 1000, once: true }); }, []);

//   return (
//     <section id="home" className="relative w-full h-screen overflow-hidden bg-[#050505] scroll-mt-24">
//       <motion.img
//         src={heroImage}
//         alt={site.fullName}
//         initial={{ scale: 1.12 }}
//         animate={{ scale: 1 }}
//         transition={{ duration: 2.5, ease: "easeOut" }}
//         className="absolute inset-0 w-full h-full object-cover object-[center_45%] z-10"
//       />
//       <div className="absolute inset-0 z-20 bg-gradient-to-r from-black/85 via-black/40 to-transparent"></div>
//       <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/60 via-transparent to-black/30"></div>

//       <div className="relative z-30 flex items-center h-full px-6 md:px-16">
//         <div className="max-w-2xl">
//           <p className="mb-4 text-[#FFC107] font-semibold tracking-[4px] uppercase text-sm">Photography Portfolio</p>
//           <h1 data-aos="fade-up" className="text-white text-4xl md:text-7xl font-bold leading-tight">
//             Hi, I'm {site.fullName}
//             <br />
//             <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFC107] to-orange-400">{site.role}</span>
//           </h1>
//           <p data-aos="fade-up" data-aos-delay="200" className="mt-6 text-white/90 text-lg md:text-xl leading-relaxed">{site.intro}</p>
//           <div data-aos="fade-up" data-aos-delay="400" className="flex flex-wrap gap-4 mt-8">
//             <a href="#gallery" className="px-7 py-3 rounded-full bg-[#FFC107] text-black font-semibold hover:bg-[#FFD54F] transition">View Gallery</a>
//             <a href="#contact" className="px-7 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition">Book a Shoot</a>
//             <a href={site.instagram} target="_blank" rel="noreferrer" className="px-7 py-3 rounded-full border border-white/40 text-white hover:bg-white hover:text-black transition">Instagram</a>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
import { motion } from "framer-motion";
import { site, heroImage } from "../data";

export default function Hero() {
  // "Sanket Pawar" -> "Pawar" (shown on its own line under the first name)
  const lastName = site.fullName.replace(site.firstName, "").trim();

  return (
    <section
      id="home"
      className="relative scroll-mt-24 overflow-hidden border-b border-hairline bg-cream-studio"
    >
      <div className="mx-auto max-w-[1320px] px-6 pb-16 pt-32 sm:px-10 sm:pb-20 sm:pt-36 lg:px-14 lg:pb-24 lg:pt-40">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* ---------- TEXT ---------- */}
          <div className="z-10 space-y-7 lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="eyebrow"
            >
              {site.role}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="display text-[2.75rem] sm:text-[3.6rem] xl:text-[4.6rem]"
            >
              Hi, I&rsquo;m
              <br />
              {site.firstName}
              {lastName && (
                <>
                  <br />
                  {lastName}
                </>
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="max-w-[420px] text-[14.5px] leading-[1.8] text-warmgray"
            >
              {site.intro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.55 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a href="#gallery" className="btn">
                <span>View Gallery</span>
                <span className="arrow">&rarr;</span>
              </a>
              <a href="#contact" className="btn btn-solid">
                Book a Shoot
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-warmgray underline decoration-hairline underline-offset-[6px] transition hover:text-espresso hover:decoration-espresso"
              >
                Instagram
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="flex items-center gap-3 pt-4 text-[10px] font-medium uppercase tracking-[0.2em] text-muted"
            >
              <span className="h-px w-10 bg-hairline" />
              Based in {site.location}
            </motion.p>
          </div>

          {/* ---------- PHOTO ---------- */}
          <div className="relative flex justify-center lg:col-span-6 lg:justify-end">
            <div className="relative w-full max-w-[520px]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-hairline bg-card shadow-[0_20px_50px_rgba(30,28,26,0.06)]">
                <motion.img
                  src={heroImage}
                  alt={site.fullName}
                  initial={{ scale: 1.12 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 2.5, ease: "easeOut" }}
                  className="h-full w-full object-cover object-[center_45%]"
                />
                <div className="pointer-events-none absolute inset-0 bg-[#f5f3ee]/10 mix-blend-multiply" />
              </div>

              {/* caption pill */}
              <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-full border border-hairline bg-cream/95 px-5 py-3 shadow-sm backdrop-blur-md sm:left-8">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-700" />
                <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-espresso">
                  {site.fullName} · Available for bookings
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
