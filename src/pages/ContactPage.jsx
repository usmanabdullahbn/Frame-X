import { useState, useEffect } from 'react';
import { Clock, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { COMPANY } from '../data/company';
import { buildWhatsAppUrl, openWhatsApp } from '../utils/whatsapp';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    location: '',
    category: 'uPVC Windows & Doors',
    dimensions: '',
    details: '',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const lines = [
      'Hello Frame-X Team, I would like to book a consultation / quotation:',
      '',
      `*Name:* ${form.name}`,
      `*Phone:* ${form.phone}`,
      `*Project Location:* ${form.location}`,
      `*Requirement:* ${form.category}`,
    ];
    if (form.dimensions) lines.push(`*Dimensions:* ${form.dimensions}`);
    if (form.details) lines.push(`*Project Details:* ${form.details}`);
    openWhatsApp(lines.join('\n'));
  };

  return (
    <div className="pt-18 min-h-screen bg-[#F8FAFC]">
      <section className="bg-[#071B33] bg-arch-grid py-14 text-white">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8BC0EE]">
            Karachi Site Visit &amp; Consultation
          </span>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-black">
            Request Your <span className="text-[#5B9BD5]">Official Quotation</span>
          </h1>
          <p className="mt-3 mx-auto max-w-xl text-sm sm:text-base text-slate-300">
            Fill in your project details below to send directly to our engineering desk on
            WhatsApp ({COMPANY.displayPhone}).
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-7 sm:p-8 shadow-sm space-y-4"
          >
            <h2 className="font-display text-xl font-extrabold text-[#071B33]">
              Project Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#173F82] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="03XX XXXXXXX"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#173F82] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Project Location *
                </label>
                <input
                  type="text"
                  required
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="e.g. DHA Phase 8, Bahria Town"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#173F82] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  System Category *
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#173F82] focus:outline-none"
                >
                  <option>uPVC Windows &amp; Doors</option>
                  <option>Aluminium Thermal-Break / Sliding</option>
                  <option>P-Series / Box-Series Aluminium</option>
                  <option>Curtain Wall &amp; Commercial Façade</option>
                  <option>Frameless Glass Partitions &amp; Showers</option>
                  <option>Both uPVC &amp; Aluminium Package</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">
                Approximate Dimensions (if known)
              </label>
              <input
                type="text"
                value={form.dimensions}
                onChange={(e) => setForm({ ...form, dimensions: e.target.value })}
                placeholder="e.g. 4 windows (6ft × 5ft), 1 patio door (12ft × 8ft)"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#173F82] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">
                Additional Project Details
              </label>
              <textarea
                rows={4}
                value={form.details}
                onChange={(e) => setForm({ ...form, details: e.target.value })}
                placeholder="Tell us about your home, villa, office, or timeline..."
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#173F82] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] py-4 text-sm sm:text-base font-extrabold text-white shadow-lg shadow-[#25D366]/25 transition hover:bg-[#1DA851] cursor-pointer"
            >
              <Send className="h-4 w-4" />
              <span>Send Quotation Request on WhatsApp</span>
            </button>
          </form>

          {/* Direct Contact Info */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-[#071B33] p-7 text-white shadow-lg">
              <h3 className="font-display text-xl font-extrabold">
                Direct WhatsApp &amp; Phone
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Prefer to send architectural drawings or site photos directly? Message us
                now on WhatsApp for rapid turnaround.
              </p>
              <a
                href={buildWhatsAppUrl(
                  'Hello Frame-X Team, I would like to share drawings/details for a quotation.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] py-3.5 text-sm font-extrabold text-white transition hover:bg-[#1DA851]"
              >
                <MessageCircle className="h-5 w-5" />
                <span>WhatsApp: {COMPANY.displayPhone}</span>
              </a>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-7 space-y-5 shadow-sm">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0B2E54]/8 text-[#173F82]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-[#071B33]">Call Us</h4>
                  <a href={COMPANY.telHref} className="text-sm font-semibold text-[#173F82]">
                    {COMPANY.displayPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0B2E54]/8 text-[#173F82]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-[#071B33]">
                    Service Area
                  </h4>
                  <p className="text-sm text-slate-600">{COMPANY.location}</p>
                  <p className="text-xs text-slate-500">{COMPANY.serviceAreas}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0B2E54]/8 text-[#173F82]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-[#071B33]">
                    Working Hours
                  </h4>
                  <p className="text-sm text-slate-600">{COMPANY.workingHours}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
