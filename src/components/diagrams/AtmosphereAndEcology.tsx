export function AtmosphereLayersSvg() {
  return (
    <svg viewBox="0 0 760 400" className="w-full h-auto" role="img" aria-label="Vertical structure of Earth atmosphere">
      <defs>
        <linearGradient id="atmBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#14293D" />
          <stop offset="20%" stopColor="#1E4160" />
          <stop offset="45%" stopColor="#2F668C" />
          <stop offset="72%" stopColor="#6B9EBD" />
          <stop offset="100%" stopColor="#DCEBF2" />
        </linearGradient>
      </defs>

      {/* Main layer bands */}
      <rect x="78" y="24" width="654" height="328" rx="6" fill="url(#atmBg)" stroke="#CBD5E1" strokeWidth="1" />

      {/* Horizontal layer dividers */}
      <line x1="78" y1="78" x2="732" y2="78" stroke="#FFFFFF" strokeOpacity="0.45" strokeDasharray="5 4" />
      <line x1="78" y1="152" x2="732" y2="152" stroke="#FFFFFF" strokeOpacity="0.45" strokeDasharray="5 4" />
      <line x1="78" y1="214" x2="732" y2="214" stroke="#FFFFFF" strokeOpacity="0.45" strokeDasharray="5 4" />
      <line x1="78" y1="292" x2="732" y2="292" stroke="#1E3A4C" strokeOpacity="0.4" strokeDasharray="5 4" />

      {/* Ozone band highlight inside stratosphere */}
      <rect x="78" y="236" width="654" height="32" fill="#E8F5E9" fillOpacity="0.22" />
      <text x="530" y="256" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Ozone Layer (O₃ · 15–35 km)
      </text>

      {/* Temperature vertical curve (x mapped from -100°C to +100°C approx: x = 355 at 0°C) */}
      {/* Troposphere: +15°C (y=352) -> -56°C (y=292) */}
      {/* Stratopause: -56°C (y=292) -> 0°C (y=214) */}
      {/* Mesopause: 0°C (y=214) -> -90°C (y=152) */}
      {/* Thermosphere: -90°C (y=152) -> rapid rise right (y=46) */}
      <polyline
        points="398,352 252,292 252,276 372,214 372,202 184,152 184,142 455,66 490,34"
        fill="none"
        stroke="#F6B951"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Key curve markers */}
      <circle cx="398" cy="352" r="4" fill="#F6B951" stroke="#1C1917" strokeWidth="1" />
      <circle cx="252" cy="292" r="4" fill="#F6B951" stroke="#1C1917" strokeWidth="1" />
      <circle cx="372" cy="214" r="4" fill="#F6B951" stroke="#1C1917" strokeWidth="1" />
      <circle cx="184" cy="152" r="4" fill="#F6B951" stroke="#1C1917" strokeWidth="1" />
      <circle cx="455" cy="66" r="4" fill="#F6B951" stroke="#1C1917" strokeWidth="1" />

      {/* Altitude Axis (left) */}
      <line x1="78" y1="24" x2="78" y2="352" stroke="#1C1917" strokeWidth="1.4" />
      {[
        { y: 352, label: '0 km' },
        { y: 292, label: '12 km' },
        { y: 214, label: '50 km' },
        { y: 152, label: '85 km' },
        { y: 78, label: '500 km' },
        { y: 28, label: '10,000 km' },
      ].map((t) => (
        <g key={t.label}>
          <line x1="72" y1={t.y} x2="78" y2={t.y} stroke="#1C1917" strokeWidth="1.2" />
          <text x="68" y={t.y + 4} textAnchor="end" fill="#44403C" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
            {t.label}
          </text>
        </g>
      ))}

      {/* Temperature Axis (bottom) */}
      <line x1="78" y1="352" x2="520" y2="352" stroke="#1C1917" strokeWidth="1.4" />
      {[
        { x: 165, label: '−100°C' },
        { x: 268, label: '−50°C' },
        { x: 372, label: '0°C' },
        { x: 465, label: '+50°C' },
      ].map((t) => (
        <g key={t.label}>
          <line x1={t.x} y1="352" x2={t.x} y2="358" stroke="#1C1917" strokeWidth="1.2" />
          <text x={t.x} y="372" textAnchor="middle" fill="#44403C" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            {t.label}
          </text>
        </g>
      ))}
      <text x="345" y="391" textAnchor="middle" fill="#57534E" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Temperature Profile (not to linear altitude scale above 85 km)
      </text>

      {/* Layer Labels on Right */}
      <g fontFamily="Plus Jakarta Sans, sans-serif">
        <text x="96" y="48" fill="#FFFFFF" fontSize="13" fontWeight="700">Exosphere</text>
        <text x="96" y="64" fill="#CBD5E1" fontSize="10.5">H₂ &amp; He transition to outer space · Deep orbit satellites</text>

        <text x="96" y="106" fill="#FFFFFF" fontSize="13" fontWeight="700">Thermosphere / Ionosphere</text>
        <text x="96" y="122" fill="#E2E8F0" fontSize="10.5">Auroras · Radio wave reflection · ISS orbit</text>
        <text x="530" y="114" fill="#FDE68A" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">Temp: +500 to &gt;1500°C</text>

        <text x="96" y="177" fill="#FFFFFF" fontSize="13" fontWeight="700">Mesosphere</text>
        <text x="96" y="193" fill="#E2E8F0" fontSize="10.5">Coldest layer · Burns meteoroids · Noctilucent clouds</text>
        <text x="530" y="185" fill="#FDE68A" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">Min: ~ −90°C</text>

        <text x="96" y="236" fill="#FFFFFF" fontSize="13" fontWeight="700">Stratosphere</text>
        <text x="96" y="253" fill="#E2E8F0" fontSize="10.5">Absorbs UV radiation · Calm air for long-haul jets</text>

        <text x="96" y="317" fill="#1C1917" fontSize="13" fontWeight="700">Troposphere</text>
        <text x="96" y="334" fill="#334155" fontSize="10.5">~75% mass · Weather, rain, clouds &amp; biosphere</text>
        <text x="530" y="326" fill="#1E3A4C" fontSize="10.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">Lapse: −6.5°C / km</text>
      </g>

      {/* Pause labels */}
      <g fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fill="#1C1917">
        <rect x="642" y="283" width="84" height="17" rx="3" fill="#FFFFFF" fillOpacity="0.92" />
        <text x="684" y="295" textAnchor="middle">Tropopause</text>

        <rect x="642" y="205" width="84" height="17" rx="3" fill="#FFFFFF" fillOpacity="0.92" />
        <text x="684" y="217" textAnchor="middle">Stratopause</text>

        <rect x="642" y="143" width="84" height="17" rx="3" fill="#FFFFFF" fillOpacity="0.92" />
        <text x="684" y="155" textAnchor="middle">Mesopause</text>
      </g>

      {/* Legend note for curve */}
      <g>
        <line x1="560" y1="370" x2="584" y2="370" stroke="#F6B951" strokeWidth="3.2" strokeLinecap="round" />
        <text x="592" y="374" fill="#44403C" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          Temperature Curve
        </text>
      </g>
    </svg>
  );
}

export function NitrogenCycleSvg() {
  return (
    <svg viewBox="0 0 760 390" className="w-full h-auto" role="img" aria-label="Nitrogen cycle schematic diagram">
      <defs>
        <marker id="nArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1B4332" />
        </marker>
        <marker id="nArrowBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E4E6E" />
        </marker>
        <marker id="nArrowOchre" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#8C5319" />
        </marker>
      </defs>

      {/* Background zones */}
      <rect x="20" y="18" width="720" height="115" rx="8" fill="#EAF1F6" stroke="#CBD5E1" />
      <rect x="20" y="133" width="720" height="236" rx="8" fill="#F3EFE6" stroke="#D6CFC1" />
      <text x="36" y="38" fill="#1E4E6E" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">ATMOSPHERE</text>
      <text x="36" y="155" fill="#57534E" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">BIOSPHERE &amp; SOIL</text>

      {/* Atmospheric N2 reservoir */}
      <rect x="255" y="38" width="250" height="62" rx="8" fill="#1E4E6E" />
      <text x="380" y="65" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="700" fontFamily="Fraunces, Georgia, serif">
        Atmospheric N₂ (78%)
      </text>
      <text x="380" y="85" textAnchor="middle" fill="#DCEBF2" fontSize="11" fontFamily="IBM Plex Mono, monospace">
        Inert triple bond (N≡N)
      </text>

      {/* Nodes in Biosphere & Soil */}
      {/* Plants / Producers */}
      <rect x="44" y="190" width="166" height="66" rx="8" fill="#FFFFFF" stroke="#1B4332" strokeWidth="1.6" />
      <text x="127" y="216" textAnchor="middle" fill="#1B4332" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Plants &amp; Crops
      </text>
      <text x="127" y="234" textAnchor="middle" fill="#57534E" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
        Proteins, DNA, Chlorophyll
      </text>

      {/* Animals / Consumers */}
      <rect x="44" y="286" width="166" height="58" rx="8" fill="#FFFFFF" stroke="#8C5319" strokeWidth="1.5" />
      <text x="127" y="311" textAnchor="middle" fill="#8C5319" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Animals &amp; Waste
      </text>
      <text x="127" y="328" textAnchor="middle" fill="#57534E" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
        Organic N · Dead biomass
      </text>

      {/* Ammonia / Ammonium */}
      <rect x="285" y="274" width="176" height="68" rx="8" fill="#EBF2EE" stroke="#1B4332" strokeWidth="1.6" />
      <text x="373" y="302" textAnchor="middle" fill="#1B4332" fontSize="13.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        NH₃ / NH₄⁺
      </text>
      <text x="373" y="321" textAnchor="middle" fill="#334155" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
        Ammonia / Ammonium ions
      </text>

      {/* Nitrite / Nitrate */}
      <rect x="530" y="188" width="182" height="72" rx="8" fill="#FFFFFF" stroke="#1E4E6E" strokeWidth="1.6" />
      <text x="621" y="216" textAnchor="middle" fill="#1E4E6E" fontSize="13.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        NO₂⁻ → NO₃⁻
      </text>
      <text x="621" y="234" textAnchor="middle" fill="#334155" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
        Nitrite → Nitrate ions
      </text>
      <text x="621" y="249" textAnchor="middle" fill="#57534E" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
        Nitrosomonas · Nitrobacter
      </text>

      {/* Arrows */}
      {/* 1. Biological + Industrial Fixation: N2 -> NH4+ */}
      <path d="M 320 100 C 310 170, 325 220, 345 270" fill="none" stroke="#1B4332" strokeWidth="2" markerEnd="url(#nArrow)" />
      <rect x="235" y="158" width="150" height="44" rx="4" fill="#FBF9F4" stroke="#CBD5E1" />
      <text x="310" y="176" textAnchor="middle" fill="#1B4332" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">1. N₂ Fixation</text>
      <text x="310" y="191" textAnchor="middle" fill="#57534E" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Rhizobium · Azotobacter · Haber</text>

      {/* Atmospheric lightning fixation: N2 -> NO3- */}
      <path d="M 465 100 C 510 132, 540 156, 560 185" fill="none" stroke="#8C5319" strokeWidth="1.8" strokeDasharray="5 3" markerEnd="url(#nArrowOchre)" />
      <text x="546" y="122" fill="#8C5319" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Lightning</text>

      {/* 2. Nitrification: NH4+ -> NO3- */}
      <path d="M 462 306 C 535 306, 578 292, 598 263" fill="none" stroke="#1E4E6E" strokeWidth="2" markerEnd="url(#nArrowBlue)" />
      <text x="545" y="319" textAnchor="middle" fill="#1E4E6E" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">2. Nitrification</text>
      <text x="545" y="333" textAnchor="middle" fill="#57534E" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">(Aerobic oxidation)</text>

      {/* 3. Assimilation: NO3- -> Plants */}
      <path d="M 530 223 L 215 223" fill="none" stroke="#1B4332" strokeWidth="2" markerEnd="url(#nArrow)" />
      <rect x="330" y="209" width="142" height="24" rx="4" fill="#FBF9F4" stroke="#CBD5E1" />
      <text x="401" y="225" textAnchor="middle" fill="#1B4332" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">3. Assimilation (NO₃⁻)</text>

      {/* Plants -> Animals */}
      <path d="M 127 256 L 127 282" fill="none" stroke="#8C5319" strokeWidth="2" markerEnd="url(#nArrowOchre)" />
      <text x="135" y="273" fill="#8C5319" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Feeding</text>

      {/* 4. Ammonification: Animals/Waste -> NH4+ */}
      <path d="M 210 315 L 281 315" fill="none" stroke="#8C5319" strokeWidth="2" markerEnd="url(#nArrowOchre)" />
      <text x="246" y="346" textAnchor="middle" fill="#8C5319" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">4. Ammonification</text>
      <text x="246" y="358" textAnchor="middle" fill="#57534E" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">Decomposers &amp; Fungi</text>

      {/* 5. Denitrification: NO3- -> Atmospheric N2 */}
      <path d="M 650 188 C 668 118, 608 70, 509 68" fill="none" stroke="#1E4E6E" strokeWidth="2.2" markerEnd="url(#nArrowBlue)" />
      <rect x="572" y="54" width="148" height="44" rx="4" fill="#FFFFFF" stroke="#1E4E6E" />
      <text x="646" y="72" textAnchor="middle" fill="#1E4E6E" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">5. Denitrification</text>
      <text x="646" y="87" textAnchor="middle" fill="#57534E" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Pseudomonas (anaerobic)</text>
    </svg>
  );
}

export function EnergyFlowSvg() {
  const levels = [
    { x: 140, w: 120, title: 'Producers', sub: 'Green Plants', energy: '10,000 kcal', fill: '#1B4332', text: '#FFFFFF', heatLabel: '90% Heat' },
    { x: 295, w: 120, title: 'Primary', sub: 'Herbivores', energy: '1,000 kcal', fill: '#2D6A4F', text: '#FFFFFF', heatLabel: '90% Heat' },
    { x: 450, w: 120, title: 'Secondary', sub: 'Small Carnivores', energy: '100 kcal', fill: '#40916C', text: '#FFFFFF', heatLabel: '90% Heat' },
    { x: 605, w: 120, title: 'Tertiary', sub: 'Top Predators', energy: '10 kcal', fill: '#74C69D', text: '#1C1917', heatLabel: '90% Heat' },
  ];

  return (
    <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label="Unidirectional energy flow and Lindeman 10 percent law diagram">
      <defs>
        <marker id="eArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1C1917" />
        </marker>
        <marker id="heatArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#B45309" />
        </marker>
      </defs>

      {/* Sun node */}
      <circle cx="62" cy="140" r="38" fill="#F59E0B" fillOpacity="0.2" stroke="#B45309" strokeWidth="1.8" />
      <circle cx="62" cy="140" r="24" fill="#D97706" />
      <text x="62" y="138" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">SOLAR</text>
      <text x="62" y="151" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">ENERGY</text>
      <line x1="100" y1="140" x2="136" y2="140" stroke="#1C1917" strokeWidth="2" markerEnd="url(#eArrow)" />

      {/* Heat Sink Bar Top */}
      <rect x="135" y="20" width="595" height="32" rx="6" fill="#F7EFE4" stroke="#D6B58B" />
      <text x="432" y="40" textAnchor="middle" fill="#8C5319" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Lost Metabolic Heat (Respiration &amp; Entropy — 2nd Law of Thermodynamics)
      </text>

      {/* Trophic Boxes */}
      {levels.map((lv, i) => (
        <g key={lv.title}>
          <rect x={lv.x} y={102} width={lv.w} height={76} rx="8" fill={lv.fill} stroke="#1B4332" strokeWidth="1" />
          <text x={lv.x + lv.w / 2} y={128} textAnchor="middle" fill={lv.text} fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            {lv.title}
          </text>
          <text x={lv.x + lv.w / 2} y={145} textAnchor="middle" fill={lv.text} fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" opacity="0.9">
            {lv.sub}
          </text>
          <text x={lv.x + lv.w / 2} y={166} textAnchor="middle" fill={lv.text} fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            {lv.energy}
          </text>

          {/* Upward heat arrow */}
          <line x1={lv.x + lv.w / 2} y1={102} x2={lv.x + lv.w / 2} y2={56} stroke="#B45309" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#heatArrow)" />
          <text x={lv.x + lv.w / 2 + 6} y={82} fill="#8C5319" fontSize="9.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            {lv.heatLabel}
          </text>

          {/* Forward 10% transfer arrow */}
          {i < levels.length - 1 && (
            <>
              <line x1={lv.x + lv.w} y1={140} x2={lv.x + lv.w + 31} y2={140} stroke="#1C1917" strokeWidth="2" markerEnd="url(#eArrow)" />
              <text x={lv.x + lv.w + 17} y={131} textAnchor="middle" fill="#1B4332" fontSize="10" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                10%
              </text>
            </>
          )}

          {/* Downward detritus arrow */}
          <line x1={lv.x + lv.w / 2} y1={178} x2={lv.x + lv.w / 2} y2={224} stroke="#57534E" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#eArrow)" />
        </g>
      ))}

      {/* Decomposers bar bottom */}
      <rect x="140" y="228" width="585" height="44" rx="8" fill="#F3EFE6" stroke="#C7BEB0" />
      <text x="432" y="248" textAnchor="middle" fill="#1C1917" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Decomposers &amp; Detritivores (Bacteria, Fungi, Earthworms)
      </text>
      <text x="432" y="264" textAnchor="middle" fill="#57534E" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
        Dead organic matter decomposed · Remaining chemical energy dissipated as heat (never recycled)
      </text>
    </svg>
  );
}

export function EcologicalSuccessionSvg() {
  const stages = [
    { x: 24, w: 108, num: '1', title: 'Nudation', sub: 'Bare rock / lava', h: 10, color: '#A8A29E' },
    { x: 146, w: 108, num: '2', title: 'Pioneer', sub: 'Lichens & mosses', h: 28, color: '#84A98C' },
    { x: 268, w: 108, num: '3', title: 'Herbs & Grass', sub: 'Annual weeds', h: 52, color: '#52796F' },
    { x: 390, w: 108, num: '4', title: 'Perennial', sub: 'Tall grasses', h: 80, color: '#40916C' },
    { x: 512, w: 108, num: '5', title: 'Shrub Stage', sub: 'Bushes & saplings', h: 118, color: '#2D6A4F' },
    { x: 634, w: 108, num: '6', title: 'Climax Forest', sub: 'Mature trees', h: 162, color: '#1B4332' },
  ];

  return (
    <svg viewBox="0 0 766 290" className="w-full h-auto" role="img" aria-label="Stages of ecological succession from bare rock to climax forest">
      <defs>
        <marker id="sArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1B4332" />
        </marker>
      </defs>

      {/* Soil depth wedge deepening left to right */}
      <polygon points="24,205 742,205 742,238 24,212" fill="#8C6D46" fillOpacity="0.32" stroke="#8C6D46" strokeOpacity="0.5" />
      <text x="640" y="227" fill="#573E1E" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Deepening Soil &amp; Humus Layer →
      </text>

      {/* Ground line */}
      <line x1="20" y1="205" x2="746" y2="205" stroke="#57534E" strokeWidth="1.4" />

      {/* Vegetation silhouettes & labels */}
      {stages.map((st, i) => {
        const cx = st.x + st.w / 2;
        return (
          <g key={st.title}>
            {/* Stylized ecological silhouette */}
            {i === 0 && (
              <polygon points={`${st.x + 18},205 ${cx - 8},188 ${cx + 22},192 ${st.x + 92},205`} fill={st.color} />
            )}
            {i === 1 && (
              <>
                <ellipse cx={cx - 18} cy={199} rx="14" ry="6" fill={st.color} />
                <ellipse cx={cx + 12} cy={196} rx="18" ry="9" fill="#52796F" />
              </>
            )}
            {i === 2 && (
              <>
                <path d={`M ${cx - 22} 205 Q ${cx - 28} 170 ${cx - 14} 158`} stroke={st.color} strokeWidth="2.5" fill="none" />
                <path d={`M ${cx} 205 Q ${cx + 2} 162 ${cx} 148`} stroke={st.color} strokeWidth="2.8" fill="none" />
                <path d={`M ${cx + 20} 205 Q ${cx + 26} 172 ${cx + 15} 160`} stroke={st.color} strokeWidth="2.5" fill="none" />
              </>
            )}
            {i === 3 && (
              <>
                <rect x={cx - 22} y={145} width="44" height="60" rx="22" fill={st.color} fillOpacity="0.88" />
                <circle cx={cx - 16} cy={175} r="18" fill="#52B788" fillOpacity="0.7" />
                <circle cx={cx + 18} cy={172} r="19" fill="#2D6A4F" fillOpacity="0.85" />
              </>
            )}
            {i === 4 && (
              <>
                <rect x={cx - 4} y={140} width="8" height="65" fill="#6D4C41" />
                <circle cx={cx} cy={126} r="28" fill={st.color} />
                <circle cx={cx - 24} cy={156} r="22" fill="#40916C" />
                <circle cx={cx + 24} cy={158} r="21" fill="#2D6A4F" />
              </>
            )}
            {i === 5 && (
              <>
                <rect x={cx - 28} y={120} width="10" height="85" fill="#5C4033" />
                <circle cx={cx - 23} cy={92} r="36" fill="#2D6A4F" />
                <rect x={cx + 8} y={96} width="13" height="109" fill="#4A3327" />
                <circle cx={cx + 14} cy={66} r="44" fill={st.color} />
              </>
            )}

            {/* Stage card footer */}
            <rect x={st.x} y={246} width={st.w} height="36" rx="5" fill="#FFFFFF" stroke="#D6CFC1" />
            <text x={cx} y={261} textAnchor="middle" fill="#1B4332" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              {st.num}. {st.title}
            </text>
            <text x={cx} y={274} textAnchor="middle" fill="#57534E" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">
              {st.sub}
            </text>

            {/* Arrow between stage boxes */}
            {i < stages.length - 1 && (
              <line x1={st.x + st.w + 1} y1={264} x2={st.x + st.w + 12} y2={264} stroke="#1B4332" strokeWidth="1.5" markerEnd="url(#sArrow)" />
            )}
          </g>
        );
      })}

      {/* Trend indicator arrow */}
      <line x1="28" y1="26" x2="540" y2="26" stroke="#1B4332" strokeWidth="1.6" markerEnd="url(#sArrow)" />
      <text x="30" y="18" fill="#1B4332" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Time (100s–1,000s of years primary) · Biomass ↑ · Biodiversity ↑ · Stability ↑ · P/R → 1
      </text>
    </svg>
  );
}
