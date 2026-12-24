import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import Reveal from '../components/Reveal';

export default function FeaturedProductsSection() {
  const [activeTab, setActiveTab] = useState('all');

  const visibleProducts = useMemo(() => {
    if (activeTab === 'all') {
      // 4 top uPVC + 4 top Aluminium interleaved
      const upvc = PRODUCTS.filter((p) => p.category === 'upvc').slice(0, 4);
      const alum = PRODUCTS.filter((p) => p.category === 'aluminium').slice(0, 4);
      return [upvc[0], alum[0], upvc[1], alum[1], upvc[2], alum[2], upvc[3], alum[3]];
    }
    return PRODUCTS.filter((p) => p.category === activeTab).slice(0, 8);
  }, [activeTab]);

  return (
    <section className="py-20 bg-[#F8FAFC] border-y border-slate-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#173F82] mb-2">
              E-Commerce Product Catalog
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#071B33]">
              Engineered <span className="text-[#173F82]">Windows &amp; Doors</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm sm:text-base text-slate-600">
              Click any system for full engineering specifications &amp; custom size
              estimator, or tap <strong>Get Quotation</strong> to send specs directly on
              WhatsApp.
            </p>
          </div>

          {/* Interactive Filter Pills */}
          <div className="inline-flex self-start rounded-2xl bg-white p-1.5 shadow-sm border border-slate-200">
            {[
              { id: 'all', label: 'Featured (8)' },
              { id: 'upvc', label: 'uPVC Systems (8)' },
              { id: 'aluminium', label: 'Aluminium Systems (8)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#071B33] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#071B33]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to={activeTab === 'all' ? '/products' : `/products/${activeTab}`}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#071B33] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#071B33]/15 transition hover:bg-[#173F82] hover:-translate-y-0.5"
          >
            <span>View Full 16-System Catalog</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
