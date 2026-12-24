import { Link } from 'react-router-dom';
import { Check, Sparkles } from 'lucide-react';
import Reveal from '../components/Reveal';

const ROWS = [
  {
    feature: 'Thermal Insulation (AC Savings)',
    upvc: 'Exceptional (U-Value 1.1 – 1.4 W/m²K)',
    alum: 'High with PA66 Thermal Break (1.4 – 1.8 W/m²K)',
  },
  {
    feature: 'Acoustic Soundproofing',
    upvc: 'Up to 42 – 44 dB (Fusion-welded chambers)',
    alum: 'Up to 38 – 42 dB (with Double Glazing)',
  },
  {
    feature: 'Sightline Slimness & Large Spans',
    upvc: 'Medium frame profile (60mm – 88mm)',
    alum: 'Ultra-Slim 28mm sightlines up to 3.2m tall',
  },
  {
    feature: 'Coastal Salt-Air Resistance (Karachi)',
    upvc: '100% Corrosion & Rust Immune',
    alum: 'Qualicoat Class 2 Powder Coat / PVDF',
  },
  {
    feature: 'Best Recommended Applications',
    upvc: 'Bedrooms, Road-Facing Homes, Coastal Apartments',
    alum: 'Luxury Villa Patios, Bi-Folds, Curtain Walls, Offices',
  },
];

export default function ComparisonSection() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B2E54]/8 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#173F82] mb-3">
            <Sparkles className="h-3.5 w-3.5" />
            Architect&apos;s Buying Guide
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#071B33]">
            uPVC vs. Aluminium: <span className="text-[#173F82]">Which Fits Your Space?</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Many luxury homes combine both—uPVC for whisper-quiet bedrooms and Thermal-Break
            Aluminium for sweeping lounge patios.
          </p>
        </Reveal>

        <Reveal delay={100}>
          {/* Mobile Stacked Cards (zero horizontal clipping on 375px) */}
          <div className="md:hidden space-y-3">
            {ROWS.map((row) => (
              <div
                key={row.feature}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
              >
                <div className="font-display text-sm font-extrabold text-[#071B33] mb-3">
                  {row.feature}
                </div>
                <div className="space-y-2 text-xs">
                  <div className="rounded-xl bg-[#0B2E54]/5 p-3">
                    <div className="font-bold uppercase tracking-wider text-[10px] text-[#173F82] mb-1">
                      Frame-X uPVC Systems
                    </div>
                    <div className="flex items-start gap-1.5 text-slate-700">
                      <Check className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#173F82]" />
                      <span>{row.upvc}</span>
                    </div>
                  </div>
                  <div className="rounded-xl bg-emerald-50/70 p-3">
                    <div className="font-bold uppercase tracking-wider text-[10px] text-emerald-700 mb-1">
                      Frame-X Aluminium Systems
                    </div>
                    <div className="flex items-start gap-1.5 text-slate-700">
                      <Check className="h-3.5 w-3.5 mt-0.5 shrink-0 text-emerald-600" />
                      <span>{row.alum}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Tablet & Desktop 3-Column Table */}
          <div className="hidden md:block overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-[#071B33] text-white">
                    <th className="py-4 px-5 lg:px-6 font-display text-xs sm:text-sm font-bold uppercase tracking-wider">
                      Performance Factor
                    </th>
                    <th className="py-4 px-5 lg:px-6 font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-[#8BC0EE]">
                      Frame-X uPVC Systems
                    </th>
                    <th className="py-4 px-5 lg:px-6 font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-300">
                      Frame-X Aluminium Systems
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white text-xs sm:text-sm">
                  {ROWS.map((row, idx) => (
                    <tr
                      key={row.feature}
                      className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'}
                    >
                      <td className="py-4 px-5 lg:px-6 font-bold text-[#071B33]">{row.feature}</td>
                      <td className="py-4 px-5 lg:px-6 text-slate-700">
                        <span className="inline-flex items-start gap-2">
                          <Check className="h-4 w-4 mt-0.5 shrink-0 text-[#173F82]" />
                          {row.upvc}
                        </span>
                      </td>
                      <td className="py-4 px-5 lg:px-6 text-slate-700">
                        <span className="inline-flex items-start gap-2">
                          <Check className="h-4 w-4 mt-0.5 shrink-0 text-emerald-600" />
                          {row.alum}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/products/upvc"
              className="rounded-xl border border-[#0B2E54] px-5 py-2.5 text-sm font-bold text-[#0B2E54] transition hover:bg-[#0B2E54] hover:text-white"
            >
              Browse uPVC Systems
            </Link>
            <Link
              to="/products/aluminium"
              className="rounded-xl bg-[#0B2E54] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#173F82]"
            >
              Browse Aluminium Systems
            </Link>
            <Link
              to="/calculator"
              className="rounded-xl bg-slate-100 px-5 py-2.5 text-sm font-bold text-slate-800 transition hover:bg-slate-200"
            >
              Open Sq Ft Cost Calculator
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
