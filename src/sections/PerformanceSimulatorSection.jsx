import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, Snowflake, Volume2, Zap } from 'lucide-react';
import Reveal from '../components/Reveal';

const MODES = [
  {
    id: 'standard',
    label: 'Old Single-Glaze Window',
    badge: 'Baseline',
    outsideTemp: 42,
    indoorTemp: 33,
    outsideNoise: 78,
    indoorNoise: 64,
    acSavings: 5,
    summary:
      'Ordinary single-pane non-thermal frames conduct Karachi summer heat straight indoors and leak street traffic noise & dust.',
    accent: 'bg-amber-500',
    cta: null,
  },
  {
    id: 'upvc',
    label: 'Frame-X Double-Glazed uPVC',
    badge: 'Max Acoustic & Thermal',
    outsideTemp: 42,
    indoorTemp: 24,
    outsideNoise: 78,
    indoorNoise: 36,
    acSavings: 40,
    summary:
      '5-chamber fusion-welded uPVC + EPDM double seals + 24mm Low-E glass drops indoor noise by up to 42 dB and cuts AC load up to 40%.',
    accent: 'bg-[#25D366]',
    cta: { label: 'Explore uPVC Systems', to: '/products/upvc' },
  },
  {
    id: 'aluminium',
    label: 'Frame-X Thermal-Break Aluminium',
    badge: 'Ultra-Slim Architectural',
    outsideTemp: 42,
    indoorTemp: 25,
    outsideNoise: 78,
    indoorNoise: 38,
    acSavings: 36,
    summary:
      'German PA66 GF25 thermal barrier inside razor-slim 28mm black aluminium profiles delivers panoramic views with dramatic heat rejection.',
    accent: 'bg-[#5B9BD5]',
    cta: { label: 'Explore Aluminium Systems', to: '/products/aluminium' },
  },
];

export default function PerformanceSimulatorSection() {
  const [selected, setSelected] = useState('upvc');
  const active = MODES.find((m) => m.id === selected) || MODES[1];

  return (
    <section className="py-20 bg-[#071B33] bg-arch-grid text-white border-y border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#8BC0EE] mb-2">
              Interactive Karachi Climate Lab
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              Feel the <span className="text-[#5B9BD5]">Thermal &amp; Acoustic</span> Difference
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-300">
              Switch between an ordinary single-glazed frame and Frame-X systems to see
              real-world heat, noise, and AC bill impact in a 42°C Karachi summer.
            </p>
          </div>

          {/* Mode Toggle */}
          <div className="inline-flex flex-wrap gap-2 rounded-2xl bg-white/[0.06] p-1.5 border border-white/10">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelected(m.id)}
                className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  selected === m.id
                    ? 'bg-white text-[#071B33] shadow-lg'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Gauge 1: Heat Reduction */}
          <div className="rounded-3xl border border-white/10 bg-[#051324]/75 p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
                <Flame className="h-4 w-4 text-amber-400" />
                <span>Outside: {active.outsideTemp}°C</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#8BC0EE]">
                <Snowflake className="h-4 w-4" />
                <span>Indoor Comfort</span>
              </div>
            </div>
            <div className="font-display text-4xl sm:text-5xl font-black text-white transition-all duration-500">
              {active.indoorTemp}°C
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Estimated indoor surface comfort temperature
            </p>
            <div className="mt-5 h-3 w-full overflow-hidden rounded-full bg-white/10">
              <div
                style={{ width: `${Math.min(100, (active.indoorTemp / 45) * 100)}%` }}
                className={`h-full rounded-full transition-all duration-700 ${
                  selected === 'standard' ? 'bg-amber-500' : 'bg-[#5B9BD5]'
                }`}
              />
            </div>
          </div>

          {/* Gauge 2: Acoustic Isolation */}
          <div className="rounded-3xl border border-white/10 bg-[#051324]/75 p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
                <Volume2 className="h-4 w-4 text-[#8BC0EE]" />
                <span>Street Traffic: {active.outsideNoise} dB</span>
              </div>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                -{active.outsideNoise - active.indoorNoise} dB Drop
              </span>
            </div>
            <div className="font-display text-4xl sm:text-5xl font-black text-white transition-all duration-500">
              {active.indoorNoise} <span className="text-xl font-bold text-slate-400">dB</span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              {selected === 'standard'
                ? 'Loud traffic rumble audible indoors'
                : 'Library-quiet peaceful bedroom interior'}
            </p>
            <div className="mt-5 h-3 w-full overflow-hidden rounded-full bg-white/10">
              <div
                style={{ width: `${Math.min(100, (active.indoorNoise / 85) * 100)}%` }}
                className={`h-full rounded-full transition-all duration-700 ${
                  selected === 'standard' ? 'bg-amber-500' : 'bg-[#25D366]'
                }`}
              />
            </div>
          </div>

          {/* Gauge 3: AC Bill Savings */}
          <div className="rounded-3xl border border-white/10 bg-[#051324]/75 p-6 backdrop-blur-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
                  <Zap className="h-4 w-4 text-[#25D366]" />
                  <span>AC Energy Savings</span>
                </div>
                <span className="rounded-full bg-[#173F82] px-2.5 py-0.5 text-[11px] font-bold text-white">
                  {active.badge}
                </span>
              </div>
              <div className="font-display text-4xl sm:text-5xl font-black text-[#25D366] transition-all duration-500">
                Up to {active.acSavings}%
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {active.summary}
              </p>
            </div>

            {active.cta && (
              <Link
                to={active.cta.to}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#8BC0EE] hover:text-white transition"
              >
                <span>{active.cta.label}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
