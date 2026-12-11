// import { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { photos } from "../data";

// const cats = ["All", ...new Set(photos.map((p) => p.category))];

// export default function Gallery() {
//   const [cat, setCat] = useState("All");
//   const [open, setOpen] = useState(null);
//   const list = photos.filter((p) => cat === "All" || p.category === cat);

//   useEffect(() => {
//     if (open === null) return;
//     const k = (e) => {
//       if (e.key === "Escape") setOpen(null);
//       if (e.key === "ArrowRight") setOpen((o) => (o + 1) % list.length);
//       if (e.key === "ArrowLeft") setOpen((o) => (o - 1 + list.length) % list.length);
//     };
//     window.addEventListener("keydown", k);
//     return () => window.removeEventListener("keydown", k);
//   }, [open, list.length]);

//   return (
//     <section id="gallery" className="bg-[#0a0a0a] text-white py-24 px-6 md:px-12 scroll-mt-24">
//       <div className="max-w-7xl mx-auto">
//         <div className="text-center mb-12">
//           <p className="text-[#FFC107] uppercase tracking-[5px] font-bold text-sm">My Work</p>
//           <h2 className="text-4xl md:text-6xl font-black mt-4">Featured Gallery</h2>
//           <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-lg">A selection of moments, faces and stories I've had the privilege to capture.</p>
//         </div>

//         <div className="flex flex-wrap justify-center gap-3 mb-12">
//           {cats.map((c) => (
//             <button
//               key={c}
//               onClick={() => setCat(c)}
//               className={`px-6 py-2.5 rounded-full border font-semibold transition ${
//                 cat === c
//                   ? "bg-[#FFC107] border-[#FFC107] text-black"
//                   : "border-gray-700 text-gray-300 hover:border-[#FFC107] hover:text-[#FFC107]"
//               }`}
//             >
//               {c}
//             </button>
//           ))}
//         </div>

//         <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
//           {list.map((p, n) => (
//             <button key={p.src} onClick={() => setOpen(n)} className="relative block w-full mb-5 break-inside-avoid overflow-hidden rounded-2xl group border border-gray-800 hover:border-[#FFC107] transition">
//               <img src={p.src} alt={p.title} loading="lazy" className="w-full transition-transform duration-700 group-hover:scale-105" />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent opacity-0 group-hover:opacity-100 transition flex items-end p-5 text-left">
//                 <div>
//                   <p className="text-[#FFC107] text-xs uppercase tracking-widest">{p.category}</p>
//                   <h3 className="text-xl font-bold">{p.title}</h3>
//                 </div>
//               </div>
//             </button>
//           ))}
//         </div>
//       </div>

//       <AnimatePresence>
//         {open !== null && list[open] && (
//           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)} className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center p-4">
//             <button className="absolute top-5 right-6 text-4xl text-white hover:text-[#FFC107]" aria-label="Close">×</button>
//             <button onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + list.length) % list.length); }} className="absolute left-4 text-5xl text-white/70 hover:text-[#FFC107]" aria-label="Previous">‹</button>
//             <img onClick={(e) => e.stopPropagation()} src={list[open].src} alt={list[open].title} className="max-h-[88vh] max-w-full rounded-xl object-contain" />
//             <button onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % list.length); }} className="absolute right-4 text-5xl text-white/70 hover:text-[#FFC107]" aria-label="Next">›</button>
//             <p className="absolute bottom-5 text-white/80 font-semibold">{list[open].title}</p>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </section>
//   );
// }
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { photos } from "../data";
import Reveal from "./Reveal";

const cats = ["All", ...new Set(photos.map((p) => p.category))];

export default function Gallery() {
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState(null);
  const list = photos.filter((p) => cat === "All" || p.category === cat);

  // keyboard control + lock page scroll while the lightbox is open
  useEffect(() => {
    if (open === null) return;

    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o + 1) % list.length);
      if (e.key === "ArrowLeft") setOpen((o) => (o - 1 + list.length) % list.length);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, list.length]);

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <section id="gallery" className="scroll-mt-20 border-t border-hairline bg-cream-studio">
      <div className="mx-auto max-w-[1320px] px-6 py-16 sm:px-10 sm:py-24 lg:px-14">
        {/* ---------- HEADING + FILTERS ---------- */}
        <Reveal className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow mb-3">My Work · {pad(list.length)} photographs</p>
            <h2 className="display text-3xl tracking-[0.06em] sm:text-4xl">Featured Gallery</h2>
            <p className="mt-5 max-w-md text-[14px] leading-[1.8] text-warmgray">
              A selection of moments, faces and stories I&rsquo;ve had the privilege to capture.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`rounded-full border px-4 py-2 text-[10.5px] font-medium uppercase tracking-[0.16em] transition ${
                  cat === c
                    ? "border-espresso bg-espresso text-cream"
                    : "border-hairline text-warmgray hover:border-espresso hover:text-espresso"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        {/* ---------- GRID ---------- */}
        <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, n) => (
              <motion.button
                layout
                key={p.src}
                type="button"
                onClick={() => setOpen(n)}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl border border-hairline bg-card text-left transition-shadow duration-500 hover:shadow-[0_20px_50px_rgba(30,28,26,0.12)]"
              >
                <img
                  src={p.src}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* caption (hover on desktop, always on touch screens) */}
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-espresso/75 via-transparent to-transparent p-5 opacity-0 transition duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100">
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-cream/75">{p.category}</p>
                    <h3 className="mt-1 font-serif text-2xl font-normal tracking-[0.04em] text-cream">{p.title}</h3>
                  </div>
                </div>

                <span className="absolute right-4 top-4 rounded-full bg-cream/90 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-espresso opacity-0 backdrop-blur-sm transition duration-500 group-hover:opacity-100 [@media(hover:none)]:hidden">
                  {pad(n + 1)}
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* ---------- LIGHTBOX ---------- */}
      <AnimatePresence>
        {open !== null && list[open] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-espresso/95 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Close"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 text-lg text-cream transition hover:bg-cream hover:text-espresso sm:right-8 sm:top-8"
            >
              ✕
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setOpen((open - 1 + list.length) % list.length);
              }}
              aria-label="Previous"
              className="absolute left-3 flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 text-xl text-cream transition hover:bg-cream hover:text-espresso sm:left-8"
            >
              ‹
            </button>

            <motion.img
              key={list[open].src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
              src={list[open].src}
              alt={list[open].title}
              className="max-h-[80vh] max-w-full rounded-xl object-contain"
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setOpen((open + 1) % list.length);
              }}
              aria-label="Next"
              className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 text-xl text-cream transition hover:bg-cream hover:text-espresso sm:right-8"
            >
              ›
            </button>

            <div className="absolute bottom-5 left-0 right-0 text-center sm:bottom-7">
              <p className="font-serif text-2xl text-cream">{list[open].title}</p>
              <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.22em] text-cream/60">
                {list[open].category} · {pad(open + 1)} / {pad(list.length)}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
