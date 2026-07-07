import { motion } from "framer-motion";
import { 
  FaBriefcase, 
  FaPalette, 
  FaUsers, 
  FaChartLine,
  FaClock,
  FaBuilding,
  FaStar,
  FaArrowRight
} from "react-icons/fa";
import { experience } from "../data/portfolioData";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

// Stats data (customize these)
const stats = [
  { value: 8, label: "Years Experience", icon: FaClock },
  { value: 12, label: "Brands Collaborated", icon: FaBuilding },
  { value: 50, label: "Collections Launched", icon: FaChartLine },
  { value: 30, label: "Awards & Nominations", icon: FaStar },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-28 px-6 md:px-10 bg-cream-dark dark:bg-charcoal/90 transition-colors duration-500 relative overflow-hidden"
    >
      {/* === DECORATIVE BACKGROUND ELEMENTS === */}
      <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-terracotta/5 dark:bg-terracotta/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-burgundy/5 dark:bg-terracotta-light/5 rounded-full blur-3xl" />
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
            Career Journey
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-burgundy dark:text-terracotta-light">
            Professional Experience
          </h2>
          <div className="w-16 h-1 bg-terracotta mx-auto mt-4 rounded-full" />
          <p className="text-charcoal/50 dark:text-cream/40 text-sm mt-4 max-w-2xl mx-auto">
            A decade of creative leadership — from haute couture houses to independent consulting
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
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                whileHover={{ y: -4 }}
                className="bg-white/60 dark:bg-charcoal/60 backdrop-blur-sm rounded-2xl p-6 text-center border border-burgundy/10 dark:border-cream/10 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <Icon className="text-terracotta dark:text-terracotta-light text-2xl mx-auto mb-2" />
                <p className="font-serif text-3xl text-burgundy dark:text-cream font-bold">
                  {stat.value}+
                </p>
                <p className="text-charcoal/50 dark:text-cream/40 text-xs uppercase tracking-[0.15em] mt-1">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* === EXPERIENCE CARDS === */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-8"
        >
          {experience.map((job, index) => {
            // Determine a color for the left border based on index
            const colors = [
              "from-terracotta to-terracotta-light",
              "from-burgundy to-terracotta",
              "from-terracotta-light to-terracotta",
              "from-burgundy/80 to-terracotta/80",
            ];
            const gradient = colors[index % colors.length];

            return (
              <motion.div
                key={job.role}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className="group relative bg-white/80 dark:bg-charcoal/80 backdrop-blur-sm rounded-2xl border border-burgundy/10 dark:border-cream/10 shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden"
              >
                {/* Left accent gradient border */}
                <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${gradient}`} />

                {/* Decorative number badge */}
                <div className="absolute top-4 right-4 text-[10px] font-mono text-charcoal/20 dark:text-cream/20">
                  #{String(index + 1).padStart(2, "0")}
                </div>

                <div className="p-8 md:p-10 pl-10">
                  <div className="flex flex-wrap items-start gap-6">
                    {/* Icon with floating animation */}
                    <motion.div
                      animate={{ y: [0, -4, 0] }}
                      transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut", delay: index * 0.2 }}
                      className="w-14 h-14 rounded-xl bg-terracotta/10 dark:bg-terracotta/20 flex items-center justify-center shrink-0"
                    >
                      <FaBriefcase className="text-terracotta dark:text-terracotta-light text-2xl" />
                    </motion.div>

                    <div className="flex-1 min-w-[200px]">
                      {/* Role and Company */}
                      <h3 className="font-serif text-2xl text-burgundy dark:text-cream">
                        {job.role}
                      </h3>
                      {job.company && (
                        <p className="text-charcoal/60 dark:text-cream/60 text-sm font-medium">
                          {job.company}
                        </p>
                      )}

                      {/* Period and Category badges */}
                      <div className="flex flex-wrap items-center gap-3 mt-2">
                        <span className="text-terracotta dark:text-terracotta-light text-xs uppercase tracking-widest font-semibold">
                          {job.period}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-terracotta/30" />
                        <span className="text-charcoal/40 dark:text-cream/30 text-[10px] uppercase tracking-wider bg-terracotta/5 dark:bg-terracotta/10 px-3 py-0.5 rounded-full border border-terracotta/10">
                          {job.category || "Design"}
                        </span>
                      </div>

                      {/* Responsibilities */}
                      <ul className="mt-4 space-y-2.5">
                        {job.points.map((pt) => (
                          <li
                            key={pt}
                            className="text-charcoal/70 dark:text-cream/70 text-sm leading-relaxed flex items-start gap-3"
                          >
                            <span className="text-terracotta dark:text-terracotta-light text-xs mt-1.5">▹</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Optional: "View Project" link if you have a case study */}
                      {job.link && (
                        <a
                          href={job.link}
                          className="inline-flex items-center gap-2 text-terracotta dark:text-terracotta-light text-sm font-medium mt-4 group-hover:gap-4 transition-all duration-300"
                        >
                          <span>View Case Study</span>
                          <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Hover glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-terracotta/5 to-transparent dark:from-terracotta/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* === BOTTOM CTA / Additional context === */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-14 pt-8 border-t border-charcoal/10 dark:border-cream/10"
        >
          <p className="text-charcoal/30 dark:text-cream/30 text-[10px] uppercase tracking-[0.3em]">
            {experience.length} Roles — Shaping the Future of Fashion
          </p>
        </motion.div>
      </div>
    </section>
  );
}