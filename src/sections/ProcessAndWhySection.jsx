import { Link } from 'react-router-dom';
import {
  Calculator,
  Compass,
  Hammer,
  MessageCircle,
  Ruler,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const STEPS = [
  {
    num: '01',
    icon: MessageCircle,
    title: 'Instant WhatsApp Consultation',
    desc: 'Select products on our site and tap Get Quotation to share your project scope directly with our engineering team.',
  },
  {
    num: '02',
    icon: Ruler,
    title: 'Laser Site Measurement',
    desc: 'Our surveyors visit your site across DHA, Bahria Town, Clifton & Karachi to capture millimeter-accurate aperture readings.',
  },
  {
    num: '03',
    icon: Compass,
    title: 'Profile & Glass Specification',
    desc: 'Receive an itemized quotation comparing uPVC / Aluminium series, double glazing, hardware, and execution timelines.',
  },
  {
    num: '04',
    icon: Hammer,
    title: 'Precision Fabrication & Install',
    desc: 'CNC-welded uPVC or hydraulic-crimped Aluminium installed with waterproof silicone sealing and final alignment check.',
  },
];

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Karachi Coastal Engineered',
    desc: 'Every gasket, steel core, and Qualicoat finish is tested against humid sea-breeze salt corrosion and intense UV sun.',
  },
  {
    icon: Wrench,
    title: 'Turnkey or Labour-Rate',
    desc: 'Flexible execution for homeowners, architects, and builders—choose complete supply+install or labour-rate fabrication.',
  },
  {
    icon: Sparkles,
    title: 'Architect-Grade Finishing',
    desc: 'Clean 45° mitered joints, concealed drainage slots, and dust-free site execution supervised by dedicated engineers.',
  },
];

export default function ProcessAndWhySection() {
  return (
    <section className="relative overflow-hidden bg-[#071B33] bg-arch-grid py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Process */}
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#8BC0EE] mb-2">
            From Measurement to Handover
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            How <span className="text-[#5B9BD5]">Frame-X</span> Delivers
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.num} delay={i * 90}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition duration-300 hover:border-[#5B9BD5]/50 hover:bg-white/[0.07]">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#173F82] text-[#8BC0EE]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-3xl font-black text-white/15">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300">{step.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {PILLARS.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.title} delay={i * 90}>
                <div className="flex gap-4 rounded-2xl border border-white/10 bg-[#051324]/60 p-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#5B9BD5]/15 text-[#8BC0EE]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-white">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">{p.desc}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom High-Conversion CTA Banner */}
        <Reveal>
          <div className="rounded-3xl border border-[#5B9BD5]/30 bg-gradient-to-r from-[#173F82] via-[#0B2E54] to-[#071B33] p-8 sm:p-12 text-center shadow-2xl">
            <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
              Ready for a Free Site Measurement &amp; Quotation?
            </h3>
            <p className="mt-3 mx-auto max-w-xl text-sm sm:text-base text-slate-200">
              Send your drawings, window sizes, or project location on WhatsApp and get a
              fast, transparent uPVC or Aluminium quotation from Frame-X Karachi.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <a
                href={buildWhatsAppUrl(
                  'Hello Frame-X Team, I would like to book a free site measurement & quotation in Karachi.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#25D366] px-7 py-4 text-sm sm:text-base font-bold text-white shadow-xl shadow-[#25D366]/25 transition hover:bg-[#1DA851] hover:-translate-y-0.5"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Get Instant WhatsApp Quote</span>
              </a>
              <Link
                to="/calculator"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-7 py-4 text-sm sm:text-base font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <Calculator className="h-5 w-5" />
                <span>Estimate Cost Online</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
