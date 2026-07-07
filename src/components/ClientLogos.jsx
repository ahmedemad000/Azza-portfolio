import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const logos = [
  {
    name: "Orascom Development",
    src: "/images/clients/orascom-development.jpg"
  },
  {
    name: "LC Waikiki",
    src: "/images/clients/lc-waikiki.svg"
  },
  {
    name: "UNICEF Egypt",
    src: "/images/clients/unicef-egypt.jpg"
  },
  {
    name: "MSA University",
    src: "public/images/clients/msa-university.jpg"
  },
  {
    name: "Lamasat Gallery",
    src: "/images/clients/lamasat-gallery.jpeg"
  },
  {
    name: "EWST Fashion Lab",
    src: "/images/clients/ewst-fashion-lab.jpg"
  },
];

export default function ClientLogos() {
  return (
    <section className="py-16 bg-cream dark:bg-charcoal border-t border-b border-burgundy/10 dark:border-cream/10">
      <div className="max-w-6xl mx-auto px-4">
        <p className="text-center text-charcoal/40 dark:text-cream/30 text-xs tracking-[0.3em] uppercase mb-6">
          Trusted By Leading Brands
        </p>
        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
          breakpoints={{
            320: { slidesPerView: 2, spaceBetween: 20 },
            640: { slidesPerView: 3, spaceBetween: 30 },
            1024: { slidesPerView: 6, spaceBetween: 40 },
          }}
          className="py-4"
        >
          {logos.map((logo) => (
            <SwiperSlide key={logo.name}>
              <div className="flex items-center justify-center h-32 grayscale  hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer group">
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="h-20 w-auto max-w-[140px] object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}