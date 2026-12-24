import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import ResponsiveImage from '../components/ResponsiveImage';
import Reveal from '../components/Reveal';

export default function CategoryShowcaseSection() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#173F82] mb-2">
              Two Core Architectural Divisions
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#071B33]">
              Choose Your <span className="text-[#173F82]">Framing System</span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-slate-600">
            Whether you need German-spec thermal &amp; acoustic uPVC or ultra-slim
            thermal-break Aluminium, every Frame-X system is custom-engineered for
            Karachi&apos;s climate.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {CATEGORIES.map((cat, idx) => {
            const count = PRODUCTS.filter((p) => p.category === cat.id).length;
            const isUpvc = cat.id === 'upvc';
            return (
              <Reveal key={cat.id} delay={idx * 120}>
                <Link
                  to={`/products/${cat.id}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-[#071B33] text-white shadow-lg transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[#0B2E54]/20"
                >
                  {/* Visual Top */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <ResponsiveImage
                      imageKey={cat.heroImage}
                      alt={cat.name}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071B33] via-[#071B33]/35 to-transparent" />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                          isUpvc
                            ? 'bg-white text-[#071B33]'
                            : 'bg-[#5B9BD5] text-[#051324]'
                        }`}
                      >
                        {count} Systems Available
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="relative flex flex-1 flex-col justify-between p-7 sm:p-8 -mt-8">
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                        {cat.name}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                        {cat.description}
                      </p>

                      <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {cat.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-200"
                          >
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5B9BD5]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                      <span className="text-sm font-bold text-[#8BC0EE] group-hover:text-white transition">
                        Explore All {cat.shortName} Products
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-300 group-hover:bg-[#5B9BD5] group-hover:text-[#051324] group-hover:translate-x-1">
                        <ArrowRight className="h-5 w-5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
