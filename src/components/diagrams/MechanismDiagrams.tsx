export function CoagulationFlocculationSvg() {
  return (
    <svg viewBox="0 0 760 264" className="w-full h-auto" role="img" aria-label="Coagulation and flocculation mechanism diagram">
      <defs>
        <marker id="cfArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1C1917" />
        </marker>
      </defs>

      {/* Panel 1: Stable repelling colloids */}
      <rect x="20" y="24" width="212" height="190" rx="10" fill="#FEF2F2" stroke="#991B1B" strokeWidth="1.6" />
      <text x="126" y="48" textAnchor="middle" fill="#991B1B" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        1. Stable Colloids (−)
      </text>
      <text x="126" y="64" textAnchor="middle" fill="#57534E" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
        Electrostatic repulsion (−15 to −40 mV)
      </text>
      {[
        { cx: 74, cy: 112 },
        { cx: 162, cy: 106 },
        { cx: 118, cy: 158 },
        { cx: 176, cy: 172 },
        { cx: 68, cy: 176 },
      ].map((p, i) => (
        <g key={i}>
          <circle cx={p.cx} cy={p.cy} r="13" fill="#FFFFFF" stroke="#991B1B" strokeWidth="1.6" />
          <text x={p.cx} y={p.cy + 4} textAnchor="middle" fill="#991B1B" fontSize="14" fontWeight="700">−</text>
        </g>
      ))}
      <text x="126" y="204" textAnchor="middle" fill="#991B1B" fontSize="9.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
        Will NOT settle by gravity
      </text>

      <line x1="234" y1="118" x2="268" y2="118" stroke="#1C1917" strokeWidth="2" markerEnd="url(#cfArrow)" />

      {/* Panel 2: Coagulation */}
      <rect x="274" y="24" width="212" height="190" rx="10" fill="#F7EFE4" stroke="#8C5319" strokeWidth="1.6" />
      <text x="380" y="48" textAnchor="middle" fill="#8C5319" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        2. Coagulation (Flash Mix)
      </text>
      <text x="380" y="64" textAnchor="middle" fill="#57534E" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
        Add Alum (Al³⁺) · 30–60 s rapid mix
      </text>
      {[
        { cx: 344, cy: 120 },
        { cx: 410, cy: 122 },
        { cx: 374, cy: 158 },
        { cx: 332, cy: 162 },
        { cx: 422, cy: 158 },
      ].map((p, i) => (
        <g key={i}>
          <circle cx={p.cx} cy={p.cy} r="10" fill="#D6CFC1" stroke="#57534E" strokeWidth="1.2" />
          <text x={p.cx} y={p.cy + 3} textAnchor="middle" fill="#1C1917" fontSize="8" fontWeight="700">0</text>
        </g>
      ))}
      <text x="380" y="96" textAnchor="middle" fill="#8C5319" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        + Al³⁺ / Fe³⁺ (Zeta → 0 mV)
      </text>
      <text x="380" y="204" textAnchor="middle" fill="#8C5319" fontSize="9.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
        Microflocs destabilized
      </text>

      <line x1="488" y1="118" x2="522" y2="118" stroke="#1C1917" strokeWidth="2" markerEnd="url(#cfArrow)" />

      {/* Panel 3: Flocculation */}
      <rect x="528" y="24" width="212" height="190" rx="10" fill="#EBF2EE" stroke="#1B4332" strokeWidth="1.6" />
      <text x="634" y="48" textAnchor="middle" fill="#1B4332" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        3. Flocculation &amp; Settling
      </text>
      <text x="634" y="64" textAnchor="middle" fill="#57534E" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
        Gentle slow mix · 20–40 min
      </text>
      <g>
        <circle cx="606" cy="144" r="14" fill="#1B4332" fillOpacity="0.82" />
        <circle cx="626" cy="140" r="16" fill="#2D6A4F" fillOpacity="0.86" />
        <circle cx="648" cy="148" r="13" fill="#1B4332" fillOpacity="0.8" />
        <circle cx="624" cy="160" r="14" fill="#40916C" fillOpacity="0.85" />
      </g>
      <line x1="634" y1="100" x2="634" y2="120" stroke="#1B4332" strokeWidth="2" markerEnd="url(#cfArrow)" />
      <line x1="634" y1="176" x2="634" y2="194" stroke="#1B4332" strokeWidth="2" markerEnd="url(#cfArrow)" />
      <text x="634" y="206" textAnchor="middle" fill="#1B4332" fontSize="9.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
        Heavy Al(OH)₃ floc settles
      </text>

      <text x="380" y="244" textAnchor="middle" fill="#1C1917" fontSize="10.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
        Al₂(SO₄)₃·18H₂O + 3Ca(HCO₃)₂ → 2Al(OH)₃↓ (sweep floc) + 3CaSO₄ + 6CO₂↑ + 18H₂O
      </text>
    </svg>
  );
}

export function CfcOzoneCycleSvg() {
  return (
    <svg viewBox="0 0 760 272" className="w-full h-auto" role="img" aria-label="CFC chlorine catalytic ozone destruction cycle">
      <defs>
        <marker id="ozArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#991B1B" />
        </marker>
        <marker id="ozMute" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#57534E" />
        </marker>
      </defs>

      {/* Left: Initiation Photolysis */}
      <rect x="24" y="88" width="186" height="88" rx="8" fill="#F7EFE4" stroke="#8C5319" strokeWidth="1.6" />
      <text x="117" y="114" textAnchor="middle" fill="#8C5319" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        1. UV Photolysis
      </text>
      <text x="117" y="136" textAnchor="middle" fill="#1C1917" fontSize="10.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
        CF₂Cl₂ + hν (UV-C)
      </text>
      <text x="117" y="156" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        → CF₂Cl• + Cl•
      </text>
      <line x1="210" y1="132" x2="262" y2="132" stroke="#991B1B" strokeWidth="2" markerEnd="url(#ozArrow)" />

      {/* Center Catalytic Loop */}
      <ellipse cx="388" cy="132" rx="116" ry="86" fill="#FEF2F2" stroke="#991B1B" strokeWidth="2" strokeDasharray="6 4" />
      <text x="388" y="128" textAnchor="middle" fill="#991B1B" fontSize="15" fontWeight="700" fontFamily="Fraunces, Georgia, serif">
        ~1,00,000
      </text>
      <text x="388" y="146" textAnchor="middle" fill="#991B1B" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Cycles per Cl• radical
      </text>

      {/* Top reaction box */}
      <rect x="298" y="22" width="180" height="44" rx="6" fill="#FFFFFF" stroke="#991B1B" strokeWidth="1.6" />
      <text x="388" y="40" textAnchor="middle" fill="#991B1B" fontSize="9.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Step A: O₃ Destroyed
      </text>
      <text x="388" y="56" textAnchor="middle" fill="#1C1917" fontSize="10.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
        Cl• + O₃ → ClO• + O₂
      </text>

      {/* Bottom reaction box */}
      <rect x="298" y="198" width="180" height="44" rx="6" fill="#FFFFFF" stroke="#991B1B" strokeWidth="1.6" />
      <text x="388" y="216" textAnchor="middle" fill="#991B1B" fontSize="9.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Step B: Cl• Regenerated
      </text>
      <text x="388" y="232" textAnchor="middle" fill="#1C1917" fontSize="10.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
        ClO• + O → Cl• + O₂
      </text>

      {/* Side Termination Box */}
      <line x1="504" y1="132" x2="554" y2="132" stroke="#57534E" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#ozMute)" />
      <rect x="558" y="88" width="178" height="88" rx="8" fill="#F3EFE6" stroke="#44403C" strokeWidth="1.5" />
      <text x="647" y="114" textAnchor="middle" fill="#44403C" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Slow Termination
      </text>
      <text x="647" y="136" textAnchor="middle" fill="#1C1917" fontSize="10" fontFamily="IBM Plex Mono, monospace">
        Cl• + CH₄ → HCl
      </text>
      <text x="647" y="155" textAnchor="middle" fill="#1C1917" fontSize="10" fontFamily="IBM Plex Mono, monospace">
        ClO• + NO₂ → ClONO₂
      </text>
      <text x="380" y="262" textAnchor="middle" fill="#57534E" fontSize="10" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
        Net Catalytic Equation:   O₃ + O  →  2O₂   (Cl• is regenerated, never consumed)
      </text>
    </svg>
  );
}

export function GreenhouseEffectSvg() {
  return (
    <svg viewBox="0 0 760 272" className="w-full h-auto" role="img" aria-label="Greenhouse effect radiative balance schematic">
      <defs>
        <marker id="ghGold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#D97706" />
        </marker>
        <marker id="ghRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#991B1B" />
        </marker>
      </defs>

      <rect x="20" y="16" width="720" height="178" rx="8" fill="#EAF1F6" stroke="#CBD5E1" />
      <rect x="20" y="68" width="720" height="46" fill="#8C5319" fillOpacity="0.14" stroke="#8C5319" strokeDasharray="6 4" />
      <text x="380" y="95" textAnchor="middle" fill="#8C5319" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        GHG Layer: CO₂ (fossil) · CH₄ (paddies/cattle) · N₂O (fertilizers) · CFCs/HFCs · O₃ · H₂O
      </text>

      <rect x="20" y="194" width="720" height="48" rx="6" fill="#1B4332" />
      <text x="380" y="222" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="Fraunces, Georgia, serif">
        Earth’s Surface  (Natural Avg: +15 °C   vs.   Without GHGs: −18 °C)
      </text>

      <line x1="150" y1="22" x2="150" y2="188" stroke="#D97706" strokeWidth="3.5" markerEnd="url(#ghGold)" />
      <text x="162" y="44" fill="#B45309" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Incoming Shortwave Sunlight
      </text>
      <text x="162" y="58" fill="#57534E" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
        Passes freely through GHGs
      </text>

      <line x1="470" y1="192" x2="470" y2="26" stroke="#991B1B" strokeWidth="2.2" strokeDasharray="5 4" markerEnd="url(#ghRed)" />
      <text x="480" y="44" fill="#991B1B" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Some IR escapes
      </text>

      <line x1="330" y1="192" x2="330" y2="118" stroke="#991B1B" strokeWidth="3" markerEnd="url(#ghRed)" />
      <path d="M 350 118 Q 375 152, 400 188" fill="none" stroke="#991B1B" strokeWidth="3" markerEnd="url(#ghRed)" />
      <text x="275" y="156" textAnchor="middle" fill="#991B1B" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Longwave IR
      </text>
      <text x="424" y="160" fill="#991B1B" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Trapped &amp; re-radiated
      </text>
      <text x="424" y="173" fill="#57534E" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
        (Global Warming)
      </text>

      <text x="380" y="262" textAnchor="middle" fill="#57534E" fontSize="10" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
        100-yr GWP:  CO₂ = 1  ·  CH₄ ≈ 28  ·  N₂O ≈ 273  ·  F-gases = 1,000–25,000+
      </text>
    </svg>
  );
}
