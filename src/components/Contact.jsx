import { useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaInstagram } from "react-icons/fa";
import { designer } from "../data/portfolioData";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }
    if (!form.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  return (
    <section id="contact" className="py-28 px-6 md:px-10 bg-cream relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]
                      rounded-full bg-terracotta/10 blur-3xl" />

      <div className="max-w-5xl mx-auto relative z-10 grid md:grid-cols-2 gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="uppercase tracking-[0.3em] text-terracotta text-sm mb-4">
            Contact
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-burgundy mb-6">
            Let's Create Together
          </h2>
          <p className="text-charcoal/70 mb-10 leading-relaxed">
            For collaborations, commissions, or press inquiries — reach out directly.
          </p>

          <div className="space-y-5">
            <a href={`mailto:${designer.email}`} className="flex items-center gap-4 text-charcoal/80 hover:text-terracotta transition-colors">
              <FaEnvelope className="text-terracotta text-lg" /> {designer.email}
            </a>
            <a href={`tel:${designer.phone}`} className="flex items-center gap-4 text-charcoal/80 hover:text-terracotta transition-colors">
              <FaPhone className="text-terracotta text-lg" /> {designer.phone}
            </a>
            <a href={designer.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-4 text-charcoal/80 hover:text-terracotta transition-colors">
              <FaInstagram className="text-terracotta text-lg" /> @azza_elrashidy26
            </a>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-burgundy/10 space-y-5"
        >
          <div>
            <input
              type="text"
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-white border border-burgundy/10 focus:border-terracotta
                         outline-none transition-colors"
            />
            {errors.name && <p className="text-burgundy text-xs mt-1">{errors.name}</p>}
          </div>

          <div>
            <input
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-white border border-burgundy/10 focus:border-terracotta
                         outline-none transition-colors"
            />
            {errors.email && <p className="text-burgundy text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <textarea
              placeholder="Your Message"
              rows="4"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-white border border-burgundy/10 focus:border-terracotta
                         outline-none transition-colors resize-none"
            />
            {errors.message && <p className="text-burgundy text-xs mt-1">{errors.message}</p>}
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-burgundy text-cream font-medium tracking-wide
                       hover:bg-burgundy-dark transition-colors duration-300"
          >
            Send Message
          </button>

          {submitted && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-terracotta text-sm text-center"
            >
              Thank you — your message has been noted!
            </motion.p>
          )}
        </motion.form>
      </div>
    </section>
  );
}