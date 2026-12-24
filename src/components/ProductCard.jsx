import { Link } from 'react-router-dom';
import { ArrowUpRight, GitCompareArrows, MessageCircle, Plus, ShieldCheck, Volume2 } from 'lucide-react';
import ResponsiveImage from './ResponsiveImage';
import { buildProductQuotationMessage, openWhatsApp } from '../utils/whatsapp';
import { useQuote } from '../context/useQuote';

// Prefetch ProductDetail route chunk on hover for instant navigation (EP-10 Priority Hints)
let prefetchedDetail = false;
function prefetchProductDetail() {
  if (!prefetchedDetail) {
    prefetchedDetail = true;
    import('../pages/ProductDetailPage.jsx');
  }
}

export default function ProductCard({ product }) {
  const { addItem, compareIds, toggleCompare } = useQuote();
  const isUpvc = product.category === 'upvc';
  const isCompared = compareIds.includes(product.id);

  const handleDirectWhatsApp = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const msg = buildProductQuotationMessage({
      productName: product.name,
      category: product.category,
      widthFt: product.defaultSize.width,
      heightFt: product.defaultSize.height,
      quantity: 1,
      finish: product.finishes[0]?.name,
      glass: product.glassOptions[0]?.label,
      estimatedArea: product.defaultSize.width * product.defaultSize.height,
      estimatedTotal:
        product.defaultSize.width *
        product.defaultSize.height *
        product.baseRatePerSqft,
    });
    openWhatsApp(msg);
  };

  const handleQuickAddQuote = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const area = product.defaultSize.width * product.defaultSize.height;
    addItem({
      productId: product.id,
      slug: product.slug,
      productName: product.shortName,
      category: product.category,
      imageKey: product.imageKey,
      widthFt: product.defaultSize.width,
      heightFt: product.defaultSize.height,
      quantity: 1,
      finish: product.finishes[0]?.name || 'Standard',
      glass: product.glassOptions[0]?.label || 'Standard',
      meshIncluded: false,
      estimatedTotal: area * product.baseRatePerSqft,
    });
  };

  return (
    <article
      onMouseEnter={prefetchProductDetail}
      className="card-sheen group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#5B9BD5]/60 hover:shadow-xl hover:shadow-[#0B2E54]/12"
    >
      {/* Image */}
      <Link
        to={`/product/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-slate-100"
      >
        <ResponsiveImage
          imageKey={product.imageKey}
          alt={product.name}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#051324]/70 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-75" />

        {/* Top Badges + Compare Toggle */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            <span
              className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur-md ${
                isUpvc
                  ? 'bg-white/90 text-[#0B2E54]'
                  : 'bg-[#071B33]/85 text-[#8BC0EE] border border-white/15'
              }`}
            >
              {isUpvc ? 'uPVC' : 'Aluminium'}
            </span>
            {product.badge && (
              <span className="rounded-full bg-[#173F82]/90 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                {product.badge}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleCompare(product.id, product.shortName);
            }}
            title={isCompared ? 'Remove from Compare' : 'Compare Side-by-Side'}
            aria-label={`Compare ${product.shortName}`}
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full backdrop-blur-md transition cursor-pointer ${
              isCompared
                ? 'bg-[#5B9BD5] text-[#051324] shadow'
                : 'bg-[#051324]/60 text-white hover:bg-white hover:text-[#071B33]'
            }`}
          >
            <GitCompareArrows className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Bottom Price Guide Pill */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-slate-200/90">
              Est. Starting From
            </p>
            <p className="font-display text-base font-extrabold leading-tight">
              PKR {product.baseRatePerSqft.toLocaleString()}
              <span className="text-xs font-normal text-slate-200"> / sq ft</span>
            </p>
          </div>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 backdrop-blur-md transition-transform duration-300 group-hover:bg-white group-hover:text-[#0B2E54]">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#173F82]">
          {product.subcategory}
        </div>
        <Link to={`/product/${product.slug}`}>
          <h3 className="font-display text-lg font-bold leading-snug text-[#071B33] transition-colors group-hover:text-[#173F82]">
            {product.name}
          </h3>
        </Link>
        <p className="mt-2 line-clamp-2 text-sm text-slate-600">
          {product.tagline}
        </p>

        {/* Mini Technical Specs */}
        <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-2.5 text-xs text-slate-700 border border-slate-100">
          <div className="flex items-center gap-1.5 truncate">
            <Volume2 className="h-3.5 w-3.5 shrink-0 text-[#173F82]" />
            <span className="truncate">{product.specs.acousticRating}</span>
          </div>
          <div className="flex items-center gap-1.5 truncate">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#173F82]" />
            <span className="truncate">{product.specs.thermalUValue}</span>
          </div>
        </div>

        {/* Finish Swatches */}
        <div className="mt-3.5 flex items-center gap-1.5">
          <span className="text-[11px] font-medium text-slate-500 mr-1">Finishes:</span>
          {product.finishes.slice(0, 5).map((f) => (
            <span
              key={f.name}
              title={f.name}
              className="h-4 w-4 rounded-full border border-slate-300 shadow-inner"
              style={{ backgroundColor: f.hex }}
            />
          ))}
        </div>

        {/* Actions: Get Quotation (WhatsApp) + Add to Quote List */}
        <div className="mt-5 flex items-center gap-2 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={handleDirectWhatsApp}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3.5 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#1DA851] hover:shadow-md active:scale-[0.98] cursor-pointer"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Get Quotation</span>
          </button>
          <button
            type="button"
            onClick={handleQuickAddQuote}
            title="Add to Multi-Item Quote List"
            aria-label={`Add ${product.shortName} to Quote List`}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-[#0B2E54] transition-all hover:border-[#0B2E54] hover:bg-[#0B2E54] hover:text-white cursor-pointer"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
