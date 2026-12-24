import { useState, useEffect, useMemo } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ClipboardList,
  Menu,
  MessageCircle,
  Phone,
  Search,
  X,
  ArrowRight,
} from 'lucide-react';
import { COMPANY } from '../data/company';
import { PRODUCTS } from '../data/products';
import { useQuote } from '../context/useQuote';
import { buildWhatsAppUrl } from '../utils/whatsapp';

// Route prefetch helpers on nav hover (EP-10 Priority Hints)
const prefetchers = {
  products: () => import('../pages/ProductsPage.jsx'),
  calculator: () => import('../pages/CalculatorPage.jsx'),
  contact: () => import('../pages/ContactPage.jsx'),
  detail: () => import('../pages/ProductDetailPage.jsx'),
};

export default function Navbar() {
  const { count, openDrawer } = useQuote();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [searchOpen]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 5);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  const handleSelectProduct = (slug) => {
    setSearchOpen(false);
    setQuery('');
    navigate(`/product/${slug}`);
  };

  const navLinkClass = ({ isActive }) =>
    `whitespace-nowrap text-[13px] xl:text-sm font-semibold transition-colors ${
      isActive ? 'text-[#8BC0EE]' : 'text-slate-200 hover:text-white'
    }`;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#071B33]/95 backdrop-blur-md shadow-lg shadow-[#051324]/25 border-b border-white/10'
            : 'bg-[#071B33]/85 backdrop-blur-sm border-b border-white/5'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand Logo (Inline SVG - Zero Network Requests) */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <svg
              viewBox="0 0 44 44"
              className="h-10 w-10 shrink-0 transition-transform duration-300 group-hover:scale-105"
              aria-hidden="true"
            >
              <rect width="44" height="44" rx="10" fill="#173F82" />
              <rect
                x="1.5"
                y="1.5"
                width="41"
                height="41"
                rx="8.5"
                fill="none"
                stroke="#5B9BD5"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
              <path
                d="M11 11h22v5.5H16.5v5.5h12v5.5h-12V34H11V11z"
                fill="#FFFFFF"
              />
              <path d="M25.5 24.5L35 35h-6.5l-6-7.2 3-3.3z" fill="#8BC0EE" />
            </svg>
            <div className="leading-none">
              <div className="font-display text-lg font-black tracking-tight text-white">
                FRAME<span className="text-[#5B9BD5]">-X</span>
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-300">
                uPVC &amp; Aluminium
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink
              to="/products/upvc"
              onMouseEnter={prefetchers.products}
              className={navLinkClass}
            >
              uPVC Systems
            </NavLink>
            <NavLink
              to="/products/aluminium"
              onMouseEnter={prefetchers.products}
              className={navLinkClass}
            >
              Aluminium Systems
            </NavLink>
            <NavLink
              to="/products"
              end
              onMouseEnter={prefetchers.products}
              className={navLinkClass}
            >
              All Products
            </NavLink>
            <NavLink
              to="/calculator"
              onMouseEnter={prefetchers.calculator}
              className={navLinkClass}
            >
              Cost Calculator
            </NavLink>
            <NavLink
              to="/contact"
              onMouseEnter={prefetchers.contact}
              className={navLinkClass}
            >
              Contact
            </NavLink>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition hover:border-[#5B9BD5] hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open Quotation List"
              className="relative flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm font-semibold text-white transition hover:border-[#5B9BD5] hover:bg-white/10 cursor-pointer"
            >
              <ClipboardList className="h-4 w-4 text-[#8BC0EE]" />
              <span className="hidden xl:inline">Quote List</span>
              {count > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#25D366] px-1.5 text-[11px] font-bold text-white">
                  {count}
                </span>
              )}
            </button>

            <a
              href={buildWhatsAppUrl(
                'Hello Frame-X Team, I would like a quotation for uPVC / Aluminium windows & doors.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-[#25D366]/20 transition hover:bg-[#1DA851] active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Quote</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#071B33] px-4 py-5 animate-fade-in">
            <div className="flex flex-col gap-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/products/upvc', label: 'uPVC Windows & Doors' },
                { to: '/products/aluminium', label: 'Aluminium Systems & Glass' },
                { to: '/products', label: 'All Products Catalog' },
                { to: '/calculator', label: 'Project Cost Calculator' },
                { to: '/contact', label: 'Contact & Site Visit' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-base font-semibold text-slate-100 hover:bg-white/10"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-2 pt-3 border-t border-white/10 flex gap-2">
                <a
                  href={COMPANY.telHref}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/20 py-2.5 text-sm font-semibold text-white"
                >
                  <Phone className="h-4 w-4" />
                  {COMPANY.displayPhone}
                </a>
                <a
                  href={buildWhatsAppUrl('Hello Frame-X, I need a quotation.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#25D366] py-2.5 text-sm font-bold text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Instant Product Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-start justify-center bg-[#051324]/70 backdrop-blur-sm p-4 pt-20 animate-fade-in"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5">
              <Search className="h-5 w-5 text-slate-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search uPVC sliding, tilt & turn, P-Series, bi-fold, curtain wall..."
                className="w-full bg-transparent text-base text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 p-2">
              {searchResults.length === 0 ? (
                <div className="py-8 text-center text-sm text-slate-500">
                  No matching systems found. Try searching "uPVC", "Sliding", or "Thermal".
                </div>
              ) : (
                searchResults.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={prefetchers.detail}
                    onClick={() => handleSelectProduct(item.slug)}
                    className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-slate-50 cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-[#0B2E54]/10 px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#0B2E54]">
                          {item.category}
                        </span>
                        <span className="font-semibold text-sm text-slate-900">
                          {item.name}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500 line-clamp-1">
                        {item.tagline}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
