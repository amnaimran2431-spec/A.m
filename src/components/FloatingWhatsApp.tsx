import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, X, ExternalLink } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-72 rounded-xl border border-slate-200 bg-white p-4 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 mb-3">
              <div>
                <p className="font-display text-sm font-bold text-[#0B1D3A]">
                  Chat on WhatsApp
                </p>
                <p className="text-xs text-slate-500">A.M. BUILDERS Engineering Desk</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp options"
                className="flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-[#0B1D3A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2">
              {CONTACT_INFO.phones.map((phone) => (
                <a
                  key={phone.display}
                  href={phone.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-slate-200 bg-[#F4F6FA] px-3.5 py-2.5 text-sm font-semibold text-[#0B1D3A] hover:border-[#0284C7] hover:bg-[#E0F2FE]/60 transition-colors"
                >
                  <div>
                    <p className="font-mono-tabular">{phone.display}</p>
                    <p className="text-xs font-normal text-slate-500">{phone.label}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#0284C7]" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="WhatsApp A.M. BUILDERS"
        aria-expanded={open}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0B1D3A] text-[#38BDF8] shadow-[0_10px_28px_rgba(6,18,38,0.35)] border border-[#38BDF8]/40 hover:bg-[#143666] hover:scale-105 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
      >
        {open ? <X className="h-6 w-6 text-white" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
