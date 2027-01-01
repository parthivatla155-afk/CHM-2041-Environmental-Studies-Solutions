export function MswManagementSvg() {
  return (
    <svg viewBox="0 0 762 320" className="w-full h-auto" role="img" aria-label="Integrated Municipal Solid Waste management workflow">
      <defs>
        <marker id="mswArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1C1917" />
        </marker>
      </defs>

      {/* Stage 1: Generation & Segregation */}
      <rect x="20" y="108" width="138" height="92" rx="8" fill="#F3EFE6" stroke="#44403C" strokeWidth="1.6" />
      <text x="89" y="138" textAnchor="middle" fill="#1C1917" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">1. Generation &amp;</text>
      <text x="89" y="154" textAnchor="middle" fill="#1C1917" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Segregation</text>
      <text x="89" y="176" textAnchor="middle" fill="#57534E" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Wet · Dry · Hazardous</text>

      {/* Stage 2: Collection & Transfer */}
      <rect x="192" y="108" width="128" height="92" rx="8" fill="#EAF1F6" stroke="#1E4E6E" strokeWidth="1.6" />
      <text x="256" y="138" textAnchor="middle" fill="#1E4E6E" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">2. Collection &amp;</text>
      <text x="256" y="154" textAnchor="middle" fill="#1E4E6E" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Transport</text>
      <text x="256" y="176" textAnchor="middle" fill="#57534E" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Transfer station</text>

      <line x1="158" y1="154" x2="188" y2="154" stroke="#1C1917" strokeWidth="1.8" markerEnd="url(#mswArrow)" />

      {/* Three parallel treatment branches */}
      {/* Branch A: Dry -> MRF & Recycling */}
      <path d="M 320 132 L 368 58 L 386 58" fill="none" stroke="#1C1917" strokeWidth="1.6" markerEnd="url(#mswArrow)" />
      <rect x="390" y="20" width="184" height="72" rx="8" fill="#EBF2EE" stroke="#1B4332" strokeWidth="1.6" />
      <text x="482" y="46" textAnchor="middle" fill="#1B4332" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">3A. MRF &amp; Recycling</text>
      <text x="482" y="62" textAnchor="middle" fill="#334155" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Paper, plastic, glass, metals</text>
      <text x="482" y="76" textAnchor="middle" fill="#57534E" fontSize="9" fontFamily="IBM Plex Mono, monospace">→ Circular raw material</text>

      {/* Branch B: Wet -> Composting / Biogas */}
      <line x1="320" y1="154" x2="386" y2="154" stroke="#1C1917" strokeWidth="1.6" markerEnd="url(#mswArrow)" />
      <rect x="390" y="118" width="184" height="72" rx="8" fill="#EBF2EE" stroke="#2D6A4F" strokeWidth="1.6" />
      <text x="482" y="144" textAnchor="middle" fill="#1B4332" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">3B. Biological Treatment</text>
      <text x="482" y="160" textAnchor="middle" fill="#334155" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Composting &amp; Biomethanation</text>
      <text x="482" y="174" textAnchor="middle" fill="#57534E" fontSize="9" fontFamily="IBM Plex Mono, monospace">→ Humus + Biogas (CH₄)</text>

      {/* Branch C: Non-recyclable -> Waste-to-Energy */}
      <path d="M 320 176 L 368 250 L 386 250" fill="none" stroke="#1C1917" strokeWidth="1.6" markerEnd="url(#mswArrow)" />
      <rect x="390" y="216" width="184" height="72" rx="8" fill="#F7EFE4" stroke="#8C5319" strokeWidth="1.6" />
      <text x="482" y="242" textAnchor="middle" fill="#8C5319" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">3C. Waste-to-Energy</text>
      <text x="482" y="258" textAnchor="middle" fill="#334155" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Incineration / Pyrolysis (RDF)</text>
      <text x="482" y="272" textAnchor="middle" fill="#57534E" fontSize="9" fontFamily="IBM Plex Mono, monospace">→ Power + ~85% vol. cut</text>

      {/* Rejects / Inert Ash -> Sanitary Landfill */}
      <path d="M 574 56 L 606 138" fill="none" stroke="#57534E" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#mswArrow)" />
      <line x1="574" y1="154" x2="604" y2="154" stroke="#57534E" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#mswArrow)" />
      <path d="M 574 252 L 606 174" fill="none" stroke="#57534E" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#mswArrow)" />

      <rect x="608" y="102" width="136" height="106" rx="8" fill="#F5F5F4" stroke="#1C1917" strokeWidth="1.8" />
      <text x="676" y="132" textAnchor="middle" fill="#1C1917" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">4. Sanitary</text>
      <text x="676" y="148" textAnchor="middle" fill="#1C1917" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Landfill</text>
      <text x="676" y="168" textAnchor="middle" fill="#57534E" fontSize="9.2" fontFamily="Plus Jakarta Sans, sans-serif">HDPE clay liner</text>
      <text x="676" y="182" textAnchor="middle" fill="#57534E" fontSize="9.2" fontFamily="Plus Jakarta Sans, sans-serif">Leachate treatment</text>
      <text x="676" y="196" textAnchor="middle" fill="#57534E" fontSize="9.2" fontFamily="Plus Jakarta Sans, sans-serif">Gas recovery cap</text>
    </svg>
  );
}

export function SustainablePillarsSvg() {
  return (
    <svg viewBox="0 0 640 340" className="w-full h-auto" role="img" aria-label="Three pillars of sustainable development Venn diagram">
      {/* Three overlapping circles */}
      <circle cx="320" cy="126" r="98" fill="#1B4332" fillOpacity="0.18" stroke="#1B4332" strokeWidth="2" />
      <circle cx="242" cy="222" r="98" fill="#1E4E6E" fillOpacity="0.16" stroke="#1E4E6E" strokeWidth="2" />
      <circle cx="398" cy="222" r="98" fill="#8C5319" fillOpacity="0.16" stroke="#8C5319" strokeWidth="2" />

      {/* Primary pillar labels */}
      <text x="320" y="76" textAnchor="middle" fill="#1B4332" fontSize="14.5" fontWeight="700" fontFamily="Fraunces, Georgia, serif">
        Environmental
      </text>
      <text x="320" y="94" textAnchor="middle" fill="#334155" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
        Planet · Clean air, water &amp; biodiversity
      </text>

      <text x="194" y="250" textAnchor="middle" fill="#1E4E6E" fontSize="14.5" fontWeight="700" fontFamily="Fraunces, Georgia, serif">
        Social
      </text>
      <text x="194" y="268" textAnchor="middle" fill="#334155" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
        People · Equity, health &amp; education
      </text>

      <text x="446" y="250" textAnchor="middle" fill="#8C5319" fontSize="14.5" fontWeight="700" fontFamily="Fraunces, Georgia, serif">
        Economic
      </text>
      <text x="446" y="268" textAnchor="middle" fill="#334155" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
        Profit · Growth &amp; green jobs
      </text>

      {/* Pairwise intersections */}
      <text x="255" y="164" textAnchor="middle" fill="#1C1917" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Bearable
      </text>
      <text x="385" y="164" textAnchor="middle" fill="#1C1917" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Viable
      </text>
      <text x="320" y="260" textAnchor="middle" fill="#1C1917" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Equitable
      </text>

      {/* Center Sustainable core */}
      <circle cx="320" cy="192" r="36" fill="#FFFFFF" fillOpacity="0.92" stroke="#1B4332" strokeWidth="1.8" />
      <text x="320" y="189" textAnchor="middle" fill="#1B4332" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Sustainable
      </text>
      <text x="320" y="203" textAnchor="middle" fill="#1B4332" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Development
      </text>
    </svg>
  );
}

export function PhotochemicalSmogSvg() {
  return (
    <svg viewBox="0 0 762 296" className="w-full h-auto" role="img" aria-label="Photochemical smog formation mechanism diagram">
      <defs>
        <marker id="psArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#8C5319" />
        </marker>
      </defs>

      {/* Sun top center */}
      <circle cx="380" cy="48" r="28" fill="#F59E0B" fillOpacity="0.25" stroke="#B45309" strokeWidth="1.8" />
      <text x="380" y="46" textAnchor="middle" fill="#8C5319" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">UV Light</text>
      <text x="380" y="59" textAnchor="middle" fill="#8C5319" fontSize="10" fontFamily="IBM Plex Mono, monospace">(hν)</text>

      {/* Primary emissions left */}
      <rect x="26" y="102" width="168" height="106" rx="8" fill="#F3EFE6" stroke="#44403C" strokeWidth="1.6" />
      <text x="110" y="128" textAnchor="middle" fill="#1C1917" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Primary Pollutants
      </text>
      <text x="110" y="146" textAnchor="middle" fill="#57534E" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
        (Morning Traffic Exhaust)
      </text>
      <text x="110" y="170" textAnchor="middle" fill="#8C5319" fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        NOₓ (NO, NO₂)
      </text>
      <text x="110" y="190" textAnchor="middle" fill="#1E4E6E" fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        VOCs / Hydrocarbons
      </text>

      {/* Photolysis chamber middle */}
      <rect x="272" y="106" width="216" height="98" rx="8" fill="#F7EFE4" stroke="#8C5319" strokeWidth="1.8" />
      <text x="380" y="132" textAnchor="middle" fill="#8C5319" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Photochemical Reaction Zone
      </text>
      <text x="380" y="154" textAnchor="middle" fill="#1C1917" fontSize="10" fontFamily="IBM Plex Mono, monospace">
        NO₂ + hν → NO + O
      </text>
      <text x="380" y="172" textAnchor="middle" fill="#1C1917" fontSize="10" fontFamily="IBM Plex Mono, monospace">
        O + O₂ → O₃
      </text>
      <text x="380" y="190" textAnchor="middle" fill="#57534E" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
        VOC + OH• → RO₂• (blocks NO sink)
      </text>

      {/* Secondary pollutants right */}
      <rect x="562" y="102" width="174" height="106" rx="8" fill="#FEF2F2" stroke="#991B1B" strokeWidth="1.8" />
      <text x="649" y="128" textAnchor="middle" fill="#991B1B" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Secondary Smog Haze
      </text>
      <text x="649" y="146" textAnchor="middle" fill="#57534E" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
        (Peaks Midday · Brown Haze)
      </text>
      <text x="649" y="170" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        Ground-level O₃
      </text>
      <text x="649" y="190" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        PAN · Aldehydes · HNO₃
      </text>

      {/* Arrows */}
      <line x1="380" y1="76" x2="380" y2="102" stroke="#B45309" strokeWidth="2" markerEnd="url(#psArrow)" />
      <line x1="194" y1="155" x2="268" y2="155" stroke="#8C5319" strokeWidth="2" markerEnd="url(#psArrow)" />
      <line x1="488" y1="155" x2="558" y2="155" stroke="#8C5319" strokeWidth="2" markerEnd="url(#psArrow)" />

      {/* Bottom inversion lid note */}
      <rect x="148" y="236" width="466" height="38" rx="6" fill="#EAF1F6" stroke="#1E4E6E" />
      <text x="381" y="254" textAnchor="middle" fill="#1E4E6E" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Warm, Dry, Calm Conditions + Temperature Inversion Trap Pollutants
      </text>
      <text x="381" y="267" textAnchor="middle" fill="#57534E" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
        Causes eye irritation, asthma exacerbation, crop damage &amp; rubber cracking
      </text>
    </svg>
  );
}

export function EiaProcedureSvg() {
  const row1 = [
    { x: 24, w: 158, step: '1. Screening', sub: 'Cat A / B1 / B2', bg: '#EAF1F6', border: '#1E4E6E' },
    { x: 210, w: 158, step: '2. Scoping (ToR)', sub: 'EAC / SEAC defines scope', bg: '#EAF1F6', border: '#1E4E6E' },
    { x: 396, w: 158, step: '3. Baseline & Draft', sub: '1-season data + EMP', bg: '#EBF2EE', border: '#1B4332' },
    { x: 582, w: 156, step: '4. Public Hearing', sub: 'SPCB consultation', bg: '#F7EFE4', border: '#8C5319' },
  ];
  const row2 = [
    { x: 582, w: 156, step: '5. Final EIA / EMP', sub: 'Addresses objections', bg: '#EBF2EE', border: '#1B4332' },
    { x: 396, w: 158, step: '6. Appraisal', sub: 'EAC / SEAC review (60d)', bg: '#EAF1F6', border: '#1E4E6E' },
    { x: 210, w: 158, step: '7. EC Decision', sub: 'Grant or Reject (45d)', bg: '#1B4332', border: '#1B4332', light: true },
    { x: 24, w: 158, step: '8. Monitoring', sub: '6-monthly compliance', bg: '#F3EFE6', border: '#44403C' },
  ];

  return (
    <svg viewBox="0 0 762 292" className="w-full h-auto" role="img" aria-label="EIA 2006 India approval procedure flowchart">
      <defs>
        <marker id="eiaArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1C1917" />
        </marker>
      </defs>

      <text x="24" y="26" fill="#57534E" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Project Proposal Submitted (Form-1)  ·  EIA Notification 2006 (under EPA 1986)
      </text>

      {/* Row 1 (Left -> Right) */}
      {row1.map((b, i) => (
        <g key={b.step}>
          <rect x={b.x} y={44} width={b.w} height={70} rx="8" fill={b.bg} stroke={b.border} strokeWidth="1.6" />
          <text x={b.x + b.w / 2} y={74} textAnchor="middle" fill="#1C1917" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            {b.step}
          </text>
          <text x={b.x + b.w / 2} y={93} textAnchor="middle" fill="#57534E" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
            {b.sub}
          </text>
          {i < row1.length - 1 && (
            <line x1={b.x + b.w} y1={79} x2={b.x + b.w + 24} y2={79} stroke="#1C1917" strokeWidth="1.8" markerEnd="url(#eiaArrow)" />
          )}
        </g>
      ))}

      {/* Down arrow from Step 4 to Step 5 */}
      <line x1="660" y1="114" x2="660" y2="150" stroke="#1C1917" strokeWidth="1.8" markerEnd="url(#eiaArrow)" />

      {/* Row 2 (Right -> Left) */}
      {row2.map((b, i) => (
        <g key={b.step}>
          <rect x={b.x} y={154} width={b.w} height={70} rx="8" fill={b.bg} stroke={b.border} strokeWidth="1.6" />
          <text x={b.x + b.w / 2} y={184} textAnchor="middle" fill={b.light ? '#FFFFFF' : '#1C1917'} fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            {b.step}
          </text>
          <text x={b.x + b.w / 2} y={203} textAnchor="middle" fill={b.light ? '#DCEBF2' : '#57534E'} fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
            {b.sub}
          </text>
          {i < row2.length - 1 && (
            <line x1={b.x} y1={189} x2={b.x - 24} y2={189} stroke="#1C1917" strokeWidth="1.8" markerEnd="url(#eiaArrow)" />
          )}
        </g>
      ))}

      {/* Category B2 exemption note */}
      <rect x="24" y="242" width="714" height="34" rx="6" fill="#FBF9F4" stroke="#D6CFC1" />
      <text x="381" y="263" textAnchor="middle" fill="#44403C" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
        Note: Category A → Central MoEFCC &amp; EAC  ·  Category B1 → State SEIAA &amp; SEAC (full EIA)  ·  Category B2 → Exempt from EIA &amp; public hearing
      </text>
    </svg>
  );
}
