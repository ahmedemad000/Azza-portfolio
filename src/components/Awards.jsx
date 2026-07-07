import { motion } from "framer-motion";
import { FaTrophy, FaMedal, FaCrown } from "react-icons/fa";

const awards = [
  { title: "Best Fashion Designer 2023", org: "MENA Fashion Awards", icon: FaCrown },
  { title: "Sustainable Fashion Innovator", org: "Ethical Fashion Forum", icon: FaMedal },
  { title: "Haute Couture Excellence", org: "Paris Fashion Week", icon: FaTrophy },
];

export default function Awards() {
  return (
    <section className="py-20 px-6 md:px-10 bg-cream-dark dark:bg-charcoal/90">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-terracotta text-xs tracking-[0.3em] uppercase">Recognition</span>
          <h2 className="font-serif text-3xl md:text-4xl text-burgundy dark:text-terracotta-light mt-2">
            Awards & Achievements
          </h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {awards.map((award, i) => {
            const Icon = award.icon;
            return (
              <motion.div
                key={award.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-white/70 dark:bg-charcoal/70 backdrop-blur-sm rounded-2xl p-8 text-center border border-burgundy/10 dark:border-cream/10 shadow-md hover:shadow-xl transition-all"
              >
                <Icon className="text-terracotta text-4xl mx-auto mb-4" />
                <h3 className="font-serif text-lg text-burgundy dark:text-cream">{award.title}</h3>
                <p className="text-charcoal/50 dark:text-cream/40 text-sm">{award.org}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}