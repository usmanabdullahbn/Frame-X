import { useState, useMemo } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Search, SlidersHorizontal, MessageCircle } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import { buildWhatsAppUrl } from '../utils/whatsapp';

function ProductsCatalogContent({ activeCategory }) {
  const navigate = useNavigate();
  const [subcategory, setSubcategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  const categoryMeta = CATEGORIES.find((c) => c.id === activeCategory);

  const subcategories = useMemo(() => {
    const base =
      activeCategory === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeCategory);
    return ['All', ...Array.from(new Set(base.map((p) => p.subcategory)))];
  }, [activeCategory]);

  const filteredProducts = useMemo(() => {
    let list =
      activeCategory === 'all'
        ? [...PRODUCTS]
        : PRODUCTS.filter((p) => p.category === activeCategory);

    if (subcategory !== 'All') {
      list = list.filter((p) => p.subcategory === subcategory);
    }

    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.subcategory.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.baseRatePerSqft - b.baseRatePerSqft);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.baseRatePerSqft - a.baseRatePerSqft);
    }

    return list;
  }, [activeCategory, subcategory, search, sortBy]);

  return (
    <div className="pt-18 min-h-screen bg-[#F8FAFC] animate-fade-in">
      {/* Category Banner */}
      <section className="bg-[#071B33] bg-arch-grid text-white py-14 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#8BC0EE] mb-2">
                Frame-X Architectural Store
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight">
                {categoryMeta ? categoryMeta.name : 'All uPVC & Aluminium Systems'}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                {categoryMeta
                  ? categoryMeta.description
                  : 'Browse our complete range of German-spec multi-chamber uPVC windows & doors and architectural thermal-break Aluminium systems. Every product includes custom sizing and instant WhatsApp quotation.'}
              </p>
            </div>

            {/* Category Switcher */}
            <div className="inline-flex self-start rounded-2xl bg-white/10 p-1.5 backdrop-blur-md border border-white/10">
              {[
                { id: 'all', label: 'All (16)', path: '/products' },
                { id: 'upvc', label: 'uPVC (8)', path: '/products/upvc' },
                { id: 'aluminium', label: 'Aluminium (8)', path: '/products/aluminium' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => navigate(tab.path)}
                  className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                    activeCategory === tab.id
                      ? 'bg-white text-[#071B33] shadow'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Search Toolbar */}
      <section className="sticky top-18 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          {/* Subcategory Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-slate-400 mr-1" />
            {subcategories.map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSubcategory(sub)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                  subcategory === sub
                    ? 'bg-[#071B33] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>

          {/* Search & Sort */}
          <div className="flex items-center gap-2.5">
            <div className="relative flex-1 sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter systems..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-800 focus:border-[#173F82] focus:bg-white focus:outline-none"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 focus:border-[#173F82] focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Rate: Low to High</option>
              <option value="price-desc">Rate: High to Low</option>
            </select>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-500">
          <span>
            Showing <strong className="text-slate-900">{filteredProducts.length}</strong>{' '}
            architectural systems
          </span>
          <Link to="/calculator" className="font-semibold text-[#173F82] hover:underline">
            Need custom project estimate? Open Calculator →
          </Link>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white py-16 text-center px-6">
            <h2 className="font-display text-xl font-bold text-slate-800">
              No systems match your filter
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Try clearing your search or ask our team for a custom architectural solution.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setSubcategory('All');
                }}
                className="rounded-xl bg-[#071B33] px-5 py-2.5 text-sm font-bold text-white cursor-pointer"
              >
                Reset Filters
              </button>
              <a
                href={buildWhatsAppUrl(
                  'Hello Frame-X, I am looking for a custom uPVC / Aluminium window or door system.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                Ask on WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default function ProductsPage() {
  const { category } = useParams();
  const activeCategory =
    category === 'upvc' || category === 'aluminium' ? category : 'all';

  return <ProductsCatalogContent key={activeCategory} activeCategory={activeCategory} />;
}
