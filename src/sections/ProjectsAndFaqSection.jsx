import { useState } from 'react';
import { ChevronDown, MapPin, Star } from 'lucide-react';
import ResponsiveImage from '../components/ResponsiveImage';
import Reveal from '../components/Reveal';

const PROJECTS = [
  {
    title: '500 Sq Yd Modern Villa — DHA Phase 8',
    category: 'Aluminium',
    imageKey: 'alum-sliding',
    specs: 'Thermal-Break Lift & Slide + Box-Series Casement (Matte Black)',
  },
  {
    title: 'Acoustic Apartment Upgrade — Clifton Block 4',
    category: 'uPVC',
    imageKey: 'upvc-casement',
    specs: 'European Tilt & Turn uPVC + 24mm Low-E Double Glazing',
  },
  {
    title: 'Corporate Headquarters — Shahrah-e-Faisal',
    category: 'Aluminium',
    imageKey: 'alum-facade',
    specs: 'Structural Curtain Wall + Frameless 12mm Office Partitions',
  },
  {
    title: 'Garden Residence — Bahria Town Karachi',
    category: 'uPVC',
    imageKey: 'upvc-woodgrain',
    specs: 'Walnut Woodgrain Laminated uPVC Doors + Integrated Mesh',
  },
];

const TESTIMONIALS = [
  {
    name: 'Ar. Bilal Siddiqui',
    role: 'Principal Architect, Karachi',
    quote:
      'Frame-X delivered razor-clean Box-Series and Thermal-Break sliding installations on our DHA Phase 8 villa. Their laser measurements and silicone finishing are genuinely architect-grade.',
  },
  {
    name: 'Kamran & Sana Tariq',
    role: 'Homeowners, Clifton Block 4',
    quote:
      'Our bedroom faced main-road traffic. After installing Frame-X Tilt & Turn uPVC double-glazed windows, traffic noise dropped dramatically and the AC cools twice as fast.',
  },
  {
    name: 'Engr. Fahad Memon',
    role: 'Project Director, Commercial Plaza',
    quote:
      'Reliable site execution on both turnkey and labour-rate fabrication. Their team completed our glass partitions and P-Series windows ahead of schedule.',
  },
];

const FAQS = [
  {
    q: 'uPVC vs. Aluminium — which lasts longer in Karachi’s coastal humidity?',
    a: 'Both are engineered for Karachi’s coastal climate. uPVC is 100% immune to salt corrosion and offers peak thermal & acoustic insulation (up to 42 dB). Our Architectural Aluminium uses Qualicoat Class 2 powder coating or PVDF finish and PA66 thermal breaks for ultra-slim luxury spans.',
  },
  {
    q: 'Do you provide both Turnkey (Supply + Install) and Labour-Rate fabrication?',
    a: 'Yes! Frame-X serves homeowners with complete turnkey supply, glass, hardware, and installation, and also partners with architects, builders, and contractors for precision labour-rate fabrication and site execution.',
  },
  {
    q: 'How long does fabrication and installation take after site measurement?',
    a: 'Standard uPVC & P-Series Aluminium orders are fabricated and installed within 7 to 14 working days after final laser site measurement and profile confirmation. Frameless shower enclosures take 3 to 5 days.',
  },
  {
    q: 'Is mosquito mesh included, and what glass thickness do you recommend?',
    a: 'You can add a dedicated 3rd sliding track or pleated insect mesh directly in our product configurator. For Karachi heat and road noise, we strongly recommend 12mm or 24mm Double Glazed (DGU) Low-E tempered glass.',
  },
  {
    q: 'Where is Frame-X located and how do I book a free site measurement?',
    a: 'Visit us at Shop# 4A Jail Road, Hyderabad Colony, Karachi, or tap any "Get Quotation on WhatsApp" button (0340 4776702) to book a free on-site laser measurement anywhere in Karachi.',
  },
];

export default function ProjectsAndFaqSection() {
  const [filter, setFilter] = useState('All');
  const [openFaq, setOpenFaq] = useState(0);

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section className="py-20 bg-[#F8FAFC] border-t border-slate-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* 1. Executed Karachi Projects */}
        <div>
          <Reveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#173F82] mb-2">
                Proven Site Execution
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#071B33]">
                Featured <span className="text-[#173F82]">Karachi Projects</span>
              </h2>
            </div>

            <div className="inline-flex self-start rounded-xl bg-white p-1 border border-slate-200">
              {['All', 'uPVC', 'Aluminium'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                    filter === tab
                      ? 'bg-[#071B33] text-white'
                      : 'text-slate-600 hover:text-[#071B33]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleProjects.map((proj) => (
              <div
                key={proj.title}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <ResponsiveImage
                    imageKey={proj.imageKey}
                    alt={proj.title}
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#071B33]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#8BC0EE] backdrop-blur-md">
                    {proj.category}
                  </span>
                </div>
                <div className="p-4">
                  <div className="flex items-start gap-1.5 text-sm font-bold text-[#071B33]">
                    <MapPin className="h-4 w-4 shrink-0 text-[#173F82] mt-0.5" />
                    <span>{proj.title}</span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600">{proj.specs}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Testimonials */}
        <div>
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#173F82]">
              Trusted by Homeowners &amp; Architects
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#071B33]">
              What Our <span className="text-[#173F82]">Clients Say</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <Reveal key={t.name} delay={idx * 90}>
                <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div>
                    <div className="flex gap-1 text-amber-400 mb-3">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-slate-700">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <div className="font-display text-sm font-bold text-[#071B33]">
                      {t.name}
                    </div>
                    <div className="text-xs text-slate-500">{t.role}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* 3. FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Reveal className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#173F82]">
              Common Questions
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#071B33]">
              Frequently Asked <span className="text-[#173F82]">Questions</span>
            </h2>
          </Reveal>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-sm sm:text-base font-bold text-[#071B33] hover:bg-slate-50 cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#173F82] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600 animate-fade-in">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
