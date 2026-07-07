import { motion } from "framer-motion";
import { GiWalk, GiDress } from "react-icons/gi";
import { FaArrowRight } from "react-icons/fa";
import { fashionShow, costumeDesign } from "../data/portfolioData";

const items = [
  { 
    ...fashionShow, 
    icon: GiWalk, 
    image: "/images/fashion-show.jpg",
    category: "Runway Collection"
  },
  { 
    ...costumeDesign, 
    icon: GiDress, 
    image: "/images/costume-design.jpg",
    category: "Theatrical Costume"
  },
];

export default function FashionShowCostume() {
  return (
    <section className="py-28 px-6 md:px-10 bg-cream dark:bg-charcoal transition-colors duration-500 relative overflow-hidden">
      {/* === Background Decorations === */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-terracotta/5 dark:bg-terracotta/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-burgundy/5 dark:bg-terracotta/5 rounded-full blur-3xl" />
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM5OTkiIGZpbGwtb3BhY2l0eT0iMC40Ij48cGF0aCBkPSJNMzYgMzR2LTRoNHY0aC00em0wIDB2LTRoLTR2NGg0eiIvPjwvZz48L2c+PC9zdmc+')] bg-repeat" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* === Section Header === */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-terracotta/10 dark:bg-terracotta/20 text-terracotta dark:text-terracotta-light text-xs font-semibold tracking-[0.2em] px-4 py-1.5 rounded-full mb-4">
            On the Runway
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-burgundy dark:text-terracotta-light">
            Fashion Show &amp; Costume Design
          </h2>
          <div className="w-16 h-1 bg-terracotta mx-auto mt-4 rounded-full" />
          <p className="text-charcoal/50 dark:text-cream/40 text-sm mt-4 max-w-2xl mx-auto">
            From the catwalk to the stage — bringing visionary designs to life
          </p>
        </motion.div>

        {/* === Grid === */}
        <div className="grid md:grid-cols-2 gap-8">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6, ease: "easeOut" }}
                whileHover={{ y: -8 }}
                className="group relative rounded-2xl overflow-hidden h-[420px] shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                {/* === Image === */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* === Gradient Overlay === */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/50 to-transparent" />
                
                {/* === Hover Overlay === */}
                <div className="absolute inset-0 bg-burgundy/30 dark:bg-terracotta/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* === Category Badge (NEW) === */}
                <div className="absolute top-6 left-6">
                  <span className="bg-cream/20 dark:bg-charcoal/50 backdrop-blur-sm text-cream text-[10px] uppercase tracking-[0.15em] px-3 py-1.5 rounded-full border border-cream/20">
                    {item.category || "Featured"}
                  </span>
                </div>

                {/* === Content === */}
                <div className="absolute bottom-0 left-0 p-8 md:p-10 w-full">
                  {/* Icon with floating animation */}
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ 
                      repeat: Infinity, 
                      duration: 3, 
                      ease: "easeInOut",
                      delay: i * 0.5
                    }}
                    className="w-12 h-12 rounded-xl bg-cream/10 backdrop-blur-sm flex items-center justify-center mb-4 border border-cream/10"
                  >
                    <Icon className="text-terracotta-light text-2xl" />
                  </motion.div>

                  <h3 className="font-serif text-2xl md:text-3xl text-cream mb-2">
                    {item.title}
                  </h3>
                  <p className="text-cream/70 text-sm max-w-sm leading-relaxed">
                    {item.description}
                  </p>

                  {/* === "View Project" Link (NEW) === */}
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 + 0.2 }}
                    className="flex items-center gap-2 text-terracotta-light text-sm font-medium mt-4 group-hover:gap-4 transition-all duration-300"
                  >
                    <span>View Project</span>
                    <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
                  </motion.div>
                </div>

                {/* === Decorative corner accent === */}
                <div className="absolute top-6 right-6 w-12 h-12 border-t-2 border-r-2 border-cream/10 rounded-tr-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            );
          })}
        </div>

        {/* === Bottom Tagline === */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-14 pt-8 border-t border-charcoal/10 dark:border-cream/10"
        >
          <p className="text-charcoal/30 dark:text-cream/30 text-[10px] uppercase tracking-[0.3em]">
            🎭 Where Vision Meets Fabric — Explore the Full Collection
          </p>
        </motion.div>
      </div>
    </section>
  );
}