import { motion } from "framer-motion";
import {
  FaPaintBrush,
  FaCamera,
  FaCubes,
} from "react-icons/fa";
import { GiRolledCloth, GiSewingMachine, GiDiamondRing } from "react-icons/gi";
import { services } from "../data/portfolioData";

const iconMap = {
  GiRolledCloth,
  GiSewingMachine,
  FaPaintBrush,
  FaCamera,
  FaCubes,
  GiDiamondRing,
};

export default function Services() {
  return (
    <section id="services" className="py-28 px-6 md:px-10 bg-burgundy relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,white,transparent_60%)]" />
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[0.3em] text-terracotta-light text-sm mb-4">
            Services
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-cream">
            Crafted With Intention
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="group relative rounded-2xl p-8 bg-cream/5 border border-cream/10
                           hover:border-terracotta transition-all duration-300"
                style={{
                  boxShadow: "0 0 0 rgba(201,125,74,0)",
                }}
              >
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100
                                transition-opacity duration-300 pointer-events-none
                                shadow-[0_0_30px_5px_rgba(201,125,74,0.35)]" />
                <Icon className="text-terracotta-light text-3xl mb-5" />
                <h3 className="font-serif text-xl text-cream mb-3">
                  {service.title}
                </h3>
                <p className="text-cream/60 text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}