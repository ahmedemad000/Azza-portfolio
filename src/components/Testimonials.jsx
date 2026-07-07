import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Parallax, Pagination, EffectFade } from "swiper/modules";
import { motion } from "framer-motion";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import { testimonials } from "../data/portfolioData";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-28 px-6 md:px-10 bg-charcoal relative overflow-hidden"
    >
      {/* Background Texture with Parallax */}
      <div
        slot="container-start"
        className="absolute inset-0 bg-[url('/images/texture-bg.jpg')] bg-cover opacity-10"
        data-swiper-parallax="30%"
      />

      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14 relative z-10"
      >
        <p className="uppercase tracking-[0.3em] text-terracotta-light text-sm mb-4">
          Testimonials
        </p>
        <h2 className="font-serif text-3xl md:text-5xl text-cream">
          Kind Words
        </h2>
      </motion.div>

      {/* Swiper Carousel */}
      <Swiper
        modules={[Autoplay, Parallax, Pagination, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        parallax={true}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        pagination={{ 
          clickable: true,
          bulletClass: "swiper-pagination-bullet !bg-cream/30 !opacity-100",
          bulletActiveClass: "!bg-terracotta !w-8 !rounded-full",
        }}
        loop={true}
        className="max-w-4xl mx-auto relative z-10 pb-14"
      >
        {testimonials.map((t, index) => (
          <SwiperSlide key={t.name}>
            <div className="px-4 md:px-8">
              {/* Glassmorphism Card */}
              <div 
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl"
                data-swiper-parallax="-10%"
              >
                {/* Client Header: Avatar + Name/Role */}
                <div className="flex items-center gap-5 mb-6">
                  <img
                    src={
                      t.image ||
                      `https://ui-avatars.com/api/?name=${t.name}&background=F4A261&color=fff&size=64&bold=true`
                    }
                    alt={t.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-terracotta/30"
                  />
                  <div className="text-left">
                    <p className="text-cream font-semibold text-lg">
                      {t.name}
                    </p>
                    <p className="text-cream/40 text-sm">{t.role}</p>
                  </div>
                </div>

                {/* Star Rating */}
                <div className="flex text-sm mb-4 gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={
                        i < (t.rating || 5)
                          ? "text-terracotta-light"
                          : "text-cream/20"
                      }
                    />
                  ))}
                </div>

                {/* Quote Icon + Text */}
                <FaQuoteLeft className="text-terracotta/20 text-5xl mb-3" />
                <p
                  className="font-serif text-lg md:text-2xl text-cream/90 leading-relaxed"
                  data-swiper-parallax="-20%"
                >
                  "{t.quote}"
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}