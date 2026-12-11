// import { site } from "../data";
// import React from 'react';

// const Footer = () => {
//   return (
//     <footer className="bg-[#111111] text-[#d4d4d4] py-16 px-6 md:px-12 w-full font-mono text-[10px] md:text-xs tracking-widest flex flex-col justify-between min-h-[50vh]">
      
//       {/* Top Row */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 w-full font-medium">
//         <div className="flex flex-col gap-1">
//         <p>Wedding &amp; Portrait Photography</p>
// <p>Events &amp; Commercial Shoots</p>
// <p>Available for Travel</p>
//         </div>
        
//         <div className="flex flex-col gap-1 md:items-center">
//           <p>Shot with love</p>
//           <a href="#gallery" className="underline hover:text-white transition-colors mt-1 underline-offset-4 decoration-1">View Gallery</a>
//         </div>
        
//         <div className="flex flex-col gap-1 md:items-end">
//           <p>Thank you for visiting</p>
//           <p>{new Date().getFullYear()}</p>
//         </div>
//       </div>

//       {/* Middle Huge Text */}
//       <div className="w-full flex justify-center items-center py-20 md:py-24 overflow-hidden">
//         <h2 className="text-[18vw] md:text-[16vw] leading-none font-sans font-bold tracking-tighter lowercase select-none text-[#f4f4f4] w-full text-center">
//           {site.firstName}..
//         </h2>
//       </div>

//       {/* Bottom Row */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 w-full items-end font-medium">
//         <div className="flex flex-col gap-6">
//           <a href="#contact" className="underline hover:text-white transition-colors underline-offset-4 decoration-1 font-bold">Contact</a>
//           <p className="text-white/60 font-mono text-[9px] md:text-[10px]">
//             &copy; {new Date().getFullYear()}  {site.fullName} | Photographer
//           </p>

//         </div>
        
//         <div className="flex flex-col gap-1 md:items-center">
//         </div>
        
//         <div className="flex flex-col gap-1 md:items-end">
//           <a href="#home" className="underline hover:text-white transition-colors underline-offset-4 decoration-1">Back to top</a>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;

import { site } from "../data";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-espresso text-cream/70">
      <div className="mx-auto max-w-[1320px] border-t border-cream/15 px-6 pb-10 pt-14 sm:px-10 lg:px-14">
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
              className="inline-block underline decoration-cream/30 underline-offset-[6px] transition hover:text-cream hover:decoration-cream"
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
          <h2 className="w-full select-none text-center font-serif text-[22vw] font-light uppercase leading-none tracking-[0.06em] text-cream/10 md:text-[17vw]">
            {site.firstName}
          </h2>
        </div>

        {/* ---------- BOTTOM ROW ---------- */}
        <div className="flex flex-col items-start justify-between gap-6 border-t border-cream/15 pt-7 text-[10px] font-medium uppercase tracking-[0.18em] sm:flex-row sm:items-center">
          <p>
            &copy; {year} {site.fullName} · Photographer
          </p>

          <div className="flex items-center gap-7">
            <a href="#contact" className="transition hover:text-cream">
              Contact
            </a>
            <a href="#home" className="transition hover:text-cream">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
