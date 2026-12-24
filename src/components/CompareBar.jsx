import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, GitCompareArrows, MessageCircle, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useQuote } from '../context/useQuote';
import { buildProductQuotationMessage, openWhatsApp } from '../utils/whatsapp';
import ResponsiveImage from './ResponsiveImage';

export default function CompareBar() {
  const { compareIds, toggleCompare, clearCompare } = useQuote();
  const [modalOpen, setModalOpen] = useState(false);

  const selectedProducts = compareIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalOpen]);

  if (selectedProducts.length === 0) return null;

  return (
    <>
      {/* Floating Compare Pill */}
      <div className="fixed bottom-5 left-5 z-[60] max-w-[calc(100vw-2.5rem)] animate-toast">
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#5B9BD5]/40 bg-[#071B33]/95 px-4 py-3 text-white shadow-2xl backdrop-blur-md">
          <div className="flex items-center gap-2">
            <GitCompareArrows className="h-4 w-4 text-[#8BC0EE]" />
            <span className="text-xs sm:text-sm font-bold">
              Compare ({selectedProducts.length}/3)
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5">
            {selectedProducts.map((p) => (
              <span
                key={p.id}
                className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2 py-1 text-[11px] font-medium text-slate-200"
              >
                <span className="max-w-[110px] truncate">{p.shortName}</span>
                <button
                  type="button"
                  onClick={() => toggleCompare(p.id, p.shortName)}
                  aria-label={`Remove ${p.shortName} from compare`}
                  className="text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              disabled={selectedProducts.length < 2}
              onClick={() => setModalOpen(true)}
              className="rounded-xl bg-[#5B9BD5] px-3.5 py-1.5 text-xs font-extrabold text-[#051324] transition hover:bg-[#8BC0EE] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
            >
              Compare Now
            </button>
            <button
              type="button"
              onClick={clearCompare}
              aria-label="Clear compare list"
              className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Side-by-Side Comparison Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#051324]/75 backdrop-blur-sm p-4 animate-fade-in"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 bg-[#071B33] px-6 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <GitCompareArrows className="h-5 w-5 text-[#8BC0EE]" />
                <h2 className="font-display text-lg font-extrabold">
                  Side-by-Side System Comparison
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-auto p-6">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr>
                    <th className="w-44 py-3 pr-4 align-bottom text-xs font-bold uppercase tracking-wider text-slate-400">
                      Specification
                    </th>
                    {selectedProducts.map((p) => (
                      <th key={p.id} className="p-3 align-top">
                        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3">
                          <div className="aspect-[16/10] overflow-hidden rounded-xl mb-2.5 bg-slate-200">
                            <ResponsiveImage
                              imageKey={p.imageKey}
                              alt={p.name}
                              sizes="260px"
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <span className="inline-block rounded bg-[#071B33] px-2 py-0.5 text-[10px] font-bold uppercase text-[#8BC0EE]">
                            {p.category}
                          </span>
                          <div className="mt-1 font-display text-sm font-extrabold text-[#071B33]">
                            {p.shortName}
                          </div>
                          <div className="mt-1 text-base font-black text-[#173F82]">
                            PKR {p.baseRatePerSqft.toLocaleString()}
                            <span className="text-xs font-normal text-slate-500"> /sqft</span>
                          </div>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    ['Profile Depth', (p) => p.specs.profileDepth],
                    ['Material / Alloy', (p) => p.specs.chambersOrAlloy],
                    ['Reinforcement', (p) => p.specs.reinforcement],
                    ['Glass Support', (p) => p.specs.glassSupport],
                    ['Thermal U-Value', (p) => p.specs.thermalUValue],
                    ['Acoustic Rating', (p) => p.specs.acousticRating],
                    ['Hardware', (p) => p.specs.hardware],
                    ['Warranty', (p) => p.specs.warranty],
                  ].map(([label, getter]) => (
                    <tr key={label} className="hover:bg-slate-50/80">
                      <td className="py-3 pr-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                        {label}
                      </td>
                      {selectedProducts.map((p) => (
                        <td key={p.id} className="p-3 font-medium text-slate-800">
                          {getter(p)}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <td className="py-4 pr-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                      Actions
                    </td>
                    {selectedProducts.map((p) => (
                      <td key={p.id} className="p-3">
                        <div className="flex flex-col gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              openWhatsApp(
                                buildProductQuotationMessage({
                                  productName: p.name,
                                  category: p.category,
                                  widthFt: p.defaultSize.width,
                                  heightFt: p.defaultSize.height,
                                  quantity: 1,
                                  finish: p.finishes[0]?.name,
                                  glass: p.glassOptions[0]?.label,
                                  estimatedArea: p.defaultSize.width * p.defaultSize.height,
                                  estimatedTotal:
                                    p.defaultSize.width *
                                    p.defaultSize.height *
                                    p.baseRatePerSqft,
                                })
                              )
                            }
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3 py-2 text-xs font-bold text-white hover:bg-[#1DA851] cursor-pointer"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            Get Quotation
                          </button>
                          <Link
                            to={`/product/${p.slug}`}
                            onClick={() => setModalOpen(false)}
                            className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-[#071B33] hover:bg-slate-100"
                          >
                            Configure
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
