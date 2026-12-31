export function BiomagnificationSvg() {
  const tiers = [
    { x: 24, y: 240, w: 92, h: 48, label: 'Water', conc: '0.003 ppb', mult: '1×', bg: '#DBEAFE', text: '#1E3A8A' },
    { x: 140, y: 208, w: 100, h: 80, label: 'Phytoplankton', conc: '0.025 ppm', mult: '8,300×', bg: '#BBF7D0', text: '#14532D' },
    { x: 264, y: 170, w: 102, h: 118, label: 'Zooplankton', conc: '0.04 ppm', mult: '13,000×', bg: '#A7F3D0', text: '#064E3B' },
    { x: 390, y: 132, w: 102, h: 156, label: 'Small Fish', conc: '0.5 ppm', mult: '1.6×10⁵×', bg: '#FDE68A', text: '#78350F' },
    { x: 516, y: 92, w: 102, h: 196, label: 'Large Fish', conc: '2.0 ppm', mult: '6.6×10⁵×', bg: '#FDBA74', text: '#7C2D12' },
    { x: 642, y: 44, w: 96, h: 244, label: 'Osprey / Eagle', conc: '25.0 ppm', mult: '~8×10⁶×', bg: '#991B1B', text: '#FFFFFF' },
  ];

  return (
    <svg viewBox="0 0 762 340" className="w-full h-auto" role="img" aria-label="Biomagnification of DDT across aquatic trophic levels">
      <defs>
        <marker id="bmArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#7C2D12" />
        </marker>
      </defs>

      <text x="24" y="28" fill="#1C1917" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Relative DDT Concentration (Not to linear bar height — log-like amplification)
      </text>

      {/* Baseline */}
      <line x1="20" y1="288" x2="744" y2="288" stroke="#57534E" strokeWidth="1.4" />

      {tiers.map((t, i) => (
        <g key={t.label}>
          <rect x={t.x} y={t.y} width={t.w} height={t.h} rx="6" fill={t.bg} stroke="#1C1917" strokeOpacity="0.18" />
          {/* Symbolic dots representing toxin density */}
          {Array.from({ length: Math.min(20, (i + 1) * 3) }).map((_, d) => {
            const cols = 4;
            const dx = 18 + (d % cols) * ((t.w - 36) / 3);
            const dy = t.y + 18 + Math.floor(d / cols) * 16;
            if (dy > t.y + t.h - 24) return null;
            return (
              <circle
                key={d}
                cx={t.x + dx}
                cy={dy}
                r={i === 5 ? 3.8 : 2.8}
                fill={i === 5 ? '#FEE2E2' : '#991B1B'}
                fillOpacity="0.72"
              />
            );
          })}
          <text x={t.x + t.w / 2} y={t.y - 8} textAnchor="middle" fill="#1C1917" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            {t.conc}
          </text>
          <text x={t.x + t.w / 2} y={307} textAnchor="middle" fill="#1C1917" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            {t.label}
          </text>
          <text x={t.x + t.w / 2} y={322} textAnchor="middle" fill="#57534E" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            {t.mult}
          </text>
          {i < tiers.length - 1 && (
            <line x1={t.x + t.w + 3} y1={266} x2={t.x + t.w + 20} y2={266} stroke="#7C2D12" strokeWidth="1.8" markerEnd="url(#bmArrow)" />
          )}
        </g>
      ))}
    </svg>
  );
}

export function EutrophicationSvg() {
  const steps = [
    { x: 24, y: 40, w: 162, h: 98, num: '01', title: 'Nutrient Loading', desc: 'Excess N & P from fertilizers, sewage & detergents enter water.', bg: '#F7EFE4', border: '#8C5319' },
    { x: 210, y: 40, w: 162, h: 98, num: '02', title: 'Algal Bloom', desc: 'Rapid surface growth of algae & cyanobacteria turns water green.', bg: '#EBF2EE', border: '#1B4332' },
    { x: 396, y: 40, w: 162, h: 98, num: '03', title: 'Light Blocked', desc: 'Dense surface mats shade submerged aquatic plants, causing death.', bg: '#EBF2EE', border: '#2D6A4F' },
    { x: 582, y: 40, w: 156, h: 98, num: '04', title: 'Decomposition', desc: 'Aerobic bacteria multiply rapidly to decompose dead algae.', bg: '#EAF1F6', border: '#1E4E6E' },
    { x: 396, y: 174, w: 342, h: 94, num: '05', title: 'Hypoxia / Anoxia & Fish Kills', desc: 'High BOD depletes Dissolved Oxygen (<4 mg/L). Fish & benthic fauna suffocate; foul H₂S/CH₄ & algal toxins degrade water quality.', bg: '#FEF2F2', border: '#991B1B' },
    { x: 24, y: 174, w: 348, h: 94, num: '06', title: 'Ecosystem Degradation', desc: 'Siltation accumulates on lakebed, biodiversity collapses, marshification accelerates, and potable water treatment becomes costly.', bg: '#F3EFE6', border: '#57534E' },
  ];

  return (
    <svg viewBox="0 0 762 292" className="w-full h-auto" role="img" aria-label="Eutrophication cascade diagram">
      <defs>
        <marker id="euArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1C1917" />
        </marker>
      </defs>

      {steps.map((s) => (
        <g key={s.num}>
          <rect x={s.x} y={s.y} width={s.w} height={s.h} rx="8" fill={s.bg} stroke={s.border} strokeWidth="1.5" />
          <text x={s.x + 14} y={s.y + 24} fill={s.border} fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            Step {s.num}
          </text>
          <text x={s.x + 14} y={s.y + 44} fill="#1C1917" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            {s.title}
          </text>
          <foreignObject x={s.x + 14} y={s.y + 52} width={s.w - 26} height={s.h - 58}>
            <div style={{ fontSize: '10.5px', lineHeight: '1.35', color: '#44403C', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              {s.desc}
            </div>
          </foreignObject>
        </g>
      ))}

      {/* Arrows */}
      <line x1="186" y1="89" x2="206" y2="89" stroke="#1C1917" strokeWidth="1.8" markerEnd="url(#euArrow)" />
      <line x1="372" y1="89" x2="392" y2="89" stroke="#1C1917" strokeWidth="1.8" markerEnd="url(#euArrow)" />
      <line x1="558" y1="89" x2="578" y2="89" stroke="#1C1917" strokeWidth="1.8" markerEnd="url(#euArrow)" />
      <line x1="660" y1="138" x2="660" y2="170" stroke="#1C1917" strokeWidth="1.8" markerEnd="url(#euArrow)" />
      <line x1="396" y1="221" x2="376" y2="221" stroke="#1C1917" strokeWidth="1.8" markerEnd="url(#euArrow)" />
    </svg>
  );
}

export function ActivatedSludgeSvg() {
  return (
    <svg viewBox="0 0 764 300" className="w-full h-auto" role="img" aria-label="Activated Sludge Process flow diagram">
      <defs>
        <marker id="asArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1C1917" />
        </marker>
        <marker id="asBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E4E6E" />
        </marker>
        <marker id="asGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1B4332" />
        </marker>
      </defs>

      {/* Primary Effluent Inlet */}
      <line x1="20" y1="126" x2="128" y2="126" stroke="#1C1917" strokeWidth="2.2" markerEnd="url(#asArrow)" />
      <text x="20" y="102" fill="#1C1917" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Primary</text>
      <text x="20" y="116" fill="#57534E" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">Effluent (Q)</text>

      {/* Air Blower input */}
      <rect x="204" y="18" width="136" height="38" rx="6" fill="#EAF1F6" stroke="#1E4E6E" strokeWidth="1.4" />
      <text x="272" y="35" textAnchor="middle" fill="#1E4E6E" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Air / O₂ Blower</text>
      <text x="272" y="48" textAnchor="middle" fill="#57534E" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">DO ≥ 2 mg/L</text>
      <line x1="272" y1="56" x2="272" y2="82" stroke="#1E4E6E" strokeWidth="1.8" markerEnd="url(#asBlue)" />

      {/* Aeration Tank */}
      <rect x="132" y="86" width="236" height="106" rx="8" fill="#EBF2EE" stroke="#1B4332" strokeWidth="2" />
      <text x="250" y="118" textAnchor="middle" fill="#1B4332" fontSize="14" fontWeight="700" fontFamily="Fraunces, Georgia, serif">
        Aeration Tank
      </text>
      <text x="250" y="138" textAnchor="middle" fill="#334155" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
        Aerobic Biological Reactor
      </text>
      <text x="250" y="155" textAnchor="middle" fill="#57534E" fontSize="10" fontFamily="IBM Plex Mono, monospace">
        MLSS: 2,000–4,000 mg/L · HRT: 4–8 h
      </text>
      {/* Air diffuser bubbles */}
      <line x1="158" y1="176" x2="342" y2="176" stroke="#1E4E6E" strokeWidth="2" strokeDasharray="6 4" />
      {[178, 214, 250, 286, 322].map((bx) => (
        <circle key={bx} cx={bx} cy={169} r="3" fill="#1E4E6E" fillOpacity="0.45" />
      ))}

      {/* Mixed Liquor line to Secondary Clarifier */}
      <line x1="368" y1="126" x2="438" y2="126" stroke="#1C1917" strokeWidth="2.2" markerEnd="url(#asArrow)" />
      <text x="403" y="112" textAnchor="middle" fill="#57534E" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Mixed</text>
      <text x="403" y="122" textAnchor="middle" fill="#57534E" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Liquor</text>

      {/* Secondary Clarifier (hopper bottom) */}
      <path d="M 442 86 L 622 86 L 622 152 L 556 196 L 508 196 L 442 152 Z" fill="#EAF1F6" stroke="#1E4E6E" strokeWidth="2" />
      <text x="532" y="118" textAnchor="middle" fill="#1E4E6E" fontSize="13.5" fontWeight="700" fontFamily="Fraunces, Georgia, serif">
        Secondary Clarifier
      </text>
      <text x="532" y="137" textAnchor="middle" fill="#334155" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
        Gravity floc settling
      </text>
      <text x="532" y="178" textAnchor="middle" fill="#57534E" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
        Settled Sludge
      </text>

      {/* Treated Effluent */}
      <line x1="622" y1="118" x2="736" y2="118" stroke="#1B4332" strokeWidth="2.2" markerEnd="url(#asGreen)" />
      <text x="680" y="96" textAnchor="middle" fill="#1B4332" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Treated Effluent</text>
      <text x="680" y="110" textAnchor="middle" fill="#57534E" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">85–95% BOD removed</text>

      {/* Sludge drop line */}
      <line x1="532" y1="196" x2="532" y2="238" stroke="#57534E" strokeWidth="2.2" />

      {/* RAS Return line */}
      <path d="M 532 238 L 96 238 L 96 130" fill="none" stroke="#8C5319" strokeWidth="2.2" markerEnd="url(#asArrow)" />
      <rect x="206" y="222" width="218" height="32" rx="5" fill="#F7EFE4" stroke="#8C5319" />
      <text x="315" y="236" textAnchor="middle" fill="#8C5319" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Return Activated Sludge (RAS)
      </text>
      <text x="315" y="249" textAnchor="middle" fill="#57534E" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">
        25–100% recycle to maintain MLSS
      </text>

      {/* WAS Waste line */}
      <line x1="532" y1="238" x2="646" y2="238" stroke="#991B1B" strokeWidth="2.2" markerEnd="url(#asArrow)" />
      <text x="652" y="234" fill="#991B1B" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Waste Sludge (WAS)</text>
      <text x="652" y="248" fill="#57534E" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">To thickener / digester</text>
    </svg>
  );
}

export function SedimentationTankSvg() {
  return (
    <svg viewBox="0 0 762 296" className="w-full h-auto" role="img" aria-label="Rectangular horizontal-flow sedimentation tank showing 4 zones">
      <defs>
        <marker id="stArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E4E6E" />
        </marker>
        <marker id="stDown" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#8C5319" />
        </marker>
      </defs>

      {/* Tank outer concrete shell */}
      <rect x="64" y="64" width="626" height="176" fill="#EAF1F6" stroke="#44403C" strokeWidth="2.4" />
      {/* Zone dividers */}
      <line x1="146" y1="64" x2="146" y2="196" stroke="#1E4E6E" strokeDasharray="5 4" strokeWidth="1.2" />
      <line x1="608" y1="64" x2="608" y2="196" stroke="#1E4E6E" strokeDasharray="5 4" strokeWidth="1.2" />

      {/* Sludge zone fill at bottom */}
      <polygon points="64,196 690,196 690,240 64,240" fill="#D6B58B" fillOpacity="0.55" />
      <line x1="64" y1="196" x2="690" y2="196" stroke="#8C5319" strokeWidth="1.5" />

      {/* Sludge hopper at left bottom */}
      <polygon points="104,240 164,240 144,274 124,274" fill="#C49A6C" stroke="#44403C" strokeWidth="1.8" />
      <text x="174" y="266" fill="#573E1E" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Sludge Drain Valve
      </text>

      {/* Perforated inlet baffle */}
      <line x1="112" y1="74" x2="112" y2="192" stroke="#44403C" strokeWidth="2.5" strokeDasharray="10 6" />
      {/* Inlet pipe */}
      <line x1="14" y1="108" x2="72" y2="108" stroke="#1E4E6E" strokeWidth="4" />
      <line x1="56" y1="108" x2="88" y2="108" stroke="#1E4E6E" strokeWidth="2" markerEnd="url(#stArrow)" />
      <text x="16" y="88" fill="#1C1917" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Raw Water</text>
      <text x="16" y="100" fill="#57534E" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Inlet (Q)</text>

      {/* Outlet weir & pipe */}
      <line x1="640" y1="64" x2="640" y2="104" stroke="#44403C" strokeWidth="2.5" />
      <line x1="690" y1="104" x2="746" y2="104" stroke="#1B4332" strokeWidth="3.5" />
      <text x="700" y="88" fill="#1B4332" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Clarified</text>
      <text x="700" y="99" fill="#57534E" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Effluent</text>

      {/* Horizontal flow arrows */}
      <line x1="186" y1="102" x2="296" y2="102" stroke="#1E4E6E" strokeWidth="1.8" markerEnd="url(#stArrow)" />
      <text x="242" y="94" textAnchor="middle" fill="#1E4E6E" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">v_h (horizontal)</text>

      {/* Resultant particle settling path */}
      <line x1="158" y1="84" x2="510" y2="195" stroke="#8C5319" strokeWidth="2.2" markerEnd="url(#stDown)" />
      <circle cx="158" cy="84" r="4" fill="#8C5319" />
      <circle cx="334" cy="139" r="4" fill="#8C5319" />
      {/* Vertical vs vector */}
      <line x1="334" y1="139" x2="334" y2="180" stroke="#8C5319" strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#stDown)" />
      <text x="342" y="168" fill="#8C5319" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">v_s</text>
      <text x="415" y="138" fill="#573E1E" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Resultant particle trajectory (v_s ≥ v_0)
      </text>

      {/* Zone Headers above tank */}
      <g fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700" fill="#1C1917" textAnchor="middle">
        <text x="105" y="48">1. Inlet Zone</text>
        <text x="377" y="48">2. Settling Zone (Quiescent Flow)</text>
        <text x="649" y="48">4. Outlet Zone</text>
      </g>
      <text x="377" y="222" textAnchor="middle" fill="#573E1E" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        3. Sludge Zone (Accumulated Sand, Silt &amp; Grit)
      </text>
    </svg>
  );
}

export function ElectrostaticPrecipitatorSvg() {
  return (
    <svg viewBox="0 0 762 320" className="w-full h-auto" role="img" aria-label="Electrostatic precipitator cross section">
      <defs>
        <marker id="espArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1C1917" />
        </marker>
        <marker id="espMigrate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E4E6E" />
        </marker>
      </defs>

      {/* High voltage power supply */}
      <rect x="275" y="12" width="210" height="36" rx="6" fill="#F7EFE4" stroke="#8C5319" strokeWidth="1.6" />
      <text x="380" y="29" textAnchor="middle" fill="#8C5319" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        High-Voltage DC Supply
      </text>
      <text x="380" y="42" textAnchor="middle" fill="#57534E" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
        −30 kV to −100 kV (Corona)
      </text>
      <line x1="380" y1="48" x2="380" y2="74" stroke="#8C5319" strokeWidth="2" />

      {/* Main casing */}
      <rect x="130" y="74" width="500" height="148" rx="6" fill="#F8FAFC" stroke="#44403C" strokeWidth="2.2" />

      {/* Dirty gas inlet */}
      <polygon points="130,96 76,120 76,176 130,200" fill="#E7E5E4" stroke="#44403C" strokeWidth="2" />
      <line x1="16" y1="148" x2="112" y2="148" stroke="#1C1917" strokeWidth="2" markerEnd="url(#espArrow)" />
      <text x="16" y="114" fill="#1C1917" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Dirty Flue Gas</text>
      <text x="16" y="127" fill="#57534E" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">(Fly ash &amp; dust)</text>

      {/* Clean gas outlet */}
      <polygon points="630,96 684,120 684,176 630,200" fill="#EBF2EE" stroke="#44403C" strokeWidth="2" />
      <line x1="650" y1="148" x2="744" y2="148" stroke="#1B4332" strokeWidth="2.2" markerEnd="url(#espArrow)" />
      <text x="688" y="114" fill="#1B4332" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Clean Gas</text>
      <text x="688" y="127" fill="#57534E" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">&gt;99% removed</text>

      {/* Grounded collecting plates (top and bottom inner rails + middle plate) */}
      <rect x="168" y="86" width="424" height="8" fill="#1B4332" />
      <rect x="168" y="202" width="424" height="8" fill="#1B4332" />
      <text x="174" y="108" fill="#1B4332" fontSize="9.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Grounded Collecting Plates (+)
      </text>

      {/* Discharge corona electrode wires */}
      {[215, 295, 380, 465, 545].map((wx) => (
        <g key={wx}>
          <line x1={wx} y1={148} x2={wx} y2={148} />
          <circle cx={wx} cy={148} r="7" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.6" />
          <text x={wx} y={152} textAnchor="middle" fill="#8C5319" fontSize="11" fontWeight="700">−</text>
          {/* Migration arrows to plates */}
          <line x1={wx} y1={136} x2={wx} y2={98} stroke="#1E4E6E" strokeWidth="1.2" strokeDasharray="3 2" markerEnd="url(#espMigrate)" />
          <line x1={wx} y1={160} x2={wx} y2={198} stroke="#1E4E6E" strokeWidth="1.2" strokeDasharray="3 2" markerEnd="url(#espMigrate)" />
        </g>
      ))}

      {/* Dust particles migrating & collected */}
      {[240, 320, 405, 490].map((px) => (
        <g key={px}>
          <circle cx={px} cy={96} r="3" fill="#57534E" />
          <circle cx={px + 12} cy={199} r="3" fill="#57534E" />
        </g>
      ))}

      {/* Rapping hammer callout */}
      <text x="580" y="66" textAnchor="end" fill="#44403C" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Periodic Rapping Hammers →
      </text>

      {/* Twin Ash Hoppers */}
      <polygon points="150,222 360,222 280,282 230,282" fill="#E7E5E4" stroke="#44403C" strokeWidth="2" />
      <polygon points="400,222 610,222 530,282 480,282" fill="#E7E5E4" stroke="#44403C" strokeWidth="2" />
      <text x="255" y="256" textAnchor="middle" fill="#44403C" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Ash Hopper</text>
      <text x="505" y="256" textAnchor="middle" fill="#44403C" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Ash Hopper</text>
      <text x="380" y="304" textAnchor="middle" fill="#57534E" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Dry Fly Ash Collection for Reuse (Cement / Bricks) or Disposal
      </text>
    </svg>
  );
}
