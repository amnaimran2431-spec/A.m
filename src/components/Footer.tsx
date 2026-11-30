import { Phone, Mail, MessageCircle } from 'lucide-react';
import { BRAND, CONTACT_INFO, SERVICES } from '../data/siteData';
import { BrandMark } from './BrandMark';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#061226] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3">
              <BrandMark className="w-10 h-10" variant="light" />
              <div>
                <p className="font-display text-xl font-bold tracking-tight text-white">
                  {BRAND.name}
                </p>
                <p className="text-xs text-[#7DD3FC]">{BRAND.businessType}</p>
              </div>
            </a>

            <p className="mt-5 font-display text-lg font-semibold text-white">
              &ldquo;{BRAND.mainTagline}&rdquo;
            </p>
            <p className="mt-2 max-w-sm text-sm text-slate-300 leading-relaxed">
              {BRAND.secondaryTagline}. {BRAND.brandPromise} for residential and commercial
              construction, grey structure, complete finishing, renovation, and 3D elevation
              designing.
            </p>
          </div>

          {/* Services Column */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold text-[#7DD3FC] mb-4">Services</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold text-[#7DD3FC] mb-4">Contact</h3>
            <ul className="space-y-3.5 text-sm text-slate-200">
              {CONTACT_INFO.phones.map((phone) => (
                <li key={phone.display} className="flex items-center justify-between gap-3">
                  <a
                    href={phone.telHref}
                    className="inline-flex items-center gap-2 font-mono-tabular hover:text-[#38BDF8] transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#38BDF8] shrink-0" />
                    <span>{phone.display}</span>
                  </a>
                  <a
                    href={phone.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp ${phone.display}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded border border-white/15 bg-white/5 text-[#38BDF8] hover:bg-white/15 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                  </a>
                </li>
              ))}

              <li>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="inline-flex items-center gap-2 hover:text-[#38BDF8] transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-[#38BDF8] shrink-0" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400">
          <p>
            © {year} {BRAND.name} — {BRAND.businessType}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#journey" className="hover:text-white transition-colors">
              Plot to Home
            </a>
            <a href="#projects" className="hover:text-white transition-colors">
              Projects
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
