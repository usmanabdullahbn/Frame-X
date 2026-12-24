import { lazy } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Volume2,
  Zap,
} from 'lucide-react';
import { COMPANY } from '../data/company';
import ResponsiveImage from '../components/ResponsiveImage';
import LazySection from '../components/LazySection';
import AnimatedCounter from '../components/AnimatedCounter';
import { buildWhatsAppUrl } from '../utils/whatsapp';

// Below-the-fold sections dynamically imported via React.lazy() + Intersection Observer (EP-10)
const CategoryShowcaseSection = lazy(() =>
  import('../sections/CategoryShowcaseSection.jsx')
);
const FeaturedProductsSection = lazy(() =>
  import('../sections/FeaturedProductsSection.jsx')
);
const PerformanceSimulatorSection = lazy(() =>
  import('../sections/PerformanceSimulatorSection.jsx')
);
const SmartFinderSection = lazy(() =>
  import('../sections/SmartFinderSection.jsx')
);
const ComparisonSection = lazy(() =>
  import('../sections/ComparisonSection.jsx')
);
const ProjectsAndFaqSection = lazy(() =>
  import('../sections/ProjectsAndFaqSection.jsx')
);
const ProcessAndWhySection = lazy(() =>
  import('../sections/ProcessAndWhySection.jsx')
);

export default function HomePage() {
  return (
    <div className="pt-18">
      {/* ABOVE-THE-FOLD HERO (Eager LCP-Optimized + Ken Burns + Staggered Entrance) */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden bg-[#051324] text-white">
        {/* LCP Hero Image with priority + responsive WebP srcSet + smooth Ken Burns */}
        <div className="absolute inset-0 overflow-hidden">
          <ResponsiveImage
            imageKey="hero-villa"
            alt="Luxury contemporary villa with Frame-X architectural aluminium sliding glass doors and uPVC windows"
            sizes="100vw"
            priority={true}
            width={1200}
            height={675}
            className="h-full w-full object-cover object-center animate-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#051324]/95 via-[#071B33]/80 to-[#071B33]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#051324] via-transparent to-transparent opacity-85" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-4 py-18 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-[#5B9BD5]/40 bg-[#0B2E54]/70 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#8BC0EE] backdrop-blur-md mb-6">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Karachi&apos;s Architectural Framing Store</span>
              </div>

              <h1 className="animate-fade-up-d1 font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.06] tracking-tight text-white">
                Precision <span className="text-[#5B9BD5]">uPVC</span> &amp;{' '}
                <span className="text-[#8BC0EE]">Aluminium</span> Systems.
              </h1>

              <p className="animate-fade-up-d2 mt-5 text-base sm:text-lg leading-relaxed text-slate-200 max-w-xl">
                Explore 16+ engineered windows, thermal-break sliding doors, bi-folds, and
                architectural glazing systems. Configure your dimensions online and{' '}
                <strong className="text-white">get an instant WhatsApp quotation</strong>.
              </p>

              {/* Primary CTAs */}
              <div className="animate-fade-up-d3 mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/products/upvc"
                  className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm sm:text-base font-extrabold text-[#071B33] shadow-xl shadow-black/20 transition hover:bg-[#8BC0EE] hover:-translate-y-0.5"
                >
                  <span>Shop uPVC Systems</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/products/aluminium"
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#173F82] px-6 py-3.5 text-sm sm:text-base font-bold text-white border border-[#5B9BD5]/40 shadow-xl shadow-black/20 transition hover:bg-[#1e4d99] hover:-translate-y-0.5"
                >
                  <span>Shop Aluminium</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'Hello Frame-X Team, I would like a quick quotation for uPVC / Aluminium windows & doors.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#25D366] px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-xl shadow-[#25D366]/25 transition hover:bg-[#1DA851] hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Quote</span>
                </a>
              </div>

              {/* Trust note */}
              <div className="animate-fade-up-d4 mt-7 flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                <ShieldCheck className="h-4 w-4 text-[#25D366] shrink-0" />
                <span>
                  Free on-site laser measurement across DHA, Bahria Town, Clifton &amp; all
                  Karachi.
                </span>
              </div>
            </div>

            {/* Right Floating Engineering Telemetry Card (Desktop) */}
            <div className="hidden lg:block lg:col-span-5">
              <div className="animate-float rounded-3xl border border-white/15 bg-[#071B33]/75 p-6 backdrop-blur-xl shadow-2xl shadow-black/40">
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8BC0EE]">
                      Engineering Benchmark
                    </div>
                    <div className="font-display text-lg font-extrabold text-white mt-0.5">
                      Built for Karachi&apos;s Coast
                    </div>
                  </div>
                  <span className="rounded-full bg-[#25D366]/20 px-3 py-1 text-xs font-bold text-[#25D366] border border-[#25D366]/30">
                    EN-12608 Spec
                  </span>
                </div>

                <div className="space-y-3.5">
                  <div className="flex items-center gap-3.5 rounded-2xl bg-white/[0.05] p-3.5 border border-white/5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#173F82] text-[#8BC0EE]">
                      <Volume2 className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-bold text-white">Up to 42 dB Soundproofing</div>
                      <div className="text-xs text-slate-300">5-Chamber uPVC + Double EPDM Seal</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5 rounded-2xl bg-white/[0.05] p-3.5 border border-white/5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#173F82] text-[#25D366]">
                      <Zap className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-bold text-white">PA66 Thermal-Break Barrier</div>
                      <div className="text-xs text-slate-300">Cuts summer AC load by up to 40%</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5 rounded-2xl bg-white/[0.05] p-3.5 border border-white/5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#173F82] text-amber-300">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-bold text-white">Instant Custom Quote</div>
                      <div className="text-xs text-slate-300">Configure W×H online → Send to WhatsApp</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Animated Count-Up Stats Strip */}
          <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-white/15 pt-8">
            {COMPANY.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-4 backdrop-blur-md transition hover:border-[#5B9BD5]/40 hover:bg-white/[0.08]"
              >
                <div className="font-display text-2xl sm:text-3xl font-black text-white">
                  <AnimatedCounter value={stat.value} />
                </div>
                <div className="mt-0.5 text-xs font-medium text-slate-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BELOW-THE-FOLD SECTIONS: Scroll-based Dynamic Loading (Intersection Observer) */}
      <LazySection minHeight="520px">
        <CategoryShowcaseSection />
      </LazySection>

      <LazySection minHeight="780px">
        <FeaturedProductsSection />
      </LazySection>

      <LazySection minHeight="440px">
        <PerformanceSimulatorSection />
      </LazySection>

      <LazySection minHeight="520px">
        <SmartFinderSection />
      </LazySection>

      <LazySection minHeight="480px">
        <ComparisonSection />
      </LazySection>

      <LazySection minHeight="720px">
        <ProjectsAndFaqSection />
      </LazySection>

      <LazySection minHeight="640px">
        <ProcessAndWhySection />
      </LazySection>
    </div>
  );
}
