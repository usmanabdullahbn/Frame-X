import { useState, useEffect } from 'react';
import { Calculator, MessageCircle, Plus, Printer, Trash2 } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

export default function CalculatorPage() {
  const [tab, setTab] = useState('sqft');

  // Sq Ft state
  const [sqftW, setSqftW] = useState(6);
  const [sqftH, setSqftH] = useState(5);
  const [sqftQ, setSqftQ] = useState(2);
  const [sqftRate, setSqftRate] = useState(1650);

  // Running Ft state
  const [rftL, setRftL] = useState(12);
  const [rftQ, setRftQ] = useState(1);
  const [rftRate, setRftRate] = useState(1400);

  // Multi-item state
  const [rows, setRows] = useState([
    { id: 1, type: 'uPVC Sliding Window', w: 6, h: 5, q: 2, rate: 1550 },
    { id: 2, type: 'Aluminium Sliding Door', w: 10, h: 8, q: 1, rate: 2650 },
  ]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const sqftSingle = (Number(sqftW) || 0) * (Number(sqftH) || 0);
  const sqftTotal = sqftSingle * (Number(sqftQ) || 1);
  const sqftAmount = sqftTotal * (Number(sqftRate) || 0);

  const rftTotal = (Number(rftL) || 0) * (Number(rftQ) || 1);
  const rftAmount = rftTotal * (Number(rftRate) || 0);

  const multiArea = rows.reduce(
    (s, r) => s + (Number(r.w) || 0) * (Number(r.h) || 0) * (Number(r.q) || 1),
    0
  );
  const multiAmount = rows.reduce(
    (s, r) =>
      s +
      (Number(r.w) || 0) *
        (Number(r.h) || 0) *
        (Number(r.q) || 1) *
        (Number(r.rate) || 0),
    0
  );

  const updateRow = (id, field, value) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  const addRow = () => {
    setRows((prev) => [
      ...prev,
      { id: Date.now(), type: 'uPVC Casement Window', w: 4, h: 5, q: 1, rate: 1550 },
    ]);
  };

  const removeRow = (id) => {
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  };

  const sendCalculatorToWhatsApp = () => {
    let msg = 'Hello Frame-X Team, I used your online Project Calculator:\n\n';
    if (tab === 'sqft') {
      msg += `*Mode:* Square Feet Estimate\n*Size:* ${sqftW}ft × ${sqftH}ft\n*Quantity:* ${sqftQ}\n*Total Area:* ${sqftTotal.toFixed(
        1
      )} sq ft\n*Rate:* PKR ${sqftRate}/sq ft\n*Estimated Total:* PKR ${Math.round(
        sqftAmount
      ).toLocaleString()}`;
    } else if (tab === 'rft') {
      msg += `*Mode:* Running Feet Estimate\n*Length:* ${rftL} ft\n*Quantity:* ${rftQ}\n*Total Running Ft:* ${rftTotal.toFixed(
        1
      )} rft\n*Rate:* PKR ${rftRate}/rft\n*Estimated Total:* PKR ${Math.round(
        rftAmount
      ).toLocaleString()}`;
    } else {
      msg += `*Mode:* Multi-Item Project Estimate\n\n`;
      rows.forEach((r, idx) => {
        const a = (Number(r.w) || 0) * (Number(r.h) || 0) * (Number(r.q) || 1);
        msg += `${idx + 1}. ${r.type}: ${r.w}ft × ${r.h}ft (Qty ${r.q}) = ${a.toFixed(
          1
        )} sq ft @ PKR ${r.rate}\n`;
      });
      msg += `\n*Combined Area:* ${multiArea.toFixed(
        1
      )} sq ft\n*Grand Estimate:* PKR ${Math.round(multiAmount).toLocaleString()}`;
    }
    msg += '\n\nPlease confirm official pricing & schedule a site measurement.';
    openWhatsApp(msg);
  };

  return (
    <div className="pt-18 min-h-screen bg-[#F8FAFC]">
      <section className="bg-[#071B33] bg-arch-grid py-14 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#8BC0EE] mb-3">
            <Calculator className="h-3.5 w-3.5" />
            Measurement &amp; Cost Estimator
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-black">
            uPVC &amp; Aluminium <span className="text-[#5B9BD5]">Project Calculator</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Instantly calculate square feet, running feet, or multi-opening project
            estimates and send directly to Frame-X on WhatsApp.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4 mb-6">
            {[
              { id: 'sqft', label: 'Square Feet' },
              { id: 'rft', label: 'Running Feet' },
              { id: 'multi', label: 'Multiple Openings' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`rounded-xl px-4 py-2 text-sm font-bold transition cursor-pointer ${
                  tab === t.id
                    ? 'bg-[#071B33] text-white shadow'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Sq Ft Panel */}
          {tab === 'sqft' && (
            <div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Width (ft)', val: sqftW, set: setSqftW },
                  { label: 'Height (ft)', val: sqftH, set: setSqftH },
                  { label: 'Quantity', val: sqftQ, set: setSqftQ },
                  { label: 'Rate / sq ft (PKR)', val: sqftRate, set: setSqftRate },
                ].map((f) => (
                  <div key={f.label}>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5">
                      {f.label}
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={f.val}
                      onChange={(e) => f.set(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-bold text-[#071B33] focus:border-[#173F82] focus:outline-none"
                    />
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-2xl bg-[#071B33] p-6 text-white space-y-2.5 text-sm">
                <div className="flex justify-between text-slate-300">
                  <span>Single Opening Area</span>
                  <span className="font-semibold text-white">{sqftSingle.toFixed(1)} sq ft</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Total Combined Area</span>
                  <span className="font-semibold text-white">{sqftTotal.toFixed(1)} sq ft</span>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-3 text-lg font-black">
                  <span>Estimated Amount</span>
                  <span className="text-[#8BC0EE]">
                    PKR {Math.round(sqftAmount).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Running Feet Panel */}
          {tab === 'rft' && (
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: 'Length (ft)', val: rftL, set: setRftL },
                  { label: 'Quantity', val: rftQ, set: setRftQ },
                  { label: 'Rate / rft (PKR)', val: rftRate, set: setRftRate },
                ].map((f) => (
                  <div key={f.label}>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5">
                      {f.label}
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={f.val}
                      onChange={(e) => f.set(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-bold text-[#071B33] focus:border-[#173F82] focus:outline-none"
                    />
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-2xl bg-[#071B33] p-6 text-white space-y-2.5 text-sm">
                <div className="flex justify-between text-slate-300">
                  <span>Total Running Feet</span>
                  <span className="font-semibold text-white">{rftTotal.toFixed(1)} rft</span>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-3 text-lg font-black">
                  <span>Estimated Amount</span>
                  <span className="text-[#8BC0EE]">
                    PKR {Math.round(rftAmount).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Multi-Item Panel */}
          {tab === 'multi' && (
            <div>
              <div className="space-y-3">
                {rows.map((r) => (
                  <div
                    key={r.id}
                    className="grid grid-cols-2 sm:grid-cols-12 gap-2.5 items-end rounded-2xl border border-slate-200 bg-slate-50 p-3.5"
                  >
                    <div className="col-span-2 sm:col-span-4">
                      <label className="text-[11px] font-semibold text-slate-500">System</label>
                      <select
                        value={r.type}
                        onChange={(e) => updateRow(r.id, 'type', e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold"
                      >
                        <option>uPVC Sliding Window</option>
                        <option>uPVC Casement Window</option>
                        <option>uPVC Lift &amp; Slide Door</option>
                        <option>Aluminium Sliding Door</option>
                        <option>Aluminium P-Series Window</option>
                        <option>Aluminium Bi-Fold Door</option>
                        <option>Glass Partition / Shower</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-[11px] font-semibold text-slate-500">W (ft)</label>
                      <input
                        type="number"
                        value={r.w}
                        onChange={(e) => updateRow(r.id, 'w', e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-[11px] font-semibold text-slate-500">H (ft)</label>
                      <input
                        type="number"
                        value={r.h}
                        onChange={(e) => updateRow(r.id, 'h', e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold"
                      />
                    </div>
                    <div className="sm:col-span-1">
                      <label className="text-[11px] font-semibold text-slate-500">Qty</label>
                      <input
                        type="number"
                        value={r.q}
                        onChange={(e) => updateRow(r.id, 'q', e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-2 text-xs font-bold"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-[11px] font-semibold text-slate-500">Rate</label>
                      <input
                        type="number"
                        value={r.rate}
                        onChange={(e) => updateRow(r.id, 'rate', e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold"
                      />
                    </div>
                    <div className="sm:col-span-1 flex justify-end">
                      <button
                        type="button"
                        onClick={() => removeRow(r.id)}
                        aria-label="Remove row"
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={addRow}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#0B2E54] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#173F82] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                Add Another Opening
              </button>

              <div className="mt-6 rounded-2xl bg-[#071B33] p-6 text-white space-y-2.5 text-sm">
                <div className="flex justify-between text-slate-300">
                  <span>Total Openings Listed</span>
                  <span className="font-semibold text-white">{rows.length}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Combined Area</span>
                  <span className="font-semibold text-white">{multiArea.toFixed(1)} sq ft</span>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-3 text-lg font-black">
                  <span>Grand Estimate</span>
                  <span className="text-[#8BC0EE]">
                    PKR {Math.round(multiAmount).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={sendCalculatorToWhatsApp}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#25D366] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-[#25D366]/20 transition hover:bg-[#1DA851] cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Send Estimate via WhatsApp</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              <span>Print / Save PDF</span>
            </button>
          </div>
          <p className="mt-4 text-center text-xs text-slate-400">
            * Calculator totals are planning estimates. Official quotation is issued after
            on-site measurement and glass/profile confirmation.
          </p>
        </div>
      </section>
    </div>
  );
}
