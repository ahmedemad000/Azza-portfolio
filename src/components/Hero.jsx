import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaInstagram, FaArrowDown } from "react-icons/fa";
import { designer } from "../data/portfolioData";

const headlineLines = ["Where Heritage", "Meets Haute Couture"];

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-charcoal flex flex-col md:flex-row"
    >
      {/* LEFT — Text */}
      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-10 w-full md:w-1/2 h-full flex flex-col justify-center px-8 md:px-16 lg:px-20"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="uppercase tracking-[0.35em] text-terracotta-light text-xs md:text-sm mb-6"
        >
          Fashion Designer — Cairo
        </motion.p>

        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream leading-[1.1] mb-8">
          {headlineLines.map((line, i) => (
            <span key={i} className="block overflow-hidden">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.4 + i * 0.15, duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                className="block"
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="text-cream/70 text-base md:text-lg max-w-md mb-10 leading-relaxed"
        >
          {designer.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="flex items-center gap-6"
        >
          <a
            href="#portfolio"
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full
                       border border-terracotta text-cream font-medium tracking-wide overflow-hidden
                       transition-colors duration-300"
          >
            <span
              className="absolute inset-0 bg-terracotta scale-x-0 group-hover:scale-x-100
                             origin-left transition-transform duration-400 ease-out"
            />
            <span className="relative z-10">View Portfolio</span>
          </a>

          <a
            href={designer.instagram}
            target="_blank"
            rel="noreferrer"
            className="text-cream/60 hover:text-terracotta-light transition-colors text-xl"
          >
            <FaInstagram />
          </a>
        </motion.div>

        {/* Signature accent line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "60px" }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="h-px bg-terracotta mt-14"
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.7 }}
          className="text-cream/40 text-xs tracking-widest mt-4 uppercase"
        >
          Est. 2020 — Modern Sciences & Arts, Cairo
        </motion.p>
      </motion.div>

      {/* RIGHT — Portrait */}
      <div className="relative w-full md:w-1/2 h-1/2 md:h-full overflow-hidden">
        <motion.div
          style={{ y: imageY }}
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1.05, opacity: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img
            src="/images/hero-portrait.jpg"
            alt={designer.name}
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Gradient blend into the text side */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-transparent to-transparent md:block hidden" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent md:hidden block" />
        <div className="absolute inset-0 bg-burgundy/10 mix-blend-multiply" />

        {/* Frame accent */}
        <div className="absolute top-8 right-8 w-16 h-16 border-t border-r border-cream/30 hidden md:block" />
        <div className="absolute bottom-8 right-8 text-cream/50 text-xs tracking-widest uppercase hidden md:block">
          {designer.name}
        </div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        className="absolute bottom-8 left-8 md:left-16 text-cream/50 text-xl z-20"
      >
        <FaArrowDown />
      </motion.a>
    </section>
  );
}