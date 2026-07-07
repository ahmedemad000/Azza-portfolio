import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useState, useEffect } from "react";
import { 
  FaGraduationCap, 
  FaCertificate, 
  FaAward, 
  FaCalendarAlt, 
  FaClock,
  FaPalette,
  FaChartLine
} from "react-icons/fa";
import { education, certifications } from "../data/portfolioData";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

// Stats data (you can customize these)
const stats = [
  { value: 8, label: "Years Experience", icon: FaClock },
  { value: 50, label: "Projects Completed", icon: FaChartLine },
  { value: 12, label: "Awards Won", icon: FaAward },
  { value: 100, label: "Happy Clients", icon: FaPalette },
];

// Counter animation component
function Counter({ value, label, icon: Icon }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = value / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <div className="w-12 h-12 rounded-full bg-burgundy dark:bg-terracotta/20 flex items-center justify-center mx-auto mb-3">
        <Icon className="text-terracotta dark:text-terracotta-light text-lg" />
      </div>
      <p className="font-serif text-3xl md:text-4xl text-burgundy dark:text-cream font-bold">
        {count}+
      </p>
      <p className="text-charcoal/50 dark:text-cream/40 text-xs uppercase tracking-[0.15em] mt-1">
        {label}
      </p>
    </motion.div>
  );
}

export default function Education() {
  return (
    <section
      id="education"
      className="py-28 px-6 md:px-10 bg-cream dark:bg-charcoal transition-colors duration-500 relative overflow-hidden"
    >
      {/* === DECORATIVE BACKGROUND ELEMENTS === */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-br from-terracotta/5 to-transparent dark:from-terracotta/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-burgundy/5 to-transparent dark:from-terracotta-light/5 rounded-full blur-3xl" />
      
      {/* Decorative line pattern */}
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM5OTkiIGZpbGwtb3BhY2l0eT0iMC40Ij48cGF0aCBkPSJNMzYgMzR2LTRoNHY0aC00em0wIDB2LTRoLTR2NGg0eiIvPjwvZz48L2c+PC9zdmc+')] bg-repeat" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* === SECTION TITLE === */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-terracotta/10 dark:bg-terracotta/20 text-terracotta dark:text-terracotta-light text-xs font-semibold tracking-[0.2em] px-4 py-1.5 rounded-full mb-4">
            Background & Credentials
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-burgundy dark:text-terracotta-light">
            Education &amp; Certifications
          </h2>
          <div className="w-16 h-1 bg-terracotta mx-auto mt-4 rounded-full" />
          <p className="text-charcoal/50 dark:text-cream/40 text-sm mt-4 max-w-2xl mx-auto">
            A foundation of excellence — blending formal education with continuous professional development
          </p>
        </motion.div>

        {/* === STATS ROW === */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat) => (
            <Counter key={stat.label} {...stat} />
          ))}
        </motion.div>

        {/* === MAIN GRID: Degree + Certifications === */}
        <div className="grid md:grid-cols-2 gap-10 lg:gap-14">
          {/* === LEFT COLUMN: DEGREE (Hero Card) === */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative group"
          >
            {/* Glowing border effect */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-terracotta via-terracotta-light to-terracotta rounded-2xl blur opacity-20 group-hover:opacity-60 transition duration-700" />

            <div className="relative bg-white/80 dark:bg-charcoal/90 backdrop-blur-sm border border-white/20 dark:border-cream/10 rounded-2xl p-8 md:p-10 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
              {/* Decorative corner accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-terracotta/5 to-transparent rounded-tr-2xl" />
              
              {/* Icon with floating animation */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="w-16 h-16 rounded-2xl bg-terracotta/10 dark:bg-terracotta/20 flex items-center justify-center mb-6 relative"
              >
                <FaGraduationCap className="text-terracotta dark:text-terracotta-light text-3xl" />
                {/* Decorative dot */}
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-terracotta rounded-full animate-pulse" />
              </motion.div>

              <h3 className="font-serif text-2xl md:text-3xl text-burgundy dark:text-cream mb-1">
                {education.degree}
              </h3>
              <p className="text-charcoal/80 dark:text-cream/70 font-medium text-lg">
                {education.school}
              </p>
              <p className="text-charcoal/50 dark:text-cream/40 text-sm mb-2">
                {education.faculty}
              </p>

              {/* Year Badge */}
              <div className="inline-flex items-center gap-2 bg-terracotta/10 dark:bg-terracotta/20 px-4 py-1.5 rounded-full mb-4">
                <FaCalendarAlt className="text-terracotta dark:text-terracotta-light text-xs" />
                <span className="text-terracotta dark:text-terracotta-light text-xs uppercase tracking-widest font-semibold">
                  {education.years}
                </span>
              </div>

              {/* Grade / Honors */}
              {education.grade && (
                <div className="mt-4 p-4 bg-cream-dark/50 dark:bg-charcoal/50 rounded-xl border border-burgundy/5 dark:border-cream/5">
                  <p className="text-sm text-charcoal/70 dark:text-cream/60">
                    <span className="font-semibold text-burgundy dark:text-terracotta-light">
                      🏅 Honors:
                    </span>{" "}
                    {education.grade}
                  </p>
                </div>
              )}

              {/* Specialization Tags */}
              {education.specialties && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {education.specialties.map((spec) => (
                    <span
                      key={spec}
                      className="text-xs bg-terracotta/10 dark:bg-terracotta/20 text-terracotta dark:text-terracotta-light px-3 py-1 rounded-full border border-terracotta/10 dark:border-terracotta/20"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>

          {/* === RIGHT COLUMN: CERTIFICATIONS (Modern Card Layout) === */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-5"
          >
            {/* Header with decorative line */}
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-0.5 bg-terracotta/30 dark:bg-terracotta-light/30" />
              <p className="text-charcoal/50 dark:text-cream/40 text-[10px] uppercase tracking-[0.2em] font-medium">
                Professional Credentials
              </p>
              <div className="flex-1 h-0.5 bg-terracotta/30 dark:bg-terracotta-light/30" />
            </div>

            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                variants={itemVariants}
                whileHover={{
                  scale: 1.02,
                  x: 6,
                  transition: { type: "spring", stiffness: 300 },
                }}
                className="group relative bg-white/60 dark:bg-charcoal/60 backdrop-blur-sm border border-burgundy/10 dark:border-cream/10 rounded-xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Subtle hover background glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-terracotta/5 to-transparent dark:from-terracotta/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Number badge */}
                <div className="absolute top-3 right-3 text-[10px] font-mono text-charcoal/20 dark:text-cream/20">
                  #{String(index + 1).padStart(2, "0")}
                </div>

                <div className="relative flex items-start gap-4">
                  {/* Icon with background */}
                  <div className="w-10 h-10 rounded-lg bg-terracotta/10 dark:bg-terracotta/20 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300">
                    <FaCertificate className="text-terracotta dark:text-terracotta-light text-lg" />
                  </div>

                  <div className="flex-1">
                    <p className="text-charcoal dark:text-cream font-semibold text-sm md:text-base group-hover:text-terracotta dark:group-hover:text-terracotta-light transition-colors">
                      {cert.title}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
                      {cert.org && (
                        <span className="text-charcoal/60 dark:text-cream/50 text-xs font-medium">
                          {cert.org}
                        </span>
                      )}
                      <span className="text-charcoal/40 dark:text-cream/30 text-xs flex items-center gap-1">
                        <span className="w-1 h-1 rounded-full bg-terracotta/30" />
                        {cert.date}
                      </span>
                      {cert.credentialId && (
                        <span className="text-charcoal/30 dark:text-cream/20 text-[10px] font-mono">
                          ID: {cert.credentialId}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Footer with total count */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-6 pt-4 border-t border-charcoal/10 dark:border-cream/10 text-center"
            >
              <p className="text-charcoal/30 dark:text-cream/30 text-[10px] uppercase tracking-[0.3em]">
                {certifications.length} Verified Credentials
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* === BOTTOM TIMELINE (Optional, adds luxury feel) === */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 pt-8 border-t border-charcoal/10 dark:border-cream/10"
        >
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-terracotta" />
              <span className="text-charcoal/40 dark:text-cream/30 text-xs uppercase tracking-widest">
                {education.years.split("–")[0]} — Started Journey
              </span>
            </div>
            <div className="w-16 h-0.5 bg-terracotta/20 dark:bg-terracotta-light/20 hidden md:block" />
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-terracotta/50" />
              <span className="text-charcoal/40 dark:text-cream/30 text-xs uppercase tracking-widest">
                {education.years.split("–")[1]} — Graduated
              </span>
            </div>
            <div className="w-16 h-0.5 bg-terracotta/20 dark:bg-terracotta-light/20 hidden md:block" />
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-terracotta" />
              <span className="text-charcoal/40 dark:text-cream/30 text-xs uppercase tracking-widest">
                Today — {certifications.length} Certifications
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}