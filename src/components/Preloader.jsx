// import { site } from "../data";
// import React, { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';

// const Preloader = () => {
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     // Wait for the fill animation (1.6s) + a small pause
//     // before the shutter goes up smoothly.
//     const timer = setTimeout(() => {
//       setIsLoading(false);
//     }, 2200);

//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <AnimatePresence>
//       {isLoading && (
//         <motion.div
//           key="preloader"
//           initial={{ y: 0 }}
//           exit={{ y: "-100%" }}
//           transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
//           className="fixed inset-0 w-full h-screen bg-[#FFC107] z-[100000] flex items-center justify-center"
//         >
//           {/* Logo Container */}
//           <motion.div
//             exit={{ opacity: 0, scale: 0.95, y: -20 }}
//             transition={{ duration: 0.4, ease: "easeOut" }}
//             className="relative text-5xl md:text-7xl font-black tracking-tighter"
//           >
//             {/* Background text (empty state) */}
//             <div className="text-black/15">
//               {site.firstName}<span className="text-black/15">.</span>
//             </div>

//             {/* Foreground text (fill state) */}
//             <motion.div
//               className="absolute top-0 left-0 text-black overflow-hidden whitespace-nowrap"
//               initial={{ clipPath: 'inset(100% 0 0 0)' }}
//               animate={{ clipPath: 'inset(0% 0 0 0)' }}
//               transition={{ duration: 1.6, ease: "easeInOut", delay: 0.2 }}
//             >
//               {site.firstName}..<span className="text-white">.</span>
//             </motion.div>
//           </motion.div>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// };

// export default Preloader;
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { site } from "../data";

const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // fill animation (1.6s) + a small pause, then the curtain lifts
    const timer = setTimeout(() => setIsLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100000] flex h-screen w-full flex-col items-center justify-center bg-cream"
        >
          <motion.div
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            {/* name that "develops" from bottom to top, like a print */}
            <div className="relative font-serif text-5xl font-light uppercase tracking-[0.3em] md:text-7xl">
              <div className="text-espresso/15">{site.firstName}</div>

              <motion.div
                className="absolute left-0 top-0 overflow-hidden whitespace-nowrap text-espresso"
                initial={{ clipPath: "inset(100% 0 0 0)" }}
                animate={{ clipPath: "inset(0% 0 0 0)" }}
                transition={{ duration: 1.6, ease: "easeInOut", delay: 0.2 }}
              >
                {site.firstName}
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="eyebrow mt-6"
            >
              Photography
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
