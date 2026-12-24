import { Link } from 'react-router-dom';
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY } from '../data/company';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-[#051324] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <svg viewBox="0 0 44 44" className="h-9 w-9" aria-hidden="true">
                <rect width="44" height="44" rx="10" fill="#173F82" />
                <path
                  d="M11 11h22v5.5H16.5v5.5h12v5.5h-12V34H11V11z"
                  fill="#FFFFFF"
                />
                <path d="M25.5 24.5L35 35h-6.5l-6-7.2 3-3.3z" fill="#8BC0EE" />
              </svg>
              <span className="font-display text-lg font-black text-white">
                FRAME<span className="text-[#5B9BD5]">-X</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Premium architectural uPVC &amp; Aluminium windows, thermal-break sliding
              doors, curtain walls, and frameless glass installations engineered for
              Karachi&apos;s residential and commercial spaces.
            </p>
            <a
              href={buildWhatsAppUrl(
                'Hello Frame-X Team, I would like to discuss my uPVC / Aluminium project.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#1DA851]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* uPVC Systems */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              uPVC Systems
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/product/upvc-multi-chamber-sliding-window" className="hover:text-[#8BC0EE] transition">
                  2 &amp; 3-Track Sliding Windows
                </Link>
              </li>
              <li>
                <Link to="/product/upvc-european-tilt-and-turn-window" className="hover:text-[#8BC0EE] transition">
                  European Tilt &amp; Turn Windows
                </Link>
              </li>
              <li>
                <Link to="/product/upvc-casement-storm-window" className="hover:text-[#8BC0EE] transition">
                  Side-Hung Casement Windows
                </Link>
              </li>
              <li>
                <Link to="/product/upvc-lift-and-slide-patio-door" className="hover:text-[#8BC0EE] transition">
                  Lift &amp; Slide Patio Doors
                </Link>
              </li>
              <li>
                <Link to="/product/upvc-woodgrain-laminated-sliding-door" className="hover:text-[#8BC0EE] transition">
                  Woodgrain Laminated Doors
                </Link>
              </li>
            </ul>
          </div>

          {/* Aluminium Systems */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Aluminium Systems
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/product/aluminium-thermal-break-lift-and-slide-door" className="hover:text-[#8BC0EE] transition">
                  Thermal-Break Lift &amp; Slide
                </Link>
              </li>
              <li>
                <Link to="/product/aluminium-p-series-heavy-sliding-window" className="hover:text-[#8BC0EE] transition">
                  P-Series Heavy Sliding
                </Link>
              </li>
              <li>
                <Link to="/product/aluminium-box-series-casement-window" className="hover:text-[#8BC0EE] transition">
                  Box-Series Casement Windows
                </Link>
              </li>
              <li>
                <Link to="/product/aluminium-bi-fold-accordion-glass-door" className="hover:text-[#8BC0EE] transition">
                  Bi-Fold Accordion Doors
                </Link>
              </li>
              <li>
                <Link to="/product/aluminium-curtain-wall-structural-glazing" className="hover:text-[#8BC0EE] transition">
                  Curtain Wall &amp; Glass Façades
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Direct Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 mt-0.5 shrink-0 text-[#5B9BD5]" />
                <div>
                  <a href={COMPANY.telHref} className="font-semibold text-white hover:text-[#8BC0EE]">
                    {COMPANY.displayPhone}
                  </a>
                  <p className="text-xs text-slate-400">Call or WhatsApp for instant quote</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-[#5B9BD5]" />
                <div>
                  <p className="font-medium text-white">{COMPANY.location}</p>
                  <p className="text-xs text-slate-400">{COMPANY.serviceAreas}</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 mt-0.5 shrink-0 text-[#5B9BD5]" />
                <p className="text-xs text-slate-400">{COMPANY.workingHours}</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 pb-16 sm:pb-6 sm:pr-44 text-xs text-slate-500 sm:flex-row">
          <p className="text-center sm:text-left">© {CURRENT_YEAR} {COMPANY.fullName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link to="/products/upvc" className="hover:text-slate-300">uPVC Catalog</Link>
            <Link to="/products/aluminium" className="hover:text-slate-300">Aluminium Catalog</Link>
            <Link to="/calculator" className="hover:text-slate-300">Cost Calculator</Link>
            <Link to="/contact" className="hover:text-slate-300">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
