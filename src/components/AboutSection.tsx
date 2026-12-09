import { motion } from 'motion/react';
import { ABOUT_SECTION_DATA, SALON_INFO } from '../config/salonData';
import { SalonImage } from './SalonImage';

export function AboutSection() {
  return (
    <section id="about" className="bg-[#FAF7F2] text-[#141416] py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Editorial Salon Photography */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col"
          >
            <div className="relative flex-1 min-h-[320px] sm:min-h-[420px] overflow-hidden bg-[#141416]">
              <SalonImage
                src={ABOUT_SECTION_DATA.image}
                alt={ABOUT_SECTION_DATA.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="pt-3 flex items-center justify-between text-xs text-[#6B655D] border-b border-[#141416]/10 pb-3">
              <span>{SALON_INFO.shortCity}</span>
              <span aria-hidden="true">·</span>
              <span>{SALON_INFO.hoursDisplay}</span>
            </div>
          </motion.div>

          {/* Right Column: Editorial Narrative & Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#A6864C] mb-3">
                {ABOUT_SECTION_DATA.eyebrow}
              </p>
              <h2 className="font-serif text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.14] font-medium text-[#141416] mb-6">
                {ABOUT_SECTION_DATA.headline}
              </h2>

              <div className="space-y-4 text-[15px] leading-relaxed text-[#46413B]">
                {ABOUT_SECTION_DATA.paragraphs.map((text, index) => (
                  <p key={index}>{text}</p>
                ))}
              </div>
            </div>

            {/* 4 Pillars Grid (Clean Hairline Borders, No Pill Badges) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 mt-10 pt-8 border-t border-[#141416]/15">
              {ABOUT_SECTION_DATA.pillars.map((pillar) => (
                <div key={pillar.number}>
                  <div className="flex items-baseline gap-2.5 mb-1.5">
                    <span className="text-xs font-semibold tabular-nums text-[#A6864C]">
                      {pillar.number}.
                    </span>
                    <h3 className="font-serif text-base font-medium text-[#141416]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-[13px] leading-relaxed text-[#6B655D]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
