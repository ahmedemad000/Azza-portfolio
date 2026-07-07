import { motion } from "framer-motion";

// Data exactly from your image.png
const directionItems = [
  { id: "01", title: "Creative Director",subtitle: "CREATIVE LEADERSHIP" },
  { id: "02", title: "Creative Director",subtitle: "CREATIVE LEADERSHIP" 
 },
  { id: "03", title: "Creative Director & Strategy",subtitle: "STRATEGY & VISION" },
  { id: "04", title: "Creative Director",subtitle: "CREATIVE LEADERSHIP" },
];

export default function CreativeDirection() {
  return (
    <section
      id="creative-direction"
      className="py-28 px-6 md:px-10 bg-burgundy/5 dark:bg-charcoal/95 transition-colors duration-500 relative overflow-hidden"
    >
      {/* Subtle background decoration (adds warmth without overpowering) */}
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_bottom_left,#F4A261,transparent_70%)] dark:opacity-10" />
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-terracotta/5 dark:bg-terracotta/10 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10 grid md:grid-cols-2 gap-16 items-center">
        {/* ===== LEFT COLUMN: Intro Text ===== */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Badge - FIXED: dark text for light bg */}
          <span className="inline-block bg-terracotta/10 text-terracotta dark:text-terracotta-light text-xs font-semibold tracking-[0.2em] px-4 py-1.5 rounded-full mb-4">
            CASE STUDY
          </span>

          {/* Title - FIXED: Burgundy for light mode, Terracotta-light for dark */}
          <h2 className="font-serif text-3xl md:text-4xl text-burgundy dark:text-terracotta-light mb-6">
            Creative Direction — Brand Project
          </h2>

          {/* Description - FIXED: Dark gray/charcoal for light mode, muted cream for dark */}
          <p className="text-charcoal/70 dark:text-cream/60 leading-relaxed mb-8">
            A full brand identity project inspired by art movements and artistic
            styles, rooted in the power of human emotion. The brand positions
            itself as innovative, contemporary, and driven by creative vision.
          </p>

          {/* Key highlights as a list - FIXED colors */}
          <ul className="space-y-3">
            <li className="flex gap-3 text-charcoal/70 dark:text-cream/60 text-sm leading-relaxed">
              <span className="text-terracotta dark:text-terracotta-light shrink-0">✦</span>
              Art movement–inspired identity systems
            </li>
            <li className="flex gap-3 text-charcoal/70 dark:text-cream/60 text-sm leading-relaxed">
              <span className="text-terracotta dark:text-terracotta-light shrink-0">✦</span>
              Emotional storytelling through visual design
            </li>
            <li className="flex gap-3 text-charcoal/70 dark:text-cream/60 text-sm leading-relaxed">
              <span className="text-terracotta dark:text-terracotta-light shrink-0">✦</span>
              Contemporary innovation meets human emotion
            </li>
          </ul>
        </motion.div>

        {/* ===== RIGHT COLUMN: 2×2 Grid (01–04) ===== */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 gap-4 md:gap-5"
        >
          {directionItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="relative group bg-white/70 dark:bg-charcoal/60 backdrop-blur-sm border border-burgundy/10 dark:border-cream/10 rounded-2xl p-6 md:p-8 shadow-md hover:shadow-xl hover:border-terracotta/30 dark:hover:border-terracotta-light/30 transition-all duration-300 overflow-hidden"
            >
              {/* Watermark Number - FIXED: Very faint for both themes */}
              <span className="absolute top-3 right-4 font-serif text-5xl md:text-6xl font-bold text-burgundy/10 dark:text-cream/10 select-none pointer-events-none">
                {item.id}
              </span>

              {/* Decorative accent line */}
              <div className="w-8 h-0.5 bg-terracotta/40 dark:bg-terracotta-light/40 mb-4 group-hover:w-12 transition-all duration-300" />

              {/* Item Title - FIXED: Full opacity for readability */}
              <h3 className="font-serif text-base md:text-lg text-burgundy dark:text-cream relative z-10">
                {item.title}
              </h3>

              {/* Optional tiny subtitle for context */}
              <p className="text-charcoal/40 dark:text-cream/30 text-[10px] uppercase tracking-wider mt-1 relative z-10">
                {item.id === "03" ? "Strategy & Vision" : "Creative Leadership"}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ===== Footer accent ===== */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mt-16 relative z-10"
      >
        <p className="text-xs uppercase tracking-[0.3em] text-charcoal/30 dark:text-cream/30">
          Blending Art Movements with Modern Identity
        </p>
      </motion.div>
    </section>
  );
}