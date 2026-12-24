import { useState, useMemo, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowDown,
  ArrowLeft,
  Check,
  CheckCircle2,
  ClipboardPlus,
  Copy,
  Eye,
  GitCompareArrows,
  Maximize2,
  MessageCircle,
  Ruler,
  ShieldCheck,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { getProductBySlug, PRODUCTS } from '../data/products';
import ResponsiveImage from '../components/ResponsiveImage';
import ProductCard from '../components/ProductCard';
import ArchitecturalVisualizer from '../components/ArchitecturalVisualizer';
import { buildProductQuotationMessage, openWhatsApp } from '../utils/whatsapp';
import { useQuote } from '../context/useQuote';

const SIZE_PRESETS_FT = [
  { label: '4×5 ft', w: 4, h: 5 },
  { label: '6×5 ft', w: 6, h: 5 },
  { label: '8×7 ft', w: 8, h: 7 },
  { label: '10×8 ft', w: 10, h: 8 },
];

const UNIT_FACTORS = {
  ft: 1,
  in: 12,
  mm: 304.8,
};

function formatForUnit(feetVal, unit) {
  const num = feetVal * UNIT_FACTORS[unit];
  return unit === 'ft' ? String(Number(num.toFixed(2))) : String(Math.round(num));
}

function ProductDetailContent({ product }) {
  const { addItem, compareIds, toggleCompare } = useQuote();
  const configuratorRef = useRef(null);

  const [selectedImage, setSelectedImage] = useState(product.imageKey);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedFinishIdx, setSelectedFinishIdx] = useState(0);
  const [selectedGlassIdx, setSelectedGlassIdx] = useState(0);
  const [unit, setUnit] = useState('ft');
  const [widthInput, setWidthInput] = useState(String(product.defaultSize.width));
  const [heightInput, setHeightInput] = useState(String(product.defaultSize.height));
  const [quantity, setQuantity] = useState('1');
  const [meshIncluded, setMeshIncluded] = useState(false);
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);
  const [showWaPreview, setShowWaPreview] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const isCompared = compareIds.includes(product.id);

  // Show sticky quotation bar when user scrolls past the configurator
  useEffect(() => {
    const onScroll = () => {
      const el = configuratorRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setShowStickyBar(rect.bottom < 120);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lightbox Escape key + scroll lock
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen]);

  const relatedProducts = useMemo(
    () =>
      PRODUCTS.filter(
        (p) => p.category === product.category && p.id !== product.id
      ).slice(0, 4),
    [product]
  );

  const finishObj = product.finishes[selectedFinishIdx] || product.finishes[0];
  const glassObj = product.glassOptions[selectedGlassIdx] || product.glassOptions[0];

  const rawW = parseFloat(widthInput);
  const rawH = parseFloat(heightInput);
  const wFt = Number.isFinite(rawW) ? rawW / UNIT_FACTORS[unit] : 0;
  const hFt = Number.isFinite(rawH) ? rawH / UNIT_FACTORS[unit] : 0;
  const qty = Math.max(1, parseInt(quantity, 10) || 1);
  const validDims = wFt >= 0.5 && hFt >= 0.5;

  const singleArea = validDims ? wFt * hFt : 0;
  const totalArea = singleArea * qty;
  const effectiveRate =
    product.baseRatePerSqft +
    (glassObj?.extraPerSqft || 0) +
    (meshIncluded ? 180 : 0);
  const estimatedTotal = totalArea * effectiveRate;

  const handleUnitChange = (nextUnit) => {
    if (nextUnit === unit) return;
    if (wFt > 0) setWidthInput(formatForUnit(wFt, nextUnit));
    if (hFt > 0) setHeightInput(formatForUnit(hFt, nextUnit));
    setUnit(nextUnit);
  };

  const formattedMessage = buildProductQuotationMessage({
    productName: product.name,
    category: product.category,
    widthFt: Number(wFt.toFixed(2)),
    heightFt: Number(hFt.toFixed(2)),
    quantity: qty,
    finish: finishObj?.name,
    glass: glassObj?.label,
    meshIncluded,
    estimatedArea: totalArea,
    estimatedTotal,
    location: location.trim(),
    notes: notes.trim(),
  });

  const validateBeforeAction = () => {
    if (!validDims) {
      setErrorMsg(
        unit === 'ft'
          ? 'Please enter valid Width and Height (at least 0.5 ft each).'
          : unit === 'in'
          ? 'Please enter valid Width and Height (at least 6 inches each).'
          : 'Please enter valid Width and Height (at least 150 mm each).'
      );
      return false;
    }
    setErrorMsg('');
    return true;
  };

  const handleGetWhatsAppQuotation = () => {
    if (!validateBeforeAction()) return;
    openWhatsApp(formattedMessage);
  };

  const handleCopySpecs = async () => {
    if (!validateBeforeAction()) return;
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback ignored
    }
  };

  const handleAddToQuoteList = () => {
    if (!validateBeforeAction()) return;
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        productName: product.shortName,
        category: product.category,
        imageKey: product.imageKey,
        widthFt: Number(wFt.toFixed(2)),
        heightFt: Number(hFt.toFixed(2)),
        quantity: qty,
        finish: finishObj?.name || 'Standard',
        glass: glassObj?.label || 'Standard',
        meshIncluded,
        estimatedTotal,
      },
      { open: true }
    );
  };

  const isUpvc = product.category === 'upvc';

  return (
    <div className="pt-18 min-h-screen bg-[#F8FAFC] animate-fade-in pb-24">
      {/* Breadcrumb */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3.5 text-xs sm:text-sm text-slate-500 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 min-w-0">
            <Link to="/" className="hover:text-[#071B33]">Home</Link>
            <span>/</span>
            <Link
              to={`/products/${product.category}`}
              className="hover:text-[#071B33] font-medium shrink-0"
            >
              {isUpvc ? 'uPVC Systems' : 'Aluminium Systems'}
            </Link>
            <span>/</span>
            <span className="truncate font-semibold text-[#071B33]">
              {product.shortName}
            </span>
          </div>

          <button
            type="button"
            onClick={() => toggleCompare(product.id, product.shortName)}
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition cursor-pointer ${
              isCompared
                ? 'bg-[#071B33] text-[#8BC0EE]'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <GitCompareArrows className="h-3.5 w-3.5" />
            {isCompared ? 'In Compare' : 'Compare'}
          </button>
        </div>
      </div>

      {/* Mobile-First Quick Header (Title + Price + Jump to Configurator) */}
      <div className="lg:hidden border-b border-slate-200 bg-white px-4 py-4">
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#173F82]">
          {isUpvc ? 'uPVC System' : 'Aluminium System'} • {product.subcategory}
        </div>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-[#071B33] leading-tight">
          {product.name}
        </h1>
        <div className="mt-3 flex items-center justify-between gap-3">
          <div>
            <span className="font-display text-xl font-black text-[#071B33]">
              PKR {effectiveRate.toLocaleString()}
            </span>
            <span className="text-xs text-slate-500"> / sq ft</span>
          </div>
          <a
            href="#configurator"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#071B33] px-3.5 py-2 text-xs font-bold text-white"
          >
            <span>Configure &amp; Quote</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Main Product Section */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* LEFT: Gallery + Interactive CAD Blueprint + Quick Badges */}
          <div className="lg:col-span-6 space-y-5">
            <div className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Zoom product image"
                className="relative block w-full aspect-[4/3] bg-slate-100 cursor-zoom-in"
              >
                <ResponsiveImage
                  imageKey={selectedImage}
                  alt={product.name}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority={true}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="rounded-full bg-[#071B33]/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">
                    {isUpvc ? 'uPVC System' : 'Aluminium System'}
                  </span>
                  {product.badge && (
                    <span className="rounded-full bg-[#173F82] px-3 py-1 text-xs font-semibold text-white">
                      {product.badge}
                    </span>
                  )}
                </div>
                <span className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-[#051324]/75 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md opacity-85 transition group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" />
                  Zoom
                </span>
              </button>
            </div>

            {/* Thumbnails */}
            {product.galleryKeys?.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {product.galleryKeys.map((key, idx) => (
                  <button
                    key={`${key}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImage(key)}
                    className={`overflow-hidden rounded-2xl border-2 transition cursor-pointer ${
                      selectedImage === key
                        ? 'border-[#173F82] ring-2 ring-[#173F82]/25'
                        : 'border-slate-200 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="aspect-[4/3] bg-slate-100">
                      <ResponsiveImage
                        imageKey={key}
                        alt={`${product.shortName} view ${idx + 1}`}
                        sizes="200px"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* Live Interactive Architectural Elevation Blueprint */}
            <ArchitecturalVisualizer
              product={product}
              finishHex={finishObj?.hex}
              finishName={finishObj?.name}
              widthFt={validDims ? Number(wFt.toFixed(1)) : product.defaultSize.width}
              heightFt={validDims ? Number(hFt.toFixed(1)) : product.defaultSize.height}
              glassLabel={glassObj?.label || ''}
              meshIncluded={meshIncluded}
            />

            {/* Quick Spec Highlights */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <Volume2 className="h-5 w-5 text-[#173F82] mb-1.5" />
                <div className="text-[11px] font-semibold uppercase text-slate-500">
                  Acoustic
                </div>
                <div className="font-display text-sm font-bold text-[#071B33]">
                  {product.specs.acousticRating}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <Sparkles className="h-5 w-5 text-[#173F82] mb-1.5" />
                <div className="text-[11px] font-semibold uppercase text-slate-500">
                  Thermal
                </div>
                <div className="font-display text-sm font-bold text-[#071B33]">
                  {product.specs.thermalUValue}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <ShieldCheck className="h-5 w-5 text-[#25D366] mb-1.5" />
                <div className="text-[11px] font-semibold uppercase text-slate-500">
                  Warranty
                </div>
                <div className="font-display text-sm font-bold text-[#071B33] truncate">
                  {product.specs.warranty.split('/')[0]}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: E-Commerce Quotation Configurator */}
          <div id="configurator" ref={configuratorRef} className="lg:col-span-6 scroll-mt-24">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <div className="hidden lg:block">
                <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#173F82]">
                  {product.subcategory} • Custom Fabricated
                </div>
                <h1 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-[#071B33] leading-tight">
                  {product.name}
                </h1>
              </div>

              <p className="lg:mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {product.description}
              </p>

              {/* Price Rate Guide */}
              <div className="mt-5 flex items-baseline gap-2 border-y border-slate-100 py-4">
                <span className="font-display text-2xl sm:text-3xl font-black text-[#071B33]">
                  PKR {effectiveRate.toLocaleString()}
                </span>
                <span className="text-sm font-medium text-slate-500">
                  / sq ft (estimated guide rate)
                </span>
              </div>

              {/* 1. Finish Selector */}
              <div className="mt-5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2.5">
                  1. Profile Finish:{' '}
                  <span className="text-[#071B33]">{finishObj?.name}</span>
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {product.finishes.map((f, idx) => (
                    <button
                      key={f.name}
                      type="button"
                      onClick={() => setSelectedFinishIdx(idx)}
                      className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition cursor-pointer ${
                        selectedFinishIdx === idx
                          ? 'border-[#173F82] bg-[#0B2E54]/5 text-[#071B33] ring-2 ring-[#173F82]/20'
                          : 'border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-slate-300 shadow-inner"
                        style={{ backgroundColor: f.hex }}
                      />
                      <span>{f.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Glazing Selector */}
              <div className="mt-5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                  2. Glass Specification
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {product.glassOptions.map((g, idx) => (
                    <button
                      key={g.label}
                      type="button"
                      onClick={() => setSelectedGlassIdx(idx)}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-xs transition cursor-pointer ${
                        selectedGlassIdx === idx
                          ? 'border-[#173F82] bg-[#0B2E54] text-white font-bold shadow-sm'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <div>{g.label}</div>
                      <div
                        className={`mt-0.5 text-[11px] ${
                          selectedGlassIdx === idx ? 'text-[#8BC0EE]' : 'text-slate-500'
                        }`}
                      >
                        {g.extraPerSqft === 0
                          ? 'Included in base rate'
                          : g.extraPerSqft > 0
                          ? `+PKR ${g.extraPerSqft}/sq ft`
                          : `PKR ${g.extraPerSqft}/sq ft`}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Dimensions + Unit Switcher (ft / in / mm) + 1-Click Presets */}
              <div className="mt-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                    <Ruler className="h-3.5 w-3.5 text-[#173F82]" />
                    3. Dimensions &amp; Unit
                  </label>

                  {/* Unit Switcher */}
                  <div className="inline-flex rounded-lg bg-slate-100 p-0.5 border border-slate-200">
                    {[
                      { id: 'ft', label: 'Feet (ft)' },
                      { id: 'in', label: 'Inches (in)' },
                      { id: 'mm', label: 'mm' },
                    ].map((u) => (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => handleUnitChange(u.id)}
                        className={`rounded-md px-3 py-2 text-xs font-bold transition cursor-pointer ${
                          unit === u.id
                            ? 'bg-[#071B33] text-white shadow-xs'
                            : 'text-slate-600 hover:text-[#071B33]'
                        }`}
                      >
                        {u.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 1-Click Standard Size Presets */}
                <div className="flex flex-wrap items-center gap-1.5 mb-3">
                  <span className="text-[11px] text-slate-400 mr-1">Quick Sizes:</span>
                  {SIZE_PRESETS_FT.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => {
                        setWidthInput(formatForUnit(p.w, unit));
                        setHeightInput(formatForUnit(p.h, unit));
                        setErrorMsg('');
                      }}
                      className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-bold text-slate-600 transition hover:bg-[#0B2E54] hover:text-white cursor-pointer"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-[11px] font-medium text-slate-500">
                      Width ({unit})
                    </label>
                    <input
                      type="number"
                      min="0"
                      step={unit === 'ft' ? '0.5' : '1'}
                      value={widthInput}
                      onChange={(e) => {
                        setWidthInput(e.target.value);
                        setErrorMsg('');
                      }}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold text-[#071B33] focus:border-[#173F82] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-medium text-slate-500">
                      Height ({unit})
                    </label>
                    <input
                      type="number"
                      min="0"
                      step={unit === 'ft' ? '0.5' : '1'}
                      value={heightInput}
                      onChange={(e) => {
                        setHeightInput(e.target.value);
                        setErrorMsg('');
                      }}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold text-[#071B33] focus:border-[#173F82] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-medium text-slate-500">
                      Quantity
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold text-[#071B33] focus:border-[#173F82] focus:outline-none"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div className="mt-2.5 flex items-center gap-1.5 rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 border border-red-200">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}
              </div>

              {/* Optional Mesh + Location */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={meshIncluded}
                    onChange={(e) => setMeshIncluded(e.target.checked)}
                    className="h-4 w-4 rounded accent-[#173F82]"
                  />
                  <span>Add Insect Mesh (+PKR 180/sqft)</span>
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Site Area (e.g. Gulshan, DHA, PECHS)"
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-800 focus:border-[#173F82] focus:bg-white focus:outline-none"
                />
              </div>

              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Optional notes (e.g. ground floor lounge, need site visit)"
                className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-800 focus:border-[#173F82] focus:bg-white focus:outline-none"
              />

              {/* Live Estimate Box */}
              <div className="mt-5 rounded-2xl bg-[#071B33] p-4 text-white flex items-center justify-between">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-300">
                    Online Estimated Cost ({totalArea.toFixed(1)} sq ft)
                  </div>
                  <div className="font-display text-2xl font-black text-[#8BC0EE]">
                    PKR {Math.round(estimatedTotal).toLocaleString()}
                  </div>
                </div>
                <div className="text-right text-[11px] text-slate-400 max-w-[145px]">
                  Final quotation confirmed after laser site measurement
                </div>
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleGetWhatsAppQuotation}
                  className="flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-[#25D366] px-5 py-4 text-sm sm:text-base font-extrabold text-white shadow-xl shadow-[#25D366]/25 transition hover:bg-[#1DA851] hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Get Quotation on WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={handleAddToQuoteList}
                  className="flex items-center justify-center gap-2 rounded-2xl border-2 border-[#071B33] bg-white px-5 py-4 text-sm font-bold text-[#071B33] transition hover:bg-[#071B33] hover:text-white cursor-pointer"
                >
                  <ClipboardPlus className="h-4 w-4" />
                  <span>Add to Quote List</span>
                </button>
              </div>

              {/* Utility Row: Copy Specs + Preview WhatsApp Message */}
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <button
                  type="button"
                  onClick={handleCopySpecs}
                  className="inline-flex items-center gap-1.5 font-semibold text-slate-600 hover:text-[#071B33] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#25D366]" />
                      <span className="text-[#1DA851]">Specs Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Quote Specs to Share</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setShowWaPreview((v) => !v)}
                  className="inline-flex items-center gap-1 font-semibold text-[#173F82] hover:underline cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>{showWaPreview ? 'Hide WA Preview' : 'Preview WA Message'}</span>
                </button>
              </div>

              {showWaPreview && (
                <pre className="mt-3 max-h-44 overflow-y-auto whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-[11px] leading-relaxed text-slate-700 font-sans animate-fade-in">
                  {formattedMessage}
                </pre>
              )}
            </div>
          </div>
        </div>

        {/* Technical Specifications + Key Features */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-7 sm:p-8 shadow-sm">
            <h2 className="font-display text-2xl font-extrabold text-[#071B33] mb-5">
              Technical Engineering Specifications
            </h2>
            <dl className="divide-y divide-slate-100 text-sm">
              {[
                ['Profile System Depth', product.specs.profileDepth],
                ['Material / Alloy / Chambers', product.specs.chambersOrAlloy],
                ['Steel / Wall Reinforcement', product.specs.reinforcement],
                ['Glazing Compatibility', product.specs.glassSupport],
                ['Thermal Insulation (U-Value)', product.specs.thermalUValue],
                ['Acoustic Sound Reduction', product.specs.acousticRating],
                ['Hardware & Locking', product.specs.hardware],
                ['Frame-X Warranty', product.specs.warranty],
              ].map(([label, val]) => (
                <div key={label} className="grid grid-cols-1 sm:grid-cols-2 py-3.5 gap-1">
                  <dt className="font-semibold text-slate-500">{label}</dt>
                  <dd className="font-bold text-[#071B33]">{val}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-7 sm:p-8 shadow-sm flex flex-col justify-between">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#071B33] mb-5">
                Key Advantages &amp; Features
              </h2>
              <ul className="space-y-3.5">
                {product.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#25D366] mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-100">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                Ideal Applications
              </div>
              <div className="flex flex-wrap gap-2">
                {product.applications.map((app) => (
                  <span
                    key={app}
                    className="rounded-full bg-[#0B2E54]/8 px-3 py-1 text-xs font-bold text-[#0B2E54]"
                  >
                    {app}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <div className="flex items-end justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#173F82]">
                  More in {isUpvc ? 'uPVC Systems' : 'Aluminium Systems'}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#071B33] mt-1">
                  Related Architectural Systems
                </h2>
              </div>
              <Link
                to={`/products/${product.category}`}
                className="text-sm font-bold text-[#173F82] hover:underline"
              >
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Sticky Bottom Quotation Conversion Bar (portal to body so z-index never clashes) */}
      {showStickyBar &&
        createPortal(
          <div className="fixed bottom-0 left-0 right-0 z-[55] border-t border-slate-200 bg-white/95 backdrop-blur-md shadow-[0_-8px_30px_rgba(7,27,51,0.12)] animate-fade-up">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
              <div className="min-w-0">
                <div className="truncate font-display text-sm sm:text-base font-extrabold text-[#071B33]">
                  {product.shortName}
                </div>
                <div className="text-xs text-slate-600 flex items-center gap-1.5 flex-wrap">
                  <strong className="text-[#173F82] font-extrabold">
                    PKR {Math.round(estimatedTotal).toLocaleString()}
                  </strong>
                  <span>• {totalArea.toFixed(1)} sq ft</span>
                  <span className="hidden sm:inline">• {finishObj?.name}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleAddToQuoteList}
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-[#071B33] hover:bg-slate-50 cursor-pointer"
                >
                  <ClipboardPlus className="h-4 w-4" />
                  Add to Quote List
                </button>
                <button
                  type="button"
                  onClick={handleGetWhatsAppQuotation}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#25D366] px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-md hover:bg-[#1DA851] cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Get Quotation</span>
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Fullscreen Image Lightbox (Portal to document.body at z-[120], strictly above fixed Navbar) */}
      {lightboxOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#051324]/92 backdrop-blur-md p-4 sm:p-8 animate-fade-in"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close zoom view"
              className="fixed top-5 right-5 z-[125] flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white border border-white/20 hover:bg-white/25 cursor-pointer"
            >
              <X className="h-6 w-6" />
            </button>
            <div
              className="max-h-[86vh] max-w-5xl overflow-hidden rounded-2xl shadow-2xl animate-scale-in"
              onClick={(e) => e.stopPropagation()}
            >
              <ResponsiveImage
                imageKey={selectedImage}
                alt={product.name}
                sizes="100vw"
                priority={true}
                className="max-h-[84vh] w-auto object-contain"
              />
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <div className="pt-28 pb-24 text-center px-4">
        <h1 className="font-display text-3xl font-extrabold text-[#071B33]">
          Product Not Found
        </h1>
        <p className="mt-2 text-slate-600">
          The architectural system you requested could not be found.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#071B33] px-6 py-3 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Catalog
        </Link>
      </div>
    );
  }

  return <ProductDetailContent key={product.slug} product={product} />;
}
