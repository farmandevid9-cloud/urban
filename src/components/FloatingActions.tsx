import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { SALON_INFO } from '../config/salonData';

interface FloatingActionsProps {
  onBookClick: () => void;
}

export function FloatingActions({ onBookClick }: FloatingActionsProps) {
  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={SALON_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with THE URBAN CLUB SALON"
        className="group hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 px-5 py-3.5 bg-[#0B0B0C] text-[#FAF7F2] border border-[#C9A96E]/60 shadow-lg hover:bg-[#C9A96E] hover:text-[#0B0B0C] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#C9A96E]"
      >
        <MessageCircle className="w-4 h-4 text-[#C9A96E] group-hover:text-[#0B0B0C] transition-colors" aria-hidden="true" />
        <span className="text-xs font-semibold tracking-[0.12em] uppercase">WhatsApp</span>
      </a>

      {/* Compact Sticky Mobile Booking Bar (56px height to respect <=15% viewport cap) */}
      <div
        role="region"
        aria-label="Quick salon actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-[#0B0B0C] border-t border-white/15 grid grid-cols-3"
      >
        <a
          href={SALON_INFO.phoneHref}
          className="flex items-center justify-center gap-1.5 text-[11px] font-medium tracking-[0.08em] uppercase text-[#FAF7F2] hover:text-[#DFC693] border-r border-white/10"
        >
          <Phone className="w-3.5 h-3.5 text-[#C9A96E]" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={SALON_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 text-[11px] font-medium tracking-[0.08em] uppercase text-[#FAF7F2] hover:text-[#DFC693] border-r border-white/10"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#C9A96E]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={onBookClick}
          className="flex items-center justify-center gap-1.5 text-[11px] font-semibold tracking-[0.08em] uppercase bg-[#C9A96E] text-[#0B0B0C] cursor-pointer"
        >
          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Book</span>
        </button>
      </div>
    </>
  );
}
