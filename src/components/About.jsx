import { motion } from "framer-motion";
import {
  designer,
  education,
  process,
  technicalSkills,
  softSkills,
} from "../data/portfolioData";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

export default function About() {
  return (
    <section id="about" className="py-28 px-6 md:px-10 bg-cream">
      <div className="max-w-6xl mx-auto">
        {/* Bio */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="text-center max-w-3xl mx-auto mb-24"
        >
          <p className="uppercase tracking-[0.3em] text-terracotta text-sm mb-4">
            About Me
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-burgundy mb-6">
            The Story Behind the Stitches
          </h2>
          <p className="text-charcoal/80 leading-relaxed text-lg">
            {designer.bio}
          </p>
          <p className="mt-6 text-charcoal/60 text-sm tracking-wide">
            {education.degree} — {education.school}, {education.faculty} ({education.years})
          </p>
        </motion.div>

        {/* Process timeline */}
        <div className="grid md:grid-cols-3 gap-10 mb-28">
          {process.map((step, i) => (
            <motion.div
              key={step.step}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              className="relative bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-burgundy/10
                         hover:border-terracotta/50 transition-colors duration-300"
            >
              <span className="font-serif text-5xl text-terracotta/30">
                {step.step}
              </span>
              <h3 className="font-serif text-2xl text-burgundy mt-4 mb-3">
                {step.title}
              </h3>
              <p className="text-charcoal/70 text-sm leading-relaxed">
                {step.description}
              </p>
              {i < process.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-5 w-10 h-px bg-terracotta/40" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Skills */}
        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
          >
            <h3 className="font-serif text-2xl text-burgundy mb-8">
              Technical Specialties
            </h3>
            <div className="space-y-6">
              {technicalSkills.map((skill, i) => (
                <div key={skill.label}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-charcoal/80">{skill.label}</span>
                    <span className="text-terracotta">{skill.level}%</span>
                  </div>
                  <div className="w-full h-2 bg-burgundy/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-burgundy to-terracotta rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
          >
            <h3 className="font-serif text-2xl text-burgundy mb-8">
              Soft Skills
            </h3>
            <div className="flex flex-wrap gap-3">
              {softSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 rounded-full bg-burgundy/5 border border-burgundy/15
                             text-sm text-charcoal/80 hover:bg-terracotta/10 hover:border-terracotta/40
                             transition-colors duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}