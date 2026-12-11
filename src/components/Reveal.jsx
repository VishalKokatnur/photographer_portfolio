import { motion } from "framer-motion";

/* Fades + slides content up when it scrolls into view (replaces AOS). */
export default function Reveal({ children, delay = 0, y = 24, className = "", as = "div" }) {
  const Tag = motion[as] || motion.div;

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Tag>
  );
}
