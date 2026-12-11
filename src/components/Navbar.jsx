// import { site } from "../data";
// import React, { useState, useEffect } from "react";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const navLinks = [
//     { name: "Home", path: "#home" },
//     { name: "About", path: "#about" },
//     { name: "Services", path: "#services" },
//     { name: "Gallery", path: "#gallery" },
//     { name: "Contact", path: "#contact" },
//   ];

//   return (
//     <nav
//       className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
//         isOpen
//           ? "bg-[#ff2a2a] py-4"
//           : isScrolled
//           ? "bg-black/40 backdrop-blur-md py-4"
//           : "bg-transparent py-6"
//       }`}
//     >
//       <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
//         <div className="flex items-center">
//           <a href="#home" className="text-white text-2xl font-black tracking-tight">
//             {site.firstName}<span className="text-red-500">.photo</span>
//           </a>
//         </div>

//         <div className="hidden md:flex space-x-8">
//           {navLinks.map((link) => (
//             <a
//               key={link.name}
//               href={link.path}
//               className="text-white/80 hover:text-white font-medium relative group transition-colors duration-300"
//             >
//               {link.name}
//               <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full"></span>
//             </a>
//           ))}
//         </div>

//         <div className="hidden md:block">
//           <a
//             href="#contact"
//             className="px-6 py-2.5 rounded-full bg-white/10 border border-white/20 text-white font-semibold hover:bg-white/20 transition-all duration-300 backdrop-blur-md"
//           >
//             Book a Shoot
//           </a>
//         </div>

//         <div className="md:hidden flex items-center">
//           <button
//             onClick={() => setIsOpen(!isOpen)}
//             className="text-white focus:outline-none p-2"
//           >
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               {isOpen ? (
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
//               ) : (
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
//               )}
//             </svg>
//           </button>
//         </div>
//       </div>

//       <div
//         className={`md:hidden absolute top-full left-0 w-full transition-all duration-300 overflow-hidden ${
//           isOpen ? "max-h-96 py-4 opacity-100 bg-[#ff2a2a]" : "max-h-0 opacity-0"
//         }`}
//       >
//         <div className="flex flex-col px-6 space-y-4">
//           {navLinks.map((link) => (
//             <a
//               key={link.name}
//               href={link.path}
//               onClick={() => setIsOpen(false)}
//               className="text-white hover:text-black font-bold text-lg border-b border-white/20 pb-2 transition-colors"
//             >
//               {link.name}
//             </a>
//           ))}

//           <a
//             href="#contact"
//             onClick={() => setIsOpen(false)}
//             className="inline-block px-6 py-3 rounded-full bg-white text-[#ff2a2a] font-black hover:bg-black hover:text-white transition-colors w-full text-center"
//           >
//             Book a Shoot
//           </a>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import { useState, useEffect } from "react";
import { site } from "../data";
import ThemeToggle from "./ThemeToggle";
const navLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Services", id: "services" },
  { name: "Gallery", id: "gallery" },
  { name: "Contact", id: "contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [active, setActive] = useState("home");

  // shadow + tighter bar after scrolling
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // highlight the link of the section currently on screen
  useEffect(() => {
    const sections = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full border-b border-hairline bg-cream/90 backdrop-blur-md transition-all duration-300 ${
        isScrolled ? "shadow-[0_8px_30px_rgba(30,28,26,0.05)]" : ""
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1320px] items-center justify-between px-6 transition-all duration-300 sm:px-10 lg:px-14 ${
          isScrolled ? "h-[68px]" : "h-20"
        }`}
      >
        {/* LOGO */}
        <a href="#home" className="flex items-baseline gap-3 text-espresso">
          <span className="font-serif text-xl font-normal uppercase tracking-[0.28em] sm:text-2xl">
            {site.firstName}
          </span>
          <span className="eyebrow hidden border-l border-hairline pl-3 sm:inline">Photography</span>
        </a>

        {/* DESKTOP LINKS */}
        <nav className="hidden items-center gap-9 md:flex" aria-label="Main">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`group relative py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${
                active === link.id ? "text-espresso" : "text-warmgray hover:text-espresso"
              }`}
            >
              {link.name}
              <span
                className={`absolute -bottom-0.5 left-0 h-px bg-espresso transition-all duration-300 ${
                  active === link.id ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </a>
          ))}
        </nav>

        {/* CTA + MOBILE TOGGLE */}
                {/* CTA + MOBILE TOGGLE */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <a href="#contact" className="btn btn-solid hidden px-6! py-2.5! md:inline-flex">
            Book a Shoot
          </a>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline text-espresso transition hover:bg-taupe md:hidden"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 16h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`overflow-hidden border-hairline bg-cream transition-all duration-300 md:hidden ${
          isOpen ? "max-h-[28rem] border-t opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col px-6 py-4 sm:px-10">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setIsOpen(false)}
              className={`border-b border-hairline py-3.5 text-xs font-medium uppercase tracking-[0.2em] ${
                active === link.id ? "text-espresso" : "text-warmgray"
              }`}
            >
              {link.name}
            </a>
          ))}

          <a href="#contact" onClick={() => setIsOpen(false)} className="btn btn-solid mt-5 w-full">
            Book a Shoot
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;