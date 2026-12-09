import { Clock, ExternalLink, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { SALON_INFO } from '../config/salonData';

export function ContactSection() {
  const verifiedSocialLinks = SALON_INFO.socialLinks.filter(
    (link) => link.verified && Boolean(link.href)
  );

  return (
    <footer id="contact" className="bg-[#0B0B0C] text-[#FAF7F2] pt-16 sm:pt-20 pb-24 md:pb-12">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-white/12 items-stretch">
          {/* Left Column: Address, Hours, Direct Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#DFC693] mb-3">
                Visit Us
              </p>
              <h2 className="font-serif text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.14] font-medium text-[#FAF7F2] mb-8">
                {SALON_INFO.brandName}
              </h2>

              <div className="space-y-6 text-sm">
                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#C9A96E] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#EFE8DC]/60 mb-1">
                      Address
                    </p>
                    <address className="not-italic leading-relaxed text-[#EFE8DC]/90">
                      {SALON_INFO.address.line1}
                      <br />
                      {SALON_INFO.address.line2}
                    </address>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#C9A96E] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#EFE8DC]/60 mb-1">
                      Opening Hours
                    </p>
                    <p className="text-[#EFE8DC]/90">{SALON_INFO.hoursDisplay}</p>
                  </div>
                </div>

                {/* Contact Number */}
                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#C9A96E] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#EFE8DC]/60 mb-1">
                      Telephone &amp; WhatsApp
                    </p>
                    <a
                      href={SALON_INFO.phoneHref}
                      className="tabular-nums text-[#FAF7F2] hover:text-[#DFC693] transition-colors"
                    >
                      {SALON_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 pt-6 border-t border-white/10 space-y-4">
              <div className="flex flex-wrap gap-3">
                <a
                  href={SALON_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.12em] uppercase bg-[#C9A96E] text-[#0B0B0C] hover:bg-[#DFC693] transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Call Salon</span>
                </a>

                <a
                  href={SALON_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-medium tracking-[0.12em] uppercase border border-white/25 text-[#FAF7F2] hover:border-[#C9A96E] hover:text-[#DFC693] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={SALON_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-medium tracking-[0.12em] uppercase border border-white/25 text-[#FAF7F2] hover:border-[#C9A96E] hover:text-[#DFC693] transition-colors whitespace-nowrap shrink-0"
                >
                  <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
              </div>

              {verifiedSocialLinks.length > 0 && (
                <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-[#EFE8DC]/70">
                  <span className="uppercase tracking-[0.12em] text-[#EFE8DC]/50">
                    Verified Links:
                  </span>
                  {verifiedSocialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#DFC693] transition-colors"
                    >
                      <span>{social.label}</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Embedded Google Map */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[340px] lg:min-h-[420px] bg-[#151518] border border-white/12 overflow-hidden">
              <iframe
                title="THE URBAN CLUB SALON Location Map — Dodhpur Chauraha, Civil Lines, Aligarh"
                src={SALON_INFO.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] lg:min-h-[420px] border-0 grayscale-[25%] contrast-[1.04]"
                allowFullScreen
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#EFE8DC]/60">
              <span>Dodhpur Chauraha, Civil Lines, Aligarh 202001</span>
              <a
                href={SALON_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#DFC693] hover:underline"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Quiet Footer Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EFE8DC]/55">
          <p>
            © {new Date().getFullYear()} {SALON_INFO.brandName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#about" className="hover:text-[#FAF7F2] transition-colors">
              About Us
            </a>
            <a href="#services" className="hover:text-[#FAF7F2] transition-colors">
              Services
            </a>
            <a href="#bridal" className="hover:text-[#FAF7F2] transition-colors">
              Bridal Makeup
            </a>
            <a href="#gallery" className="hover:text-[#FAF7F2] transition-colors">
              Gallery
            </a>
            <a href="#booking" className="hover:text-[#FAF7F2] transition-colors">
              Book Appointment
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
