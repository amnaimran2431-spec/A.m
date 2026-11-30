import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Building2,
  Layers,
  PaintBucket,
  Compass,
  ArrowRight,
  Check,
  X,
} from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectServiceForInquiry: (serviceTitle: string) => void;
}

function ServiceIcon({ iconKey }: { iconKey: ServiceItem['iconKey'] }) {
  const baseClass =
    'h-6 w-6 text-[#0B1D3A] group-hover:text-[#0284C7] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3';

  switch (iconKey) {
    case 'building':
      return <Building2 className={baseClass} />;
    case 'layers':
      return <Layers className={baseClass} />;
    case 'sparkles':
      return <PaintBucket className={baseClass} />;
    case 'compass':
      return <Compass className={baseClass} />;
  }
}

export function ServicesSection({ onSelectServiceForInquiry }: ServicesSectionProps) {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  const handleInquireClick = (serviceTitle: string) => {
    setActiveService(null);
    onSelectServiceForInquiry(serviceTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="relative bg-white py-24 sm:py-28 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#0284C7] mb-2">
              Our Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1D3A] [text-wrap:balance]">
              Comprehensive Construction &amp; Architectural Services
            </h2>
          </div>
          <p className="max-w-md text-base text-slate-600 leading-relaxed">
            Every structure is engineered from soil to skyline under experienced supervision—combining
            structural strength with modern architectural clarity.
          </p>
        </motion.div>

        {/* 2x2 Editorial Grid with Asymmetric Visual Hierarchy */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#0284C7]/40 hover:shadow-[0_18px_40px_rgba(11,29,58,0.08)]"
            >
              {/* Image Container */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1D3A]">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  fallbackTitle={service.title}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#061226]/65 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-5 flex items-center gap-2 text-xs font-medium text-white/95">
                  <span className="font-mono-tabular text-[#7DD3FC]">{service.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>A.M. BUILDERS Division</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B1D3A] leading-snug">
                      {service.title}
                    </h3>
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#E0F2FE]/70 border border-[#BAE6FD]">
                      <ServiceIcon iconKey={service.iconKey} />
                    </div>
                  </div>

                  <p className="text-base text-slate-600 leading-relaxed mb-6">
                    {service.shortDesc}
                  </p>

                  <ul className="space-y-2.5 border-t border-slate-100 pt-5 mb-7">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="h-4 w-4 shrink-0 text-[#0284C7] mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveService(service)}
                    className="inline-flex items-center gap-2 rounded-md bg-[#0B1D3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#143666] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleInquireClick(service.title)}
                    className="text-sm font-semibold text-[#0284C7] hover:text-[#0B1D3A] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded"
                  >
                    Request Quote
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#061226]/75 backdrop-blur-sm p-4"
            onClick={() => setActiveService(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-xl bg-white shadow-2xl border border-slate-200"
            >
              <div className="relative h-56 sm:h-64 w-full bg-[#0B1D3A]">
                <ResilientImage
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  className="h-full w-full object-cover"
                  fallbackTitle={activeService.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061226]/85 via-[#061226]/20 to-transparent" />
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  aria-label="Close service details"
                  className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-md bg-white/90 text-[#0B1D3A] hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="absolute bottom-5 left-6 right-6">
                  <p className="font-mono-tabular text-xs font-medium text-[#7DD3FC]">
                    Division {activeService.number} · A.M. BUILDERS
                  </p>
                  <h3
                    id="service-modal-title"
                    className="mt-1 font-display text-2xl font-bold text-white"
                  >
                    {activeService.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-base text-slate-700 leading-relaxed mb-6">
                  {activeService.engineeringScope}
                </p>

                <h4 className="font-display text-sm font-bold text-[#0B1D3A] mb-3">
                  Key Engineering Deliverables
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {activeService.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 rounded-lg bg-[#F4F6FA] p-3 text-sm text-slate-700"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#0284C7] mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
                  <button
                    type="button"
                    onClick={() => setActiveService(null)}
                    className="rounded-md border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => handleInquireClick(activeService.title)}
                    className="inline-flex items-center gap-2 rounded-md bg-[#0B1D3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#143666] transition-colors"
                  >
                    <span>Inquire About This Service</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
