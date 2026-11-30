import { FormEvent, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Phone,
  Mail,
  MessageCircle,
  CheckCircle2,
  Send,
  AlertCircle,
} from 'lucide-react';
import { CONTACT_INFO, SERVICES } from '../data/siteData';

interface ContactSectionProps {
  preselectedService: string;
}

interface FormState {
  fullName: string;
  phoneNumber: string;
  serviceRequired: string;
  plotSize: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phoneNumber?: string;
  serviceRequired?: string;
  plotSize?: string;
  message?: string;
}

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phoneNumber: '',
    serviceRequired: preselectedService || SERVICES[0].title,
    plotSize: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, serviceRequired: preselectedService }));
    }
  }, [preselectedService]);

  const validate = (data: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digitsOnly = data.phoneNumber.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phoneNumber = 'Please enter a valid 10–15 digit phone or WhatsApp number.';
    }
    if (!data.serviceRequired.trim()) {
      nextErrors.serviceRequired = 'Please select a construction service.';
    }
    if (data.plotSize.trim().length < 2) {
      nextErrors.plotSize = 'Please enter your plot size or project area (e.g., 10 Marla, 1 Kanal).';
    }
    if (data.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief note about your construction requirements.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedData({ ...form });
  };

  const buildInquiryText = (data: FormState) =>
    `Assalam-o-Alaikum A.M. BUILDERS,\n\nName: ${data.fullName}\nPhone: ${data.phoneNumber}\nService: ${data.serviceRequired}\nPlot Size: ${data.plotSize}\nProject Details: ${data.message}`;

  return (
    <section id="contact" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-14"
        >
          <p className="text-sm font-semibold tracking-wide text-[#0284C7] mb-2">
            Direct Consultation
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1D3A] [text-wrap:balance]">
            Let&apos;s Build Your Dream Home
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Speak directly with our construction desk for plot inspections, grey structure
            estimates, turnkey home construction, or 3D architectural design consultations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Direct Contact Channels (5 columns) */}
          <div className="lg:col-span-5 space-y-5">
            {CONTACT_INFO.phones.map((phone, idx) => (
              <div
                key={phone.display}
                className="rounded-xl border border-slate-200 bg-[#F4F6FA] p-6 transition-colors hover:border-[#0284C7]/40"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#0284C7]">
                      Phone &amp; WhatsApp {idx + 1} · {phone.label}
                    </p>
                    <p className="mt-1 font-mono-tabular text-2xl font-bold text-[#0B1D3A]">
                      {phone.display}
                    </p>
                  </div>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0B1D3A] text-[#38BDF8]">
                    <Phone className="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={phone.telHref}
                    className="inline-flex flex-1 min-w-[120px] items-center justify-center gap-2 rounded-md bg-[#0B1D3A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#143666] transition-colors whitespace-nowrap"
                  >
                    <Phone className="h-4 w-4 text-[#38BDF8]" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={phone.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 min-w-[140px] items-center justify-center gap-2 rounded-md border border-[#0B1D3A]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1D3A] hover:bg-[#E0F2FE] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4 text-[#0284C7]" />
                    <span>WhatsApp Now</span>
                  </a>
                </div>
              </div>
            ))}

            {/* Email Card */}
            <div className="rounded-xl border border-slate-200 bg-[#0B1D3A] p-6 text-white">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#7DD3FC]">Official Email</p>
                  <p className="mt-1 text-lg sm:text-xl font-semibold text-white break-all">
                    {CONTACT_INFO.email}
                  </p>
                </div>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#38BDF8]">
                  <Mail className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-5">
                <a
                  href={CONTACT_INFO.emailHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#38BDF8] px-4 py-2.5 text-sm font-semibold text-[#061226] hover:bg-[#7DD3FC] transition-colors whitespace-nowrap"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send Email</span>
                </a>
              </div>
            </div>
          </div>

          {/* Validated Consultation Form (7 columns) */}
          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6 sm:p-10 shadow-[0_12px_36px_rgba(11,29,58,0.05)]">
            {submittedData ? (
              <div className="py-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E0F2FE] text-[#0284C7] mb-5">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#0B1D3A]">
                  Consultation Inquiry Prepared
                </h3>
                <p className="mt-2 text-base text-slate-600 leading-relaxed">
                  Thank you, <span className="font-semibold text-[#0B1D3A]">{submittedData.fullName}</span>. Your
                  project details for{' '}
                  <span className="font-semibold text-[#0B1D3A]">
                    {submittedData.serviceRequired}
                  </span>{' '}
                  ({submittedData.plotSize}) are ready. Send them directly to our engineers via
                  WhatsApp or Email for immediate response:
                </p>

                <div className="mt-6 rounded-lg bg-[#F4F6FA] border border-slate-200 p-4 text-sm text-slate-700 space-y-1.5">
                  <p>
                    <span className="font-semibold text-[#0B1D3A]">Name:</span>{' '}
                    {submittedData.fullName}
                  </p>
                  <p>
                    <span className="font-semibold text-[#0B1D3A]">Phone:</span>{' '}
                    {submittedData.phoneNumber}
                  </p>
                  <p>
                    <span className="font-semibold text-[#0B1D3A]">Service:</span>{' '}
                    {submittedData.serviceRequired}
                  </p>
                  <p>
                    <span className="font-semibold text-[#0B1D3A]">Plot Size:</span>{' '}
                    {submittedData.plotSize}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={`https://wa.me/923214441474?text=${encodeURIComponent(
                      buildInquiryText(submittedData)
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-[#0B1D3A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#143666] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4 text-[#38BDF8]" />
                    <span>Send via WhatsApp (0321-4441474)</span>
                  </a>

                  <a
                    href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                      `Construction Inquiry – ${submittedData.serviceRequired}`
                    )}&body=${encodeURIComponent(buildInquiryText(submittedData))}`}
                    className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B1D3A] hover:bg-slate-50 transition-colors whitespace-nowrap"
                  >
                    <Mail className="h-4 w-4 text-[#0284C7]" />
                    <span>Send via Email</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedData(null);
                      setForm({
                        fullName: '',
                        phoneNumber: '',
                        serviceRequired: SERVICES[0].title,
                        plotSize: '',
                        message: '',
                      });
                    }}
                    className="text-sm font-medium text-slate-600 hover:text-[#0B1D3A] px-3 py-2"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="border-b border-slate-100 pb-4 mb-2">
                  <h3 className="font-display text-xl font-bold text-[#0B1D3A]">
                    Request a Project Consultation
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Share your plot size and requirements. Our engineers respond promptly.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-semibold text-[#0B1D3A] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => {
                        setForm({ ...form, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                      }}
                      placeholder="e.g. Tariq Mahmood"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`w-full rounded-md border px-4 py-2.5 text-sm text-[#0B1D3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#38BDF8] ${
                        errors.fullName ? 'border-red-500 bg-red-50/40' : 'border-slate-300 bg-white'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="phoneNumber"
                      className="block text-sm font-semibold text-[#0B1D3A] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phoneNumber"
                      name="phoneNumber"
                      type="tel"
                      value={form.phoneNumber}
                      onChange={(e) => {
                        setForm({ ...form, phoneNumber: e.target.value });
                        if (errors.phoneNumber) setErrors({ ...errors, phoneNumber: undefined });
                      }}
                      placeholder="e.g. 0300-1234567"
                      aria-invalid={Boolean(errors.phoneNumber)}
                      className={`w-full rounded-md border px-4 py-2.5 text-sm text-[#0B1D3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#38BDF8] ${
                        errors.phoneNumber
                          ? 'border-red-500 bg-red-50/40'
                          : 'border-slate-300 bg-white'
                      }`}
                    />
                    {errors.phoneNumber && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.phoneNumber}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Construction Service Required */}
                  <div>
                    <label
                      htmlFor="serviceRequired"
                      className="block text-sm font-semibold text-[#0B1D3A] mb-1.5"
                    >
                      Construction Service Required
                    </label>
                    <select
                      id="serviceRequired"
                      name="serviceRequired"
                      value={form.serviceRequired}
                      onChange={(e) =>
                        setForm({ ...form, serviceRequired: e.target.value })
                      }
                      className="w-full rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                    >
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Plot Size */}
                  <div>
                    <label
                      htmlFor="plotSize"
                      className="block text-sm font-semibold text-[#0B1D3A] mb-1.5"
                    >
                      Plot Size
                    </label>
                    <input
                      id="plotSize"
                      name="plotSize"
                      type="text"
                      value={form.plotSize}
                      onChange={(e) => {
                        setForm({ ...form, plotSize: e.target.value });
                        if (errors.plotSize) setErrors({ ...errors, plotSize: undefined });
                      }}
                      placeholder="e.g. 5 Marla, 10 Marla, 1 Kanal, Commercial"
                      aria-invalid={Boolean(errors.plotSize)}
                      className={`w-full rounded-md border px-4 py-2.5 text-sm text-[#0B1D3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#38BDF8] ${
                        errors.plotSize ? 'border-red-500 bg-red-50/40' : 'border-slate-300 bg-white'
                      }`}
                    />
                    {errors.plotSize && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.plotSize}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-[#0B1D3A] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Tell us about your plot status, number of storeys, or renovation goals..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full rounded-md border px-4 py-2.5 text-sm text-[#0B1D3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#38BDF8] ${
                      errors.message ? 'border-red-500 bg-red-50/40' : 'border-slate-300 bg-white'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-[#0B1D3A] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#143666] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                  >
                    <Send className="h-4 w-4 text-[#38BDF8]" />
                    <span>Submit Inquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
