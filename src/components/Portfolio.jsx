import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { categories, projects } from "../data/portfolioData";

export default function Portfolio() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="portfolio" className="py-28 px-6 md:px-10 bg-cream">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="uppercase tracking-[0.3em] text-terracotta text-sm mb-4">
            Portfolio
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-burgundy">
            Selected Work
          </h2>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm tracking-wide transition-all duration-300 ${
                active === cat
                  ? "bg-burgundy text-cream"
                  : "bg-white/60 text-charcoal/70 hover:bg-terracotta/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence>
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="relative break-inside-avoid rounded-2xl overflow-hidden group cursor-pointer"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent
                             opacity-0 group-hover:opacity-100 transition-opacity duration-400
                             flex flex-col justify-end p-6 translate-y-4 group-hover:translate-y-0
                             transform-gpu transition-transform"
                >
                  <span className="text-terracotta-light text-xs uppercase tracking-widest mb-1">
                    {project.category}
                  </span>
                  <h3 className="font-serif text-xl text-cream mb-2">
                    {project.title}
                  </h3>
                  <p className="text-cream/70 text-xs mb-3 line-clamp-2">
                    {project.description}
                  </p>
                  <span className="text-cream text-sm underline underline-offset-4 decoration-terracotta w-fit">
                    View Project
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}