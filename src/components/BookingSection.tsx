import { FormEvent, useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, CheckCircle2, ExternalLink, MessageCircle, Phone } from 'lucide-react';
import {
  APPOINTMENT_TIME_SLOTS,
  SALON_INFO,
  SALON_SERVICES,
  SERVICE_CATEGORIES,
} from '../config/salonData';

interface BookingSectionProps {
  preselectedService: string;
}

interface FormErrors {
  fullName?: string;
  mobile?: string;
  service?: string;
  date?: string;
  time?: string;
}

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingSection({ preselectedService }: BookingSectionProps) {
  const activeServices = useMemo(() => SALON_SERVICES.filter((s) => s.enabled), []);
  const minDate = useMemo(() => getTodayDateString(), []);

  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [service, setService] = useState(preselectedService || '');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setErrors((prev) => ({ ...prev, service: undefined }));
      setSubmittedUrl(null);
    }
  }, [preselectedService]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const digitsOnly = mobile.replace(/\D/g, '');
    const normalizedDigits =
      digitsOnly.length === 12 && digitsOnly.startsWith('91')
        ? digitsOnly.slice(2)
        : digitsOnly.length === 11 && digitsOnly.startsWith('0')
        ? digitsOnly.slice(1)
        : digitsOnly;

    if (!/^[6-9]\d{9}$/.test(normalizedDigits)) {
      nextErrors.mobile = 'Please enter a valid 10-digit Indian mobile number.';
    }

    if (!service.trim()) {
      nextErrors.service = 'Please select a service for your appointment.';
    }

    if (!date) {
      nextErrors.date = 'Please choose a preferred appointment date.';
    } else if (date < minDate) {
      nextErrors.date = 'Preferred date cannot be in the past.';
    }

    if (!time) {
      nextErrors.time = 'Please choose a preferred time slot.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const lines = [
      'Hello THE URBAN CLUB SALON,',
      'I would like to request an appointment enquiry:',
      '',
      `Name: ${fullName.trim()}`,
      `Mobile: ${mobile.trim()}`,
      `Service: ${service}`,
      `Preferred Date: ${date}`,
      `Preferred Time: ${time}`,
      message.trim() ? `Notes: ${message.trim()}` : null,
      '',
      'Kindly confirm availability.',
    ].filter((line): line is string => line !== null);

    const whatsappUrl = `${SALON_INFO.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
    setSubmittedUrl(whatsappUrl);

    // Programmatic anchor navigation avoids window.open popup blocking
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const resetEnquiry = () => {
    setSubmittedUrl(null);
    setFullName('');
    setMobile('');
    setDate('');
    setTime('');
    setMessage('');
    setErrors({});
  };

  return (
    <section id="booking" className="bg-[#FAF7F2] text-[#141416] py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Editorial Appointment Context */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#A6864C] mb-3">
              Reservations
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.12] font-medium text-[#141416] mb-5">
              Book Your Appointment
            </h2>
            <p className="text-[15px] leading-relaxed text-[#46413B] mb-8">
              Submit your preferred service, date, and time below. Your request is prepared directly
              for our reception desk on WhatsApp for prompt scheduling.
            </p>

            <div className="space-y-5 pt-6 border-t border-[#141416]/12 text-sm">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#6B655D] mb-1">
                  Salon Hours
                </p>
                <p className="font-medium text-[#141416]">{SALON_INFO.hoursDisplay}</p>
              </div>

              <div>
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#6B655D] mb-1">
                  Direct Reception Desk
                </p>
                <a
                  href={SALON_INFO.phoneHref}
                  className="inline-flex items-center gap-2 font-medium tabular-nums text-[#141416] hover:text-[#A6864C] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#A6864C]" aria-hidden="true" />
                  <span>{SALON_INFO.phoneDisplay}</span>
                </a>
              </div>

              <div className="p-4 bg-[#EFE8DC] border border-[#141416]/10 text-[13px] leading-relaxed text-[#46413B]">
                <strong className="font-semibold text-[#141416]">Please Note:</strong> All
                appointments are subject to salon confirmation. Our team will verify stylist
                availability and confirm your slot via WhatsApp or phone.
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Appointment Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-[#EFE8DC]/60 border border-[#141416]/12 p-6 sm:p-8 lg:p-10"
          >
            {submittedUrl ? (
              <div className="py-6 space-y-5" role="status" aria-live="polite">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#A6864C] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-[#141416]">
                      Appointment Enquiry Ready
                    </h3>
                    <p className="text-sm text-[#46413B] mt-1">
                      Your request for <strong className="text-[#141416]">{service}</strong> on{' '}
                      <strong className="tabular-nums text-[#141416]">{date}</strong> at{' '}
                      <strong className="tabular-nums text-[#141416]">{time}</strong> has been
                      formatted for WhatsApp.
                    </p>
                  </div>
                </div>

                <p className="text-xs text-[#6B655D]">
                  If WhatsApp did not open automatically, click below to send your enquiry to{' '}
                  {SALON_INFO.phoneDisplay}. Appointments remain subject to salon confirmation.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase bg-[#0B0B0C] text-[#FAF7F2] hover:bg-[#C9A96E] hover:text-[#0B0B0C] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={resetEnquiry}
                    className="px-5 py-3.5 text-xs font-medium tracking-[0.1em] uppercase border border-[#141416]/25 text-[#141416] hover:border-[#141416] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Edit or New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#141416] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="booking-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                      }}
                      placeholder="e.g. Ayesha Khan"
                      aria-invalid={Boolean(errors.fullName)}
                      className="w-full h-11 px-3.5 bg-[#FAF7F2] border border-[#141416]/20 text-sm text-[#141416] placeholder:text-[#6B655D]/70 focus:outline-none focus:border-[#0B0B0C]"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label
                      htmlFor="booking-mobile"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#141416] mb-2"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="booking-mobile"
                      name="mobile"
                      type="tel"
                      autoComplete="tel"
                      value={mobile}
                      onChange={(e) => {
                        setMobile(e.target.value);
                        if (errors.mobile) setErrors((p) => ({ ...p, mobile: undefined }));
                      }}
                      placeholder="+91 98XXX XXXXX"
                      aria-invalid={Boolean(errors.mobile)}
                      className="w-full h-11 px-3.5 bg-[#FAF7F2] border border-[#141416]/20 text-sm tabular-nums text-[#141416] placeholder:text-[#6B655D]/70 focus:outline-none focus:border-[#0B0B0C]"
                    />
                    {errors.mobile && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.mobile}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Select Service */}
                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#141416] mb-2"
                  >
                    Select Service *
                  </label>
                  <select
                    id="booking-service"
                    name="service"
                    value={service}
                    onChange={(e) => {
                      setService(e.target.value);
                      if (errors.service) setErrors((p) => ({ ...p, service: undefined }));
                    }}
                    aria-invalid={Boolean(errors.service)}
                    className="w-full h-11 px-3.5 bg-[#FAF7F2] border border-[#141416]/20 text-sm text-[#141416] focus:outline-none focus:border-[#0B0B0C]"
                  >
                    <option value="">Choose a service...</option>
                    {SERVICE_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => {
                      const groupServices = activeServices.filter((s) => s.category === cat.id);
                      if (groupServices.length === 0) return null;
                      return (
                        <optgroup key={cat.id} label={cat.label}>
                          {groupServices.map((s) => (
                            <option key={s.id} value={s.name}>
                              {s.name}
                            </option>
                          ))}
                        </optgroup>
                      );
                    })}
                  </select>
                  {errors.service && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.service}</span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Preferred Date */}
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#141416] mb-2"
                    >
                      Preferred Date *
                    </label>
                    <input
                      id="booking-date"
                      name="date"
                      type="date"
                      min={minDate}
                      value={date}
                      onChange={(e) => {
                        setDate(e.target.value);
                        if (errors.date) setErrors((p) => ({ ...p, date: undefined }));
                      }}
                      aria-invalid={Boolean(errors.date)}
                      className="w-full h-11 px-3.5 bg-[#FAF7F2] border border-[#141416]/20 text-sm tabular-nums text-[#141416] focus:outline-none focus:border-[#0B0B0C]"
                    />
                    {errors.date && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.date}</span>
                      </p>
                    )}
                  </div>

                  {/* Preferred Time */}
                  <div>
                    <label
                      htmlFor="booking-time"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#141416] mb-2"
                    >
                      Preferred Time *
                    </label>
                    <select
                      id="booking-time"
                      name="time"
                      value={time}
                      onChange={(e) => {
                        setTime(e.target.value);
                        if (errors.time) setErrors((p) => ({ ...p, time: undefined }));
                      }}
                      aria-invalid={Boolean(errors.time)}
                      className="w-full h-11 px-3.5 bg-[#FAF7F2] border border-[#141416]/20 text-sm tabular-nums text-[#141416] focus:outline-none focus:border-[#0B0B0C]"
                    >
                      <option value="">Select time slot...</option>
                      {APPOINTMENT_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    {errors.time && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.time}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Additional Message */}
                <div>
                  <label
                    htmlFor="booking-message"
                    className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#141416] mb-2"
                  >
                    Additional Message <span className="font-normal text-[#6B655D]">(Optional)</span>
                  </label>
                  <textarea
                    id="booking-message"
                    name="message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share hair length, bridal event date, or any styling preferences..."
                    className="w-full p-3.5 bg-[#FAF7F2] border border-[#141416]/20 text-sm text-[#141416] placeholder:text-[#6B655D]/70 focus:outline-none focus:border-[#0B0B0C] resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs font-semibold tracking-[0.14em] uppercase bg-[#0B0B0C] text-[#FAF7F2] hover:bg-[#C9A96E] hover:text-[#0B0B0C] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#141416]"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Request via WhatsApp</span>
                  </button>

                  <p className="text-xs text-[#6B655D]">
                    Subject to salon confirmation · No prepayment required
                  </p>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
