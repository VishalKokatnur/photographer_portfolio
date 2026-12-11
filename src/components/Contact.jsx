// import { site } from "../data";

// import React, { useRef } from "react";
// import { motion, useScroll, useTransform } from "framer-motion";

// const contactInfo = { name: site.fullName, email: site.email, phone: site.phone, location: site.location, instagram: site.instagram, whatsapp: site.whatsapp };

// const Contact = () => {
//   const ref = useRef(null);

//   const { scrollYProgress } = useScroll({
//     target: ref,
//     offset: ["start end", "end start"],
//   });

//   const y = useTransform(scrollYProgress, [0, 1], ["-20%", "30%"]);

//   return (
//     <section
//       ref={ref}
//       id="contact"
//       className="bg-[#0a0a0a] w-full min-h-screen relative overflow-hidden flex items-end pt-32 border-t border-gray-900"
//     >
//       {/* Background Text */}
//       <motion.div
//         style={{ y }}
//         className="absolute top-0 left-0 w-full h-full flex justify-center items-start overflow-hidden pointer-events-none z-0 pt-16"
//       >
//         <h1
//           className="text-[22vw] leading-[0.75] font-black text-white/10 uppercase tracking-tighter select-none scale-y-[1.5]"
//           style={{ fontFamily: "'Impact', 'Arial Black', sans-serif" }}
//         >
//           Contact
//         </h1>
//       </motion.div>

//       {/* Contact Card */}
//       <div className="relative z-10 w-full flex justify-end items-end">
//         <div
//           data-aos="fade-up"
//           className="bg-gradient-to-br from-[#FFD54F] via-[#FFC107] to-[#FFA000] w-full md:w-[85%] lg:w-[75%] p-8 md:p-16 text-black"
//         >
//           <p className="text-xs font-bold tracking-[0.25em] mb-5 uppercase opacity-90">
//             Contact Me
//           </p>

//           <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight">
//             Let's Create Something Beautiful Together
//           </h2>

//           <p className="text-black/80 max-w-2xl mb-10 leading-relaxed">
//             Planning a wedding, portrait session, event or brand shoot? Share
//             your date and idea and I'll get back to you within 24 hours.
//           </p>

//           {/* Contact Info */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
//             <div className="bg-black/10 border border-black/20 rounded-2xl p-5 backdrop-blur-md">
//               <p className="text-black/60 text-sm mb-1">Name</p>
//               <h3 className="text-xl font-bold">{contactInfo.name}</h3>
//             </div>

//             <div className="bg-black/10 border border-black/20 rounded-2xl p-5 backdrop-blur-md">
//               <p className="text-black/60 text-sm mb-1">Location</p>
//               <h3 className="text-xl font-bold">{contactInfo.location}</h3>
//             </div>

//             <a
//               href={`mailto:${contactInfo.email}`}
//               className="bg-black/10 border border-black/20 rounded-2xl p-5 backdrop-blur-md hover:bg-white hover:text-black transition"
//             >
//               <p className="text-black/60 text-sm mb-1">Email</p>
//               <h3 className="text-lg md:text-xl font-bold break-all">
//                 {contactInfo.email}
//               </h3>
//             </a>

//             <a
//               href={`tel:${contactInfo.phone}`}
//               className="bg-black/10 border border-black/20 rounded-2xl p-5 backdrop-blur-md hover:bg-white hover:text-black transition"
//             >
//               <p className="text-black/60 text-sm mb-1">Phone</p>
//               <h3 className="text-xl font-bold">{contactInfo.phone}</h3>
//             </a>
//           </div>

//           {/* Buttons */}
//           <div className="flex flex-col sm:flex-row gap-4">
//             <a
//               href={contactInfo.instagram}
//               target="_blank"
//               rel="noreferrer"
//               className="px-8 py-3 rounded-full bg-black text-white font-bold hover:bg-white hover:text-black transition text-center"
//             >
//               Instagram
//             </a>

//             <a
//               href={contactInfo.whatsapp}
//               target="_blank"
//               rel="noreferrer"
//               className="px-8 py-3 rounded-full border border-black text-black font-bold hover:bg-black hover:text-white transition text-center"
//             >
//               WhatsApp
//             </a>

//             <a
//               href={`https://mail.google.com/mail/?view=cm&fs=1&to=${contactInfo.email}&su=Photoshoot Enquiry&body=Hi, I saw your portfolio and would like to book a shoot.`}
//               target="_blank"
//               rel="noreferrer"
//               className="px-8 py-3 rounded-full border border-black text-black font-bold hover:bg-black hover:text-white transition text-center"
//             >
//               Send Email
//             </a>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;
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
    <section id="contact" className="scroll-mt-20 bg-espresso text-cream">
      <div className="mx-auto max-w-[1320px] px-6 py-20 sm:px-10 sm:py-28 lg:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* ---------- MESSAGE ---------- */}
          <Reveal className="lg:col-span-7">
            <p className="mb-5 text-[10.5px] font-medium uppercase tracking-[0.22em] text-cream/55">Contact Me</p>

            <h2 className="font-serif text-4xl font-light uppercase leading-[1.08] tracking-[0.04em] text-cream sm:text-5xl lg:text-6xl">
              Let&rsquo;s create
              <br />
              something
              <br />
              beautiful
            </h2>

            <p className="mt-7 max-w-lg text-[14.5px] leading-[1.85] text-cream/70">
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
            <div className="overflow-hidden rounded-3xl border border-cream/15">
              {details.map((item, index) => {
                const inner = (
                  <>
                    <span className="text-[9.5px] font-medium uppercase tracking-[0.22em] text-cream/50">
                      {item.label}
                    </span>
                    <strong className="mt-1.5 block break-all font-serif text-2xl font-normal tracking-[0.02em] text-cream sm:text-[1.7rem]">
                      {item.value}
                    </strong>
                  </>
                );

                const classes = `block px-7 py-6 transition-colors duration-300 ${
                  index > 0 ? "border-t border-cream/15" : ""
                }`;

                return item.href ? (
                  <a key={item.label} href={item.href} className={`${classes} hover:bg-cream/5`}>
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
