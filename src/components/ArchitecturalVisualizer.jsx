import { useState } from 'react';
import { MoveHorizontal, Play, RotateCcw } from 'lucide-react';

/**
 * Interactive Live Architectural Elevation Blueprint.
 * Dynamically reflects the user's chosen Finish color, Width × Height (ft),
 * Glazing tint, Mesh option, and animates opening/closing the sash!
 */
export default function ArchitecturalVisualizer({
  product,
  finishHex = '#374151',
  finishName = 'Anthracite Grey',
  widthFt = 6,
  heightFt = 5,
  glassLabel = '',
  meshIncluded = false,
}) {
  const [isOpen, setIsOpen] = useState(false);

  const w = Math.max(0.5, Number(widthFt) || 0);
  const h = Math.max(0.5, Number(heightFt) || 0);
  const slug = product?.slug || '';

  const isBiFold = slug.includes('bi-fold');
  const isSliding =
    slug.includes('sliding') || slug.includes('lift-and-slide') || slug.includes('woodgrain');
  const isTiltTurn = slug.includes('tilt-and-turn');
  const isFixed = slug.includes('picture') || slug.includes('curtain-wall');

  // Glass tint based on selected glass option
  const lowerGlass = glassLabel.toLowerCase();
  const glassFill = lowerGlass.includes('tinted') || lowerGlass.includes('reflective')
    ? 'rgba(30, 58, 95, 0.42)'
    : lowerGlass.includes('frosted')
    ? 'rgba(226, 232, 240, 0.72)'
    : lowerGlass.includes('low-e') || lowerGlass.includes('double')
    ? 'rgba(139, 192, 238, 0.30)'
    : 'rgba(186, 230, 253, 0.22)';

  const strokeContrast =
    finishHex.toUpperCase() === '#F8FAFC' || finishHex.toUpperCase() === '#F1F5F9'
      ? '#94A3B8'
      : 'rgba(255,255,255,0.22)';

  const modeLabel = isBiFold
    ? 'Bi-Fold Accordion'
    : isSliding
    ? 'Horizontal Glide'
    : isTiltTurn
    ? 'Tilt & Turn'
    : isFixed
    ? 'Fixed Structural'
    : 'Swing / Casement';

  return (
    <div className="rounded-3xl border border-slate-200 bg-[#071B33] bg-arch-grid p-5 text-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8BC0EE]">
            Live CAD Elevation Preview
          </span>
          <div className="text-xs text-slate-300 mt-0.5">
            Finish: <strong className="text-white">{finishName}</strong> • Mode:{' '}
            <strong className="text-white">{modeLabel}</strong>
          </div>
        </div>

        {!isFixed && (
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-bold text-[#8BC0EE] border border-white/15 transition hover:bg-white/20 hover:text-white cursor-pointer"
          >
            {isOpen ? (
              <>
                <RotateCcw className="h-3.5 w-3.5" />
                Close Sash
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                Animate Opening
              </>
            )}
          </button>
        )}
      </div>

      {/* Interactive SVG Blueprint */}
      <div className="relative flex items-center justify-center rounded-2xl bg-[#051324]/75 border border-white/10 p-4">
        <svg
          viewBox="0 0 360 220"
          className="w-full max-w-[360px] h-auto"
          role="img"
          aria-label={`Live architectural elevation of ${product?.shortName || 'window'} at ${w} by ${h} feet`}
        >
          {/* Top Width Dimension Line */}
          <line x1="70" y1="22" x2="290" y2="22" stroke="#5B9BD5" strokeWidth="1" />
          <line x1="70" y1="16" x2="70" y2="28" stroke="#5B9BD5" strokeWidth="1" />
          <line x1="290" y1="16" x2="290" y2="28" stroke="#5B9BD5" strokeWidth="1" />
          <rect x="148" y="11" width="64" height="20" rx="6" fill="#071B33" />
          <text
            x="180"
            y="25"
            textAnchor="middle"
            fill="#8BC0EE"
            fontSize="11"
            fontWeight="700"
          >
            {w} ft (W)
          </text>

          {/* Left Height Dimension Line */}
          <line x1="42" y1="44" x2="42" y2="196" stroke="#5B9BD5" strokeWidth="1" />
          <line x1="36" y1="44" x2="48" y2="44" stroke="#5B9BD5" strokeWidth="1" />
          <line x1="36" y1="196" x2="48" y2="196" stroke="#5B9BD5" strokeWidth="1" />
          <text
            x="30"
            y="124"
            textAnchor="middle"
            fill="#8BC0EE"
            fontSize="11"
            fontWeight="700"
            transform="rotate(-90 30 124)"
          >
            {h} ft (H)
          </text>

          {/* Outer Architectural Frame */}
          <rect
            x="70"
            y="44"
            width="220"
            height="152"
            rx="4"
            fill={finishHex}
            stroke={strokeContrast}
            strokeWidth="1.5"
          />

          {/* Inner Opening Cavity (sky backdrop when opened) */}
          <rect x="82" y="56" width="196" height="128" fill="#0B2E54" opacity="0.55" />

          {/* Optional Mesh Screen Pattern on right half */}
          {meshIncluded && (
            <g opacity="0.45">
              <rect x="180" y="56" width="98" height="128" fill="none" stroke="#94A3B8" strokeDasharray="3 3" />
              <text x="229" y="124" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontWeight="600">
                INSECT MESH
              </text>
            </g>
          )}

          {/* Left Panel / Sash */}
          <g
            style={{
              transition: 'transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)',
              transformOrigin: '84px 120px',
              transform: isOpen
                ? isBiFold
                  ? 'scaleX(0.32)'
                  : isSliding
                  ? 'translateX(0px)'
                  : isTiltTurn
                  ? 'perspective(260px) rotateX(-16deg)'
                  : 'scaleX(0.62) skewY(-4deg)'
                : 'none',
            }}
          >
            <rect
              x="84"
              y="58"
              width="95"
              height="124"
              rx="2"
              fill={glassFill}
              stroke={finishHex}
              strokeWidth="7"
            />
            <rect
              x="84"
              y="58"
              width="95"
              height="124"
              fill="none"
              stroke={strokeContrast}
              strokeWidth="1"
            />
            {/* Glass Diagonal Reflection */}
            <line x1="96" y1="168" x2="146" y2="72" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
            <line x1="112" y1="168" x2="156" y2="86" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
          </g>

          {/* Right Panel / Sash */}
          <g
            style={{
              transition: 'transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)',
              transformOrigin: '276px 120px',
              transform: isOpen
                ? isSliding
                  ? 'translateX(-82px)'
                  : isBiFold
                  ? 'translateX(-62px) scaleX(0.32)'
                  : isTiltTurn
                  ? 'none'
                  : 'scaleX(0.62) skewY(4deg)'
                : 'none',
            }}
          >
            <rect
              x="181"
              y="58"
              width="95"
              height="124"
              rx="2"
              fill={glassFill}
              stroke={finishHex}
              strokeWidth="7"
            />
            <rect
              x="181"
              y="58"
              width="95"
              height="124"
              fill="none"
              stroke={strokeContrast}
              strokeWidth="1"
            />
            {/* Handle */}
            <rect x="188" y="112" width="4" height="18" rx="2" fill="#CBD5E1" />
            {/* Reflection */}
            <line x1="198" y1="168" x2="248" y2="72" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
          </g>

          {/* Bottom Area Label */}
          <text x="180" y="213" textAnchor="middle" fill="#94A3B8" fontSize="10" fontWeight="600">
            Aperture Area: {(w * h).toFixed(1)} sq ft • {product?.category === 'upvc' ? 'Multi-Chamber uPVC' : '6063-T5 Aluminium'}
          </text>
        </svg>
      </div>

      <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
        <span className="inline-flex items-center gap-1">
          <MoveHorizontal className="h-3.5 w-3.5 text-[#5B9BD5]" />
          Updates live with your selected finish &amp; dimensions
        </span>
        <span className="text-[#8BC0EE] font-semibold">
          {meshIncluded ? '+ Mesh Track' : 'Standard Track'}
        </span>
      </div>
    </div>
  );
}
