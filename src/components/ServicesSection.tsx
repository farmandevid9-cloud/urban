import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  SALON_SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategoryId,
} from '../config/salonData';
import { SalonImage } from './SalonImage';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | ServiceCategoryId>('all');

  const enabledServices = useMemo(
    () => SALON_SERVICES.filter((service) => service.enabled),
    []
  );

  const visibleServices = useMemo(() => {
    if (activeCategory === 'all') return enabledServices;
    return enabledServices.filter((service) => service.category === activeCategory);
  }, [activeCategory, enabledServices]);

  return (
    <section
      id="services"
      className="bg-[#EFE8DC] text-[#141416] py-16 sm:py-20 lg:py-24 border-t border-[#141416]/10"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#A6864C] mb-3">
              Curated Menu
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3.4vw,2.85rem)] leading-[1.12] font-medium text-[#141416]">
              Our Premium Services
            </h2>
          </div>

          <p className="text-[13px] leading-relaxed text-[#6B655D] max-w-md">
            Every treatment begins with an individual consultation. Menu availability and tailored
            quotes are confirmed prior to your appointment.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Service categories"
          className="flex flex-wrap items-center gap-2 pb-8 mb-8 border-b border-[#141416]/12"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.id;
            const count =
              category.id === 'all'
                ? enabledServices.length
                : enabledServices.filter((s) => s.category === category.id).length;

            if (count === 0) return null;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2.5 text-xs font-medium tracking-[0.08em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#141416] ${
                  isSelected
                    ? 'bg-[#0B0B0C] text-[#FAF7F2]'
                    : 'bg-[#FAF7F2]/75 text-[#46413B] hover:bg-[#FAF7F2] hover:text-[#141416]'
                }`}
              >
                {category.label}
                <span className="ml-2 text-[11px] tabular-nums opacity-65">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {visibleServices.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.45,
                delay: Math.min((idx % 4) * 0.06, 0.24),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group bg-[#FAF7F2] border border-[#141416]/10 flex flex-col overflow-hidden transition-colors duration-200 hover:border-[#A6864C]/50"
            >
              {/* Service Image with Smooth Hover Zoom */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#141416]">
                <SalonImage
                  src={service.image}
                  alt={`${service.name} at THE URBAN CLUB SALON`}
                  fallbackTitle={service.name}
                  className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
                    service.imagePosition || 'object-center'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/45 via-transparent to-transparent"
                />
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#A6864C] mb-1.5">
                    {service.categoryLabel}
                  </p>
                  <h3 className="font-serif text-lg font-medium text-[#141416] mb-2">
                    {service.name}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-[#6B655D]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#141416]/10 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[#46413B]">
                    Enquire for Pricing
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.name)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[11px] font-semibold tracking-[0.1em] uppercase bg-[#0B0B0C] text-[#FAF7F2] hover:bg-[#C9A96E] hover:text-[#0B0B0C] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#141416]"
                  >
                    <span>Book</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
