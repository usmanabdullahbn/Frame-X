import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bath,
  BedDouble,
  Building2,
  Compass,
  Home,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import ResponsiveImage from '../components/ResponsiveImage';
import Reveal from '../components/Reveal';
import { buildProductQuotationMessage, openWhatsApp } from '../utils/whatsapp';

const SPACES = [
  { id: 'bedroom', label: 'Bedroom / Quiet Room', icon: BedDouble },
  { id: 'lounge', label: 'Lounge / Patio / Pool', icon: Home },
  { id: 'office', label: 'Office / Commercial', icon: Building2 },
  { id: 'bath', label: 'Bathroom / Kitchen', icon: Bath },
];

const PRIORITIES = [
  { id: 'noise', label: 'Maximum Silence (Road Noise)' },
  { id: 'slim', label: 'Ultra-Slim Modern Luxury' },
  { id: 'heat', label: 'Heat & AC Bill Savings' },
  { id: 'value', label: 'Best Value & Durability' },
];

const MATCH_MAP = {
  'bedroom-noise': ['upvc-02', 'upvc-01'],
  'bedroom-slim': ['alum-03', 'alum-02'],
  'bedroom-heat': ['upvc-02', 'upvc-03'],
  'bedroom-value': ['upvc-01', 'alum-02'],
  'lounge-noise': ['upvc-04', 'upvc-05'],
  'lounge-slim': ['alum-01', 'alum-04'],
  'lounge-heat': ['alum-01', 'upvc-04'],
  'lounge-value': ['upvc-06', 'alum-02'],
  'office-noise': ['alum-06', 'alum-05'],
  'office-slim': ['alum-05', 'alum-06'],
  'office-heat': ['alum-05', 'upvc-07'],
  'office-value': ['alum-06', 'alum-02'],
  'bath-noise': ['upvc-08', 'alum-07'],
  'bath-slim': ['alum-07', 'alum-08'],
  'bath-heat': ['upvc-08', 'alum-08'],
  'bath-value': ['upvc-08', 'alum-07'],
};

export default function SmartFinderSection() {
  const [space, setSpace] = useState('bedroom');
  const [priority, setPriority] = useState('noise');

  const recommendations = useMemo(() => {
    const ids = MATCH_MAP[`${space}-${priority}`] || ['upvc-01', 'alum-01'];
    return ids.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
  }, [space, priority]);

  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B2E54]/8 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#173F82] mb-3">
            <Compass className="h-3.5 w-3.5" />
            2-Click Smart System Finder
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#071B33]">
            Not Sure Which System <span className="text-[#173F82]">Fits Your Space?</span>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            Select your room and top priority — we&apos;ll instantly match the best Frame-X
            uPVC or Aluminium systems.
          </p>
        </Reveal>

        <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Step 1 & 2 Controls */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Step 1: Where are you installing?
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {SPACES.map((s) => {
                    const Icon = s.icon;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSpace(s.id)}
                        className={`flex items-center gap-2.5 rounded-2xl border p-3.5 text-left text-xs sm:text-sm font-bold transition cursor-pointer ${
                          space === s.id
                            ? 'border-[#173F82] bg-[#071B33] text-white shadow-md'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            space === s.id ? 'text-[#8BC0EE]' : 'text-[#173F82]'
                          }`}
                        />
                        <span>{s.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Step 2: What matters most to you?
                </div>
                <div className="flex flex-col gap-2">
                  {PRIORITIES.map((pr) => (
                    <button
                      key={pr.id}
                      type="button"
                      onClick={() => setPriority(pr.id)}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-xs sm:text-sm font-bold transition cursor-pointer ${
                        priority === pr.id
                          ? 'border-[#173F82] bg-[#173F82] text-white shadow-sm'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <span>{pr.label}</span>
                      {priority === pr.id && <Sparkles className="h-4 w-4 text-[#8BC0EE]" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 3: Recommended Matches */}
            <div className="lg:col-span-7">
              <div className="text-xs font-bold uppercase tracking-wider text-[#173F82] mb-3">
                Recommended Frame-X Matches
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {recommendations.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg"
                  >
                    <Link
                      to={`/product/${item.slug}`}
                      className="relative aspect-[16/10] bg-slate-100 overflow-hidden"
                    >
                      <ResponsiveImage
                        imageKey={item.imageKey}
                        alt={item.name}
                        sizes="(max-width: 640px) 100vw, 320px"
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-[#071B33]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#8BC0EE]">
                        {item.category === 'upvc' ? 'uPVC Match' : 'Aluminium Match'}
                      </span>
                    </Link>

                    <div className="flex flex-1 flex-col p-4">
                      <Link
                        to={`/product/${item.slug}`}
                        className="font-display text-base font-extrabold text-[#071B33] hover:text-[#173F82]"
                      >
                        {item.shortName}
                      </Link>
                      <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                        {item.tagline}
                      </p>
                      <div className="mt-3 text-xs font-bold text-[#173F82]">
                        From PKR {item.baseRatePerSqft.toLocaleString()} / sq ft •{' '}
                        {item.specs.acousticRating}
                      </div>

                      <div className="mt-4 flex gap-2 pt-3 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() =>
                            openWhatsApp(
                              buildProductQuotationMessage({
                                productName: item.name,
                                category: item.category,
                                widthFt: item.defaultSize.width,
                                heightFt: item.defaultSize.height,
                                quantity: 1,
                                finish: item.finishes[0]?.name,
                                glass: item.glassOptions[0]?.label,
                                estimatedArea:
                                  item.defaultSize.width * item.defaultSize.height,
                                estimatedTotal:
                                  item.defaultSize.width *
                                  item.defaultSize.height *
                                  item.baseRatePerSqft,
                              })
                            )
                          }
                          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#25D366] py-2 text-xs font-bold text-white hover:bg-[#1DA851] cursor-pointer"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          Get Quote
                        </button>
                        <Link
                          to={`/product/${item.slug}`}
                          className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-[#071B33] hover:bg-slate-50"
                        >
                          Specs
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
