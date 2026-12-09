import { motion } from 'motion/react';
import { ExternalLink, Star } from 'lucide-react';
import { SALON_INFO } from '../config/salonData';

export function ReviewsSection() {
  const { googleRating, googleMapsUrl } = SALON_INFO;

  return (
    <section
      id="reviews"
      className="bg-[#EFE8DC] text-[#141416] py-16 sm:py-20 border-y border-[#141416]/10"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#FAF7F2] border border-[#141416]/12 p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          {/* Rating Figure */}
          <div className="lg:col-span-4 flex flex-col items-start lg:border-r lg:border-[#141416]/12 lg:pr-10">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#A6864C] mb-3">
              Client Recognition
            </p>
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-5xl sm:text-6xl font-medium tabular-nums text-[#141416]">
                {googleRating.score}
              </span>
              <span className="text-sm font-medium tabular-nums text-[#6B655D]">
                / {googleRating.outOf}
              </span>
            </div>

            <div className="flex items-center gap-1.5 my-3" aria-label={`${googleRating.score} out of 5 stars`}>
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className="w-4 h-4 fill-[#C9A96E] text-[#C9A96E]"
                  aria-hidden="true"
                />
              ))}
            </div>

            <p className="text-xs font-medium text-[#46413B]">
              {googleRating.sourceLabel}
            </p>
          </div>

          {/* Transparent Google Maps Link & Explanation */}
          <div className="lg:col-span-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="font-serif text-[clamp(1.6rem,2.6vw,2.25rem)] leading-[1.18] font-medium text-[#141416] mb-3">
                Verified Guest Experiences on Google
              </h2>
              <p className="text-[14px] leading-relaxed text-[#46413B] mb-2">
                We invite prospective guests to read genuine feedback shared directly by clients
                who have visited THE URBAN CLUB SALON in Civil Lines, Aligarh.
              </p>
              <p className="text-xs text-[#6B655D]">
                {googleRating.verificationNote}
              </p>
            </div>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4 text-xs font-semibold tracking-[0.12em] uppercase bg-[#0B0B0C] text-[#FAF7F2] hover:bg-[#C9A96E] hover:text-[#0B0B0C] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#141416]"
            >
              <span>View All Google Reviews</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
