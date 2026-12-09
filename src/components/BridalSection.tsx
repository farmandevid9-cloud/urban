import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { BRIDAL_SECTION_DATA, SALON_INFO } from '../config/salonData';
import { SalonImage } from './SalonImage';

export function BridalSection() {
  const bridalWhatsAppUrl = `${SALON_INFO.whatsappUrl}?text=${encodeURIComponent(
    BRIDAL_SECTION_DATA.whatsappMessage
  )}`;

  return (
    <section
      id="bridal"
      className="bg-[#0B0B0C] text-[#FAF7F2] py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Bridal Editorial Content */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#DFC693] mb-3">
                {BRIDAL_SECTION_DATA.eyebrow}
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] font-medium text-[#FAF7F2] mb-5">
                {BRIDAL_SECTION_DATA.headline}
              </h2>
              <p className="text-[15px] leading-relaxed text-[#EFE8DC]/85 max-w-xl mb-8">
                {BRIDAL_SECTION_DATA.description}
              </p>

              {/* Bridal Services Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/12">
                {BRIDAL_SECTION_DATA.highlights.map((item, idx) => (
                  <div key={item.title}>
                    <span className="block text-[11px] font-medium tabular-nums tracking-[0.14em] text-[#C9A96E] mb-1">
                      0{idx + 1}.
                    </span>
                    <h3 className="font-serif text-base font-medium text-[#FAF7F2] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-[13px] leading-relaxed text-[#EFE8DC]/70">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-white/12 flex flex-wrap items-center gap-5">
              <motion.a
                href={bridalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 2 }}
                transition={{ duration: 0.2 }}
                className="group inline-flex items-center gap-3 px-7 py-4 text-xs sm:text-[13px] font-semibold tracking-[0.14em] uppercase bg-[#C9A96E] text-[#0B0B0C] hover:bg-[#DFC693] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FAF7F2] focus-visible:outline-offset-2"
              >
                <span>Book Bridal Consultation</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.a>

              <span className="text-xs text-[#EFE8DC]/70">
                Direct WhatsApp consultation · {SALON_INFO.phoneDisplay}
              </span>
            </div>
          </motion.div>

          {/* Right Column: Dual Bridal Photography Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch"
          >
            <div className="col-span-12 sm:col-span-8 relative min-h-[340px] sm:min-h-[460px] overflow-hidden bg-[#151518]">
              <SalonImage
                src={BRIDAL_SECTION_DATA.primaryImage}
                alt="Luxury Indian bride with champagne gold eye makeup and kundan jewellery"
                fallbackTitle="Signature Bridal Look"
                className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="col-span-12 sm:col-span-4 flex flex-col gap-4">
              <div className="relative flex-1 min-h-[220px] overflow-hidden bg-[#151518]">
                <SalonImage
                  src={BRIDAL_SECTION_DATA.secondaryImage}
                  alt="Editorial engagement and reception soft glam makeup"
                  fallbackTitle="Engagement & Reception Glam"
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="p-5 bg-[#151518] border border-white/10">
                <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#C9A96E] mb-1">
                  Private Suite
                </p>
                <p className="text-[13px] leading-relaxed text-[#EFE8DC]/80">
                  Dedicated bridal dressing &amp; draping assistance available by prior reservation.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
