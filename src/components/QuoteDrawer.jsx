import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ClipboardList,
  Eye,
  MessageCircle,
  Minus,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { useQuote } from '../context/useQuote';
import { buildQuoteListMessage, openWhatsApp } from '../utils/whatsapp';
import ResponsiveImage from './ResponsiveImage';

export default function QuoteDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearItems,
  } = useQuote();
  const [customerName, setCustomerName] = useState('');
  const [location, setLocation] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeDrawer();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const totalArea = items.reduce(
    (sum, i) =>
      sum +
      (Number(i.widthFt) || 0) *
        (Number(i.heightFt) || 0) *
        (Number(i.quantity) || 1),
    0
  );
  const totalEst = items.reduce((sum, i) => sum + (Number(i.estimatedTotal) || 0), 0);

  const formattedMsg =
    items.length > 0
      ? buildQuoteListMessage(items, {
          name: customerName.trim(),
          location: location.trim(),
        })
      : '';

  const handleSendWhatsApp = () => {
    if (items.length === 0) return;
    openWhatsApp(formattedMsg);
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex justify-end bg-[#051324]/65 backdrop-blur-sm animate-fade-in"
      onClick={closeDrawer}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-[#071B33] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <ClipboardList className="h-5 w-5 text-[#8BC0EE]" />
            <div>
              <h2 className="font-display text-base font-bold">
                Your Quotation List ({items.length})
              </h2>
              <p className="text-xs text-slate-300">
                Bundle multiple windows &amp; doors for one WhatsApp quote
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close Quote List"
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <ClipboardList className="h-7 w-7" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-800">
                Your Quote List is Empty
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-slate-500">
                Browse uPVC or Aluminium systems and tap &quot;+&quot; or &quot;Add to
                Quote List&quot; to estimate multiple openings together.
              </p>
              <Link
                to="/products"
                onClick={closeDrawer}
                className="mt-5 rounded-xl bg-[#0B2E54] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#173F82]"
              >
                Explore Products
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.uid}
                className="flex gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3"
              >
                <div className="h-18 w-18 shrink-0 overflow-hidden rounded-lg bg-slate-200">
                  <ResponsiveImage
                    imageKey={item.imageKey}
                    alt={item.productName}
                    sizes="72px"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      to={`/product/${item.slug}`}
                      onClick={closeDrawer}
                      className="font-display text-sm font-bold text-[#071B33] hover:text-[#173F82] truncate"
                    >
                      {item.productName}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeItem(item.uid)}
                      aria-label="Remove item"
                      className="text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {item.widthFt}ft × {item.heightFt}ft • {item.finish}
                  </p>
                  <p className="text-[11px] text-slate-500 truncate">
                    {item.glass}
                    {item.meshIncluded ? ' + Mesh' : ''}
                  </p>

                  {/* Quantity +/- & Estimate Row */}
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.uid, -1)}
                        aria-label="Decrease quantity"
                        className="px-2 py-1 text-slate-600 hover:bg-slate-100 hover:text-[#071B33] cursor-pointer"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="px-2.5 text-xs font-bold text-[#071B33]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.uid, 1)}
                        aria-label="Increase quantity"
                        className="px-2 py-1 text-slate-600 hover:bg-slate-100 hover:text-[#071B33] cursor-pointer"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <p className="text-xs font-bold text-[#173F82]">
                      Est. PKR {Math.round(item.estimatedTotal || 0).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout -> WhatsApp */}
        {items.length > 0 && (
          <div className="border-t border-slate-200 bg-slate-50 p-5 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Your Name (optional)"
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs focus:border-[#173F82] focus:outline-none"
              />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Area (e.g. Gulshan, DHA)"
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs focus:border-[#173F82] focus:outline-none"
              />
            </div>

            <div className="rounded-xl bg-[#071B33] p-3.5 text-white text-xs space-y-1">
              <div className="flex justify-between text-slate-300">
                <span>Combined Area</span>
                <span className="font-semibold text-white">{totalArea.toFixed(1)} sq ft</span>
              </div>
              <div className="flex justify-between text-sm font-bold pt-1 border-t border-white/10">
                <span>Estimated Total</span>
                <span className="text-[#8BC0EE]">
                  PKR {Math.round(totalEst).toLocaleString()}
                </span>
              </div>
            </div>

            {showPreview && (
              <pre className="max-h-36 overflow-y-auto whitespace-pre-wrap rounded-xl border border-slate-200 bg-white p-3 text-[11px] leading-relaxed text-slate-700 font-sans">
                {formattedMsg}
              </pre>
            )}

            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 text-sm font-bold text-white shadow-lg shadow-[#25D366]/25 transition hover:bg-[#1DA851] cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Send Full Quotation on WhatsApp</span>
            </button>

            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => setShowPreview((v) => !v)}
                className="inline-flex items-center gap-1 font-semibold text-[#173F82] hover:underline cursor-pointer"
              >
                <Eye className="h-3.5 w-3.5" />
                {showPreview ? 'Hide WA Preview' : 'Preview WA Message'}
              </button>
              <button
                type="button"
                onClick={clearItems}
                className="font-medium text-slate-500 hover:text-red-600 cursor-pointer"
              >
                Clear List
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
