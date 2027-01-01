import type { Assignment } from '../types/solutions';

export const assignment2: Assignment = {
  id: 2,
  title: 'Assignment 2',
  shortTitle: 'Assignment 2',
  topic: 'Water Pollution, Water Treatment and Air Pollution Control',
  academicYear: '2026',
  sourcePdf: '/assets/aistudio/IES_CHM_2041_Assignment_2_12_th_Oct_2026_7152c307.pdf',
  questions: [
    {
      id: 'a2-q1',
      assignmentId: 2,
      number: 1,
      concept: 'Biomagnification',
      subConcepts: [
        { label: '(a)', concept: 'Lipophilic Persistence & Trophic Amplification' },
        { label: '(b)', concept: 'DDT Aquatic Food Chain Example & Eggshell Thinning' },
      ],
      question: 'Describe biomagnification and provide an appropriate example with schematic diagram.',
      cos: ['CO2'],
      learningLevels: ['L1', 'L2'],
      hasDiagram: true,
      summary:
        'Biomagnification is the progressive increase in concentration of persistent, fat-soluble toxins at successively higher trophic levels of a food chain, classically exemplified by DDT in aquatic ecosystems.',
      twoMarkAnswer: {
        text: 'Biomagnification is the progressive increase in concentration of persistent, fat-soluble, non-biodegradable toxins at successively higher trophic levels of a food chain.',
        points: [
          'Example (DDT in aquatic chain): Water (0.003 ppb) → Phytoplankton (0.025 ppm) → Zooplankton (0.04 ppm) → Small fish (0.5 ppm) → Large fish (2 ppm) → Osprey/Eagle (25 ppm).',
          'Impact: Causes eggshell thinning and reproductive failure in birds of prey.',
        ],
      },
      blocks: [
        {
          type: 'heading',
          text: 'Definition',
        },
        {
          type: 'paragraph',
          text: 'Biomagnification (also called biological magnification or bioamplification) is the process by which the concentration of certain non-biodegradable, persistent toxic substances increases progressively at each successive trophic level as they pass up a food chain. It differs from bioaccumulation, which refers to the buildup of a toxin within a single organism over its lifetime.',
        },
        {
          type: 'heading',
          text: 'Conditions Required for Biomagnification',
        },
        {
          type: 'list',
          items: [
            { label: 'Persistence', text: 'The pollutant resists chemical, microbial, and physical breakdown in the environment (long half-life).' },
            { label: 'Lipophilicity (Fat-Solubility)', text: 'Dissolves readily in lipids/fatty tissues rather than water, so it is stored instead of being excreted in urine.' },
            { label: 'Biological Mobility', text: 'Taken up readily by primary producers or filter-feeders from water/soil and passed efficiently to predators.' },
          ],
        },
        {
          type: 'diagram',
          id: 'biomagnification',
          figureLabel: 'Fig. 2.1',
          caption: 'Biomagnification of DDT across trophic levels in an aquatic food chain, showing concentration amplification from water (~0.003 ppb) to top avian predators (~25 ppm).',
        },
        {
          type: 'heading',
          text: 'Classic Example: DDT in an Aquatic Food Chain',
        },
        {
          type: 'paragraph',
          text: 'When the persistent organochlorine pesticide DDT (dichlorodiphenyltrichloroethane) enters a water body through agricultural runoff, its ambient concentration in water may be extremely low (~0.003 ppb). Phytoplankton absorb DDT into their lipids; zooplankton eat thousands of phytoplankton, accumulating ~0.04 ppm; small fish feed on many zooplankton (~0.5 ppm); large predatory fish reach ~2 ppm; and fish-eating birds of prey (ospreys, eagles, pelicans) accumulate ~25 ppm—an amplification factor of several million times relative to water.',
        },
        {
          type: 'paragraph',
          text: 'In birds of prey, high DDT levels inhibit calcium metabolism (carbonic anhydrase), causing thin, fragile eggshells that break during incubation and sharply declining bird populations. Other prominent biomagnifying pollutants include methylmercury (causing Minamata disease in Japan during the 1950s), polychlorinated biphenyls (PCBs), dioxins, and dieldrin.',
        },
        {
          type: 'heading',
          text: 'Global Impacts & Regulatory Control',
        },
        {
          type: 'paragraph',
          text: 'Widespread ecological evidence of biomagnification—most famously documented in Rachel Carson’s Silent Spring (1962)—prompted strict international controls culminating in the Stockholm Convention on Persistent Organic Pollutants (2001). Most countries banned agricultural DDT use, leading to dramatic recoveries of bald eagle, osprey, and peregrine falcon populations, while the Minamata Convention on Mercury (2013) restricts anthropogenic mercury releases to protect fisheries and human neurological health.',
        },
      ],
      keyTakeaways: [
        'Bioaccumulation = buildup inside ONE organism; Biomagnification = amplification ACROSS trophic levels.',
        'Requires persistence, fat solubility, and poor excretion.',
        'DDT amplification reaches millions-fold in apex birds, causing eggshell thinning.',
      ],
    },
    {
      id: 'a2-q2',
      assignmentId: 2,
      number: 2,
      concept: 'Eutrophication',
      subConcepts: [
        { label: '(a)', concept: 'Nutrient Enrichment (NO₃⁻/PO₄³⁻) & Algal Bloom' },
        { label: '(b)', concept: 'Causes (Runoff/Sewage) & Consequences (Hypoxia, Fish Kills)' },
      ],
      question: 'What eutrophication, discuss its major causes and consequences with a suitable diagram.',
      cos: ['CO2'],
      learningLevels: ['L1', 'L2'],
      hasDiagram: true,
      summary:
        'Eutrophication is the excessive enrichment of water bodies with nutrients (especially nitrogen and phosphorus), triggering algal blooms, oxygen depletion (hypoxia), and aquatic ecosystem collapse.',
      twoMarkAnswer: {
        text: 'Eutrophication is excessive enrichment of a water body with nitrates (NO₃⁻) and phosphates (PO₄³⁻), triggering explosive algal blooms.',
        points: [
          'Causes: Agricultural fertilizer runoff, untreated domestic sewage, phosphate detergents, and industrial effluents.',
          'Consequences: Surface algae block sunlight → submerged plants die → aerobic bacteria decompose dead algae consuming dissolved O₂ (hypoxia) → massive fish kills, foul H₂S odour, and algal toxins.',
        ],
      },
      blocks: [
        {
          type: 'heading',
          text: 'Definition',
        },
        {
          type: 'paragraph',
          text: 'Eutrophication is the process of excessive nutrient enrichment—primarily nitrates (NO₃⁻) and phosphates (PO₄³⁻)—in a lake, pond, estuary, or slow-moving river, resulting in explosive growth of algae and aquatic plants (algal bloom). While natural eutrophication occurs slowly over centuries as a lake ages, cultural (anthropogenic) eutrophication accelerates this cycle into a few years or decades.',
        },
        {
          type: 'diagram',
          id: 'eutrophication',
          figureLabel: 'Fig. 2.2',
          caption: 'Stepwise mechanism of cultural eutrophication from nutrient loading and surface algal bloom to bacterial decomposition and hypoxic fish kills.',
        },
        {
          type: 'heading',
          text: 'Major Causes',
        },
        {
          type: 'list',
          items: [
            { label: 'Agricultural Runoff', text: 'Excessive use of nitrogenous and phosphatic fertilizers washed into surface waters during rainfall and irrigation.' },
            { label: 'Untreated Domestic Sewage', text: 'Municipal wastewater carrying human excreta and phosphate-based synthetic detergents.' },
            { label: 'Industrial Discharges', text: 'Effluents from fertilizer plants, food-processing units, tanneries, and aquaculture ponds.' },
            { label: 'Livestock & Soil Erosion', text: 'Animal manure runoff from intensive dairy/poultry farms and nutrient-rich sediment carried from deforested catchments.' },
          ],
        },
        {
          type: 'heading',
          text: 'Major Consequences',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            { label: 'Algal Blooms & Reduced Light Penetration', text: 'Dense mats of algae and cyanobacteria cover the surface, blocking sunlight from reaching submerged macrophytes and halting their photosynthesis.' },
            { label: 'Dissolved Oxygen Depletion (Hypoxia/Anoxia)', text: 'When short-lived algae die and sink, aerobic decomposer bacteria rapidly multiply and consume dissolved oxygen (high BOD), dropping DO below critical survival thresholds (<4 mg/L).' },
            { label: 'Massive Fish Kills & Loss of Biodiversity', text: 'Sensitive fish, shellfish, and benthic invertebrates suffocate, shifting the water body toward low-diversity, pollution-tolerant organisms.' },
            { label: 'Foul Odour & Toxin Production', text: 'Anaerobic decomposition produces H₂S, CH₄, and NH₃; cyanobacteria (e.g., Microcystis) release hepatotoxins and neurotoxins harmful to livestock and humans.' },
            { label: 'Water Treatment & Aesthetic Loss', text: 'Filters clog rapidly, taste-and-odour issues spike, recreational value drops, and progressive siltation converts lakes into shallow marshes.' },
          ],
        },
        {
          type: 'heading',
          text: 'Trophic States & Control Measures',
        },
        {
          type: 'paragraph',
          text: 'Limnologists classify freshwater bodies along a trophic spectrum from oligotrophic (nutrient-poor, clear, high DO), through mesotrophic, to eutrophic (nutrient-rich, turbid, prone to hypoxia) and hypertrophic. Famous Indian examples experiencing severe cultural eutrophication include Bellandur and Ulsoor lakes (Bengaluru), Hussain Sagar (Hyderabad), and Dal Lake (Srinagar). Effective remediation combines tertiary nutrient removal (biological nitrogen/phosphorus removal) in sewage treatment plants, bans on phosphate detergents, riparian vegetative buffer strips along farmland, controlled fertilizer dosing, and periodic mechanical harvesting of excess biomass.',
        },
      ],
      keyTakeaways: [
        'Primary limiting nutrients: Phosphorus (freshwater) and Nitrogen (estuarine/marine).',
        'Chain: Nutrient spike → Algal bloom → Sunlight blocked → Decomposition → DO drop → Fish kill.',
      ],
    },
    {
      id: 'a2-q3',
      assignmentId: 2,
      number: 3,
      concept: 'Activated Sludge Process (ASP)',
      subConcepts: [
        { label: '(a)', concept: 'Aeration Tank & Aerobic Biological Oxidation (MLSS)' },
        { label: '(b)', concept: 'Secondary Clarifier, RAS Recycle & WAS Removal' },
      ],
      question: 'Write the working principle of activated sludge process with a schematic diagram.',
      cos: ['CO2'],
      learningLevels: ['L3'],
      hasDiagram: true,
      summary:
        'The Activated Sludge Process (ASP) is a suspended-growth aerobic biological wastewater treatment method that uses flocculated microbial biomass (MLSS) to oxidize biodegradable organic matter into CO₂, water, and settleable cell mass.',
      twoMarkAnswer: {
        text: 'ASP is a suspended-growth aerobic biological wastewater treatment process achieving 85–95% BOD and TSS removal.',
        points: [
          'Aeration Tank: Primary effluent mixes with active microbial flocs (MLSS) under continuous air supply (DO ≥ 2 mg/L); bacteria oxidize organic BOD into CO₂, H₂O, and new cell mass.',
          'Secondary Clarifier: Heavy flocs settle by gravity, yielding clear treated effluent.',
          'RAS & WAS: Part of settled sludge is recycled (RAS) to maintain microbes; excess is removed (WAS) for disposal.',
        ],
      },
      blocks: [
        {
          type: 'paragraph',
          text: 'The Activated Sludge Process (ASP) is the most widely used secondary (biological) wastewater treatment technology for municipal sewage and biodegradable industrial effluents. It is a suspended-growth aerobic process in which a dense, active culture of microorganisms—termed “activated sludge”—is kept in suspension with wastewater and dissolved oxygen to break down organic pollutants (BOD).',
        },
        {
          type: 'diagram',
          id: 'activated-sludge',
          figureLabel: 'Fig. 2.3',
          caption: 'Process flow diagram of a conventional Activated Sludge Process (ASP) showing aeration tank, secondary clarifier, Return Activated Sludge (RAS), and Waste Activated Sludge (WAS).',
        },
        {
          type: 'heading',
          text: 'Working Principle & Core Units',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            {
              label: 'Aeration Tank (Biological Reactor)',
              text: 'Primary-treated wastewater (influent) is mixed with a controlled return stream of active biological sludge (MLSS — Mixed Liquor Suspended Solids, typically 2,000–4,000 mg/L). Air or pure oxygen is supplied continuously via diffused aerators or mechanical surface agitators to maintain dissolved oxygen ≥ 2 mg/L and keep microbial flocs suspended during a hydraulic retention time (HRT) of 4–8 hours.',
            },
            {
              label: 'Biochemical Oxidation',
              text: 'Aerobic heterotrophic bacteria, protozoa, and rotifers metabolize soluble and colloidal organic matter (BOD), converting it into CO₂, H₂O, NH₃ (or NO₃⁻), and new cellular biomass. Microbes secrete sticky extracellular polymers enabling them to aggregate into dense biological flocs.',
            },
            {
              label: 'Secondary Clarifier (Final Sedimentation Tank)',
              text: 'Mixed liquor exits the aeration tank into a quiescent settling tank where the heavier biological flocs settle by gravity, leaving clear, low-BOD treated effluent to overflow over the weir (achieving ~85–95% BOD and TSS removal).',
            },
            {
              label: 'Return Activated Sludge (RAS)',
              text: 'A major fraction (typically 25–100% of influent flow) of the settled active sludge is recycled continuously back to the inlet of the aeration tank to maintain a high microbial population and optimal Food-to-Microorganism (F/M) ratio.',
            },
            {
              label: 'Waste Activated Sludge (WAS)',
              text: 'Because microbial growth continuously produces excess biomass, a small portion of settled sludge is wasted daily to sludge thickeners/digesters to maintain steady Solids Retention Time (SRT / sludge age, typically 5–15 days).',
            },
          ],
        },
        {
          type: 'equations',
          title: 'Overall Biochemical Reaction',
          items: [
            {
              label: 'Organic oxidation',
              equation: 'Organic Matter (BOD) + O₂ + Nutrients  →  CO₂ + H₂O + NH₃ + New Biomass (C₅H₇NO₂) + Energy',
              note: 'Aerobic microbes',
            },
          ],
        },
        {
          type: 'heading',
          text: 'Process Variants, Advantages & Limitations',
        },
        {
          type: 'paragraph',
          text: 'Developed in Manchester, England in 1914 by Ardern and Lockett, ASP has evolved into several engineering variants: Extended Aeration (long SRT, low excess sludge, ideal for small townships), Step Aeration (distributed feed to equalize oxygen demand), Oxidation Ditches (continuous racetrack channels), and Sequential Batch Reactors (SBR, combining aeration and settling in one cyclic basin). Key advantages include high effluent quality, compact footprint, and minimal odour; limitations include substantial electricity demand for aeration, sensitivity to toxic shock loads, and occasional sludge bulking caused by filamentous bacteria.',
        },
      ],
      keyTakeaways: [
        'Suspended-growth aerobic process achieving 85–95% BOD and TSS reduction.',
        'RAS maintains microbial population (MLSS); WAS prevents sludge buildup.',
        'Requires continuous aeration (DO ≥ 2 mg/L) and controlled F/M ratio.',
      ],
    },
    {
      id: 'a2-q4',
      assignmentId: 2,
      number: 4,
      concept: 'Coagulation & Flocculation',
      subConcepts: [
        { label: '(a)', concept: 'Definitions: Flash-Mix Coagulation vs. Slow-Mix Flocculation' },
        { label: '(b)', concept: 'Zeta Potential, Double-Layer Compression & Sweep Floc' },
      ],
      question: 'Define coagulation and flocculation; write principle of colloidal particle removal from wastewater.',
      cos: ['CO2'],
      learningLevels: ['L3'],
      hasDiagram: true,
      summary:
        'Coagulation chemically destabilizes negatively charged colloids via rapid mixing, and flocculation gently aggregates destabilized microflocs into large settleable macroflocs.',
      twoMarkAnswer: {
        text: 'Coagulation (rapid flash mix with Al³⁺/Fe³⁺) neutralizes negative colloidal charge (zeta potential), and flocculation (slow gentle mix) aggregates microflocs into settleable Al(OH)₃ macroflocs.',
        points: [
          'Coagulation: Chemical addition (e.g., alum, FeCl₃) under rapid flash mixing (30–60 s) to destabilize negatively charged colloids.',
          'Flocculation: Gentle slow mixing (20–40 min) so destabilized microflocs collide and form heavy, settleable macroflocs.',
          'Principle: Colloids repel due to negative zeta potential. Trivalent ions (Al³⁺/Fe³⁺) compress the electrical double layer, neutralize charge, and form insoluble Al(OH)₃ sweep floc that traps colloids.',
        ],
        equation: 'Al₂(SO₄)₃·18H₂O + 3Ca(HCO₃)₂ → 2Al(OH)₃↓ + 3CaSO₄ + 6CO₂↑ + 18H₂O',
      },
      blocks: [
        {
          type: 'diagram',
          id: 'coagulation-flocculation',
          figureLabel: 'Fig. 2.4',
          caption: 'Three-stage removal of negatively charged colloids via flash-mix coagulation (Al³⁺ charge neutralization) and slow-mix flocculation (Al(OH)₃ sweep floc).',
        },
        {
          type: 'heading',
          text: 'Definitions',
        },
        {
          type: 'list',
          items: [
            {
              label: 'Coagulation',
              text: 'The rapid chemical process of adding coagulant chemicals (e.g., alum Al₂(SO₄)₃·18H₂O, ferric chloride FeCl₃, polyaluminium chloride) under high-intensity flash mixing (30–60 s) to neutralize the surface electrical charge of colloidal particles so they no longer repel one another.',
            },
            {
              label: 'Flocculation',
              text: 'The gentle physical mixing stage (20–40 min) following coagulation that promotes collisions between destabilized microflocs (often aided by polymeric flocculants), allowing them to coalesce into larger, denser, settleable macroflocs that can be removed by sedimentation or filtration.',
            },
          ],
        },
        {
          type: 'heading',
          text: 'Principle of Colloidal Particle Removal',
        },
        {
          type: 'paragraph',
          text: 'Colloidal particles (0.001–1 μm) remain stably suspended in water indefinitely because they are too light for gravity settling and carry a net negative surface charge. This creates an Electrical Double Layer around each particle, generating a repulsive electrostatic potential measured as the Zeta Potential (typically −15 to −40 mV) that prevents collisions and aggregation.',
        },
        {
          type: 'paragraph',
          text: 'Coagulation overcomes this repulsion through four principal mechanisms:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            {
              label: 'Double-Layer Compression',
              text: 'Adding trivalent counter-ions (Al³⁺, Fe³⁺) increases ionic strength in the water, shrinking the diffuse electrical double layer so attractive van der Waals forces dominate at close range.',
            },
            {
              label: 'Charge Neutralization (Adsorption)',
              text: 'Positively charged hydrolysed metal complexes adsorb onto negatively charged colloids, driving zeta potential toward zero (isoelectric point) and eliminating electrostatic repulsion.',
            },
            {
              label: 'Sweep Flocculation (Enmeshment)',
              text: 'At optimal pH (e.g., 6.0–7.5 for alum), amorphous insoluble aluminium hydroxide [Al(OH)₃] precipitates as a gelatinous net that physically traps and sweeps down colloidal particles as it settles.',
            },
            {
              label: 'Inter-Particle Bridging',
              text: 'Long-chain high-molecular-weight polymers (synthetic or natural flocculants) adsorb onto multiple colloids simultaneously, mechanically tethering them into tough, fast-settling flocs.',
            },
          ],
        },
        {
          type: 'equations',
          title: 'Alum Coagulation Chemistry (Requires Natural or Added Alkalinity)',
          items: [
            {
              equation: 'Al₂(SO₄)₃·18H₂O + 3Ca(HCO₃)₂  →  2Al(OH)₃↓ + 3CaSO₄ + 6CO₂↑ + 18H₂O',
              note: 'Gelatinous Al(OH)₃ precipitate forms sweep floc',
            },
          ],
        },
        {
          type: 'table',
          caption: 'Table 2.1 — Key operational differences between coagulation and flocculation',
          headers: ['Feature', 'Coagulation', 'Flocculation'],
          rows: [
            ['Nature', 'Chemical destabilization', 'Physical aggregation'],
            ['Mixing Intensity', 'Rapid flash mix (high G: 600–1000 s⁻¹)', 'Slow gentle paddle mix (low G: 20–80 s⁻¹)'],
            ['Detention Time', '30 – 60 seconds', '20 – 40 minutes'],
            ['Purpose', 'Reduce zeta potential near 0 mV', 'Grow microflocs into heavy settleable macroflocs'],
          ],
        },
        {
          type: 'heading',
          text: 'Optimum Dosage & Engineering Control (Jar Test)',
        },
        {
          type: 'paragraph',
          text: 'Because excessive coagulant overdosing can reverse colloidal charge (restabilization) and waste chemicals, water treatment plants determine the optimal coagulant dose and pH experimentally using a six-beaker laboratory Jar Test. Increasing doses of alum or ferric chloride are rapidly mixed, gently flocculated, and allowed to settle; the lowest dose producing minimal residual turbidity and compact flocs is scaled up to full plant operation. Modern plants frequently substitute alum with polyaluminium chloride (PAC), which performs across wider pH bands and generates less chemical sludge.',
        },
      ],
      keyTakeaways: [
        'Colloids stay suspended due to negative surface charge (high negative zeta potential).',
        'Coagulation = fast mix + charge neutralization; Flocculation = slow mix + macrofloc growth.',
        'Optimum coagulant dose is determined experimentally by the Jar Test.',
      ],
    },
    {
      id: 'a2-q5',
      assignmentId: 2,
      number: 5,
      concept: 'Sedimentation Tank (Plain Settling)',
      subConcepts: [
        { label: '(a)', concept: 'Four Tank Zones (Inlet, Settling, Sludge, Outlet)' },
        { label: '(b)', concept: 'Stokes’ Law Settling Velocity & Surface Overflow Rate' },
      ],
      question: 'Write the working principle of sedimentation tank to remove sand and silt with a suitable diagram.',
      cos: ['CO2'],
      learningLevels: ['L3'],
      hasDiagram: true,
      summary:
        'A horizontal-flow sedimentation tank lowers flow velocity so discrete inorganic particles (sand, silt) with specific gravity > 1 settle by gravity according to Stokes’ Law before reaching the outlet weir.',
      twoMarkAnswer: {
        text: 'A sedimentation tank reduces water velocity so discrete inorganic particles (sand, silt; Gs > 1) settle by gravity before reaching the outlet weir.',
        points: [
          'Four zones: Inlet (distributes flow), Settling (quiescent zone), Sludge (collects settled solids), and Outlet (draws clear water).',
          'Design criterion: A particle is removed if its Stokes’ settling velocity (v_s) ≥ Surface Overflow Rate (v_0 = Q/A_s).',
        ],
        equation: 'v_s = [g (G_s − 1) d²] / (18ν)   ≥   v_0 = Q / (B × L)',
      },
      blocks: [
        {
          type: 'paragraph',
          text: 'A sedimentation tank (clarifier or settling basin) is a primary physical water treatment unit designed to remove settleable suspended solids such as sand, grit, and silt (discrete Type-I particles) solely by the action of gravity. By drastically enlarging the cross-sectional area relative to the inlet pipe, water flows very slowly and quiescently across the tank, enabling denser particles to settle to the bottom before the water exits.',
        },
        {
          type: 'diagram',
          id: 'sedimentation-tank',
          figureLabel: 'Fig. 2.5',
          caption: 'Longitudinal section of a rectangular horizontal-flow sedimentation tank showing its four functional zones and the resultant settling trajectory of a sand/silt particle.',
        },
        {
          type: 'heading',
          text: 'Four Functional Zones',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            { label: 'Inlet Zone', text: 'Equipped with perforated baffles or submerged ports that dissipate inlet kinetic energy and distribute incoming raw water uniformly across the tank width and depth.' },
            { label: 'Settling Zone', text: 'The main quiescent basin where laminar horizontal flow (vh) carries water slowly forward while gravity pulls particles vertically downward (vs). A particle is removed if it hits the sludge zone floor before reaching the outlet.' },
            { label: 'Sludge Zone', text: 'The sloped bottom region where settled sand, silt, and grit accumulate without resuspension, removed periodically or continuously via scrapers into a hopper for drainage.' },
            { label: 'Outlet Zone', text: 'Contains effluent launders/weirs positioned to collect clarified top water uniformly while minimizing upward exit currents that might draw settled particles back up.' },
          ],
        },
        {
          type: 'heading',
          text: 'Governing Principle (Stokes’ Law & Surface Overflow Rate)',
        },
        {
          type: 'equations',
          title: 'Terminal Settling Velocity & Design Condition',
          items: [
            {
              label: 'Stokes’ Law (Re < 1)',
              equation: 'v_s = [ g · (G_s − 1) · d² ] / (18 · ν)',
              note: 'g = 9.81 m/s², G_s = specific gravity (~2.65 for sand), d = particle diameter, ν = kinematic viscosity',
            },
            {
              label: 'Surface Overflow Rate (SOR)',
              equation: 'v_0 = Q / (B · L) = Q / A_s',
              note: 'Design criterion: a particle is 100% removed if v_s ≥ v_0',
            },
          ],
        },
        {
          type: 'paragraph',
          text: 'Typical horizontal flow velocities are kept below 0.3 m/min (for plain sedimentation of silt) to avoid scouring settled particles, with detention times of 2–6 hours. Note that removal efficiency depends primarily on the surface area (As = B × L) rather than the tank depth, which forms the theoretical basis of high-rate tube and lamella plate settlers.',
        },
        {
          type: 'heading',
          text: 'Types of Settling & Practical Limitations',
        },
        {
          type: 'paragraph',
          text: 'Environmental engineers recognize four settling regimes: Type I (discrete settling of non-interacting sand/grit particles), Type II (flocculent settling of coagulated particles that coalesce and accelerate), Type III (hindered or zone settling in concentrated sludge blankets), and Type IV (compression settling at the tank floor). Real-world clarifier performance is reduced by short-circuiting, density currents caused by temperature shifts, wind shear, and inlet turbulence, which are mitigated through properly designed baffles and long effluent weir lengths.',
        },
      ],
      keyTakeaways: [
        'Removes discrete particles (sand/silt) when settling velocity vs ≥ surface overflow rate Q/As.',
        'Four zones: Inlet, Settling, Sludge, and Outlet.',
        'Settling efficiency depends on surface area, not tank depth.',
      ],
    },
    {
      id: 'a2-q6',
      assignmentId: 2,
      number: 6,
      concept: 'WTP Chemical Dosage Calculation',
      subConcepts: [
        { label: '(i)', concept: 'Alum Coagulant Daily Mass Scaling' },
        { label: '(ii)', concept: 'Lime Alkalinity / pH-Control Dosage Scaling' },
        { label: '(iii)', concept: 'Chlorine Disinfection Dosage Scaling' },
      ],
      question:
        'Determine the daily requirement of water treatment chemicals in Kg for a water treatment plant (WTP) handling a flow rate of 500 m³/hour. Dosage requirement from jar test for 1 liter as: i) 5 ml of 25 gm/L alum solution ii) 3 ml of 10 gm/L lime solution iii) 4 ml of 5 gm/L chlorine solution.',
      cos: ['CO2'],
      learningLevels: ['L3', 'L4'],
      isNumerical: true,
      summary:
        'For a daily flow of 12,000 m³/day (1.2 × 10⁷ L/day), the plant requires 1,500 kg/day of alum, 360 kg/day of lime, and 240 kg/day of chlorine (2,100 kg/day total).',
      twoMarkAnswer: {
        text: 'Daily flow Q = 500 m³/h × 24 h × 1000 L/m³ = 1.2 × 10⁷ L/day.',
        points: [
          'i) Alum: (5/1000) × 25 g/L × 1.2×10⁷ L = 1,500,000 g/day = 1,500 kg/day.',
          'ii) Lime: (3/1000) × 10 g/L × 1.2×10⁷ L = 360,000 g/day = 360 kg/day.',
          'iii) Chlorine: (4/1000) × 5 g/L × 1.2×10⁷ L = 240,000 g/day = 240 kg/day.',
        ],
        result: 'Alum: 1,500 kg/day · Lime: 360 kg/day · Chlorine: 240 kg/day',
      },
      blocks: [
        {
          type: 'heading',
          text: 'Engineering Background & Purpose of Each Chemical',
        },
        {
          type: 'paragraph',
          text: 'Accurate chemical dosing translates laboratory Jar Test concentrations into daily bulk storage and feeding rates for municipal water treatment plants (WTPs). Alum (aluminium sulphate) serves as the primary coagulant to destabilize suspended colloids; lime (calcium hydroxide) supplies alkalinity and adjusts pH into the optimum coagulation window (6.0–7.5) while preventing corrosive soft water; and chlorine acts as the primary disinfectant (forming hypochlorous acid, HOCl) to inactivate waterborne pathogens and maintain a safe residual across the distribution network.',
        },
        {
          type: 'heading',
          text: 'Given Data',
        },
        {
          type: 'list',
          items: [
            { label: 'Plant Flow Rate (Q)', text: '500 m³/hour' },
            { label: 'Alum Dosage (per L water)', text: '5 mL of 25 g/L alum stock solution' },
            { label: 'Lime Dosage (per L water)', text: '3 mL of 10 g/L lime stock solution' },
            { label: 'Chlorine Dosage (per L water)', text: '4 mL of 5 g/L chlorine stock solution' },
          ],
        },
        {
          type: 'derivation',
          title: 'Step-by-Step Numerical Derivation',
          steps: [
            {
              step: '1. Compute total daily volume of water treated (in Liters/day)',
              formula: 'Q_day = 500 m³/h × 24 h/day = 12,000 m³/day\nQ_day = 12,000 × 1,000 L/day = 12,000,000 L/day  (1.2 × 10⁷ L/day)',
            },
            {
              step: '2. (i) Daily Alum Requirement',
              formula: 'Mass per liter = (5 mL / 1000 mL/L) × 25 g/L = 0.125 g/L  (125 mg/L)\nDaily Mass = 0.125 g/L × 12,000,000 L/day = 1,500,000 g/day',
              result: 'Alum = 1,500 kg/day',
            },
            {
              step: '3. (ii) Daily Lime Requirement',
              formula: 'Mass per liter = (3 mL / 1000 mL/L) × 10 g/L = 0.030 g/L  (30 mg/L)\nDaily Mass = 0.030 g/L × 12,000,000 L/day = 360,000 g/day',
              result: 'Lime = 360 kg/day',
            },
            {
              step: '4. (iii) Daily Chlorine Requirement',
              formula: 'Mass per liter = (4 mL / 1000 mL/L) × 5 g/L = 0.020 g/L  (20 mg/L)\nDaily Mass = 0.020 g/L × 12,000,000 L/day = 240,000 g/day',
              result: 'Chlorine = 240 kg/day',
            },
          ],
          answer: 'Alum: 1,500 kg/day  ·  Lime: 360 kg/day  ·  Chlorine: 240 kg/day  (Total: 2,100 kg/day)',
        },
        {
          type: 'calculator',
          id: 'wtp-dosage',
        },
      ],
      keyTakeaways: [
        'Always convert hourly m³/h flow to L/day first: multiply by 24 × 1000.',
        'Stock dosage formula: mg/L = (mL added per L) × (stock g/L).',
        'Verified daily requirements: 1,500 kg Alum, 360 kg Lime, 240 kg Chlorine.',
      ],
    },
    {
      id: 'a2-q7',
      assignmentId: 2,
      number: 7,
      concept: 'Air Quality Index (AQI)',
      subConcepts: [
        { label: '(a)', concept: 'Standardized Health-Risk Scale (0–500, 6 Categories)' },
        { label: '(b)', concept: 'CPCB 8-Pollutant Sub-Index Interpolation & Max Rule' },
      ],
      question: 'What is air quality index? Discuss its calculation criteria.',
      cos: ['CO3'],
      learningLevels: ['L2'],
      summary:
        'The Air Quality Index (AQI) translates complex ambient pollutant concentrations into a single colour-coded number (0–500). India’s CPCB National AQI evaluates 8 pollutants and reports the maximum sub-index.',
      twoMarkAnswer: {
        text: 'AQI is a single dimensionless number (0–500) summarizing ambient air quality and health risk across 6 categories (Good to Severe).',
        points: [
          'Tracks 8 pollutants (CPCB): PM₁₀, PM₂.₅, NO₂, SO₂, NH₃, Pb (24-hr avg) and CO, O₃ (8-hr avg).',
          'Criteria: Minimum 3 pollutants needed, including PM₂.₅ or PM₁₀; individual sub-indices are calculated by linear interpolation.',
          'Overall AQI = max(I₁, I₂, …, Iₙ) — the highest (worst) sub-index governs the reported value.',
        ],
      },
      blocks: [
        {
          type: 'heading',
          text: 'Definition',
        },
        {
          type: 'paragraph',
          text: 'The Air Quality Index (AQI) is a standardized, dimensionless numeric scale (typically 0 to 500) used by environmental agencies to communicate daily ambient air quality and associated public health risks in plain language (“One Number – One Colour – One Description”). Higher AQI values indicate poorer air quality and greater health hazard.',
        },
        {
          type: 'heading',
          text: 'Indian National AQI (CPCB) — Pollutants & Criteria',
        },
        {
          type: 'paragraph',
          text: 'Launched by the Central Pollution Control Board (CPCB) under the National Air Quality Monitoring Programme, the Indian AQI tracks eight criteria pollutants over defined averaging periods:',
        },
        {
          type: 'list',
          items: [
            { label: '24-hour Average', text: 'PM₁₀, PM₂.₅, NO₂, SO₂, NH₃, and Pb (Lead)' },
            { label: '8-hour Average', text: 'CO (Carbon Monoxide) and O₃ (Ground-level Ozone)' },
            { label: 'Minimum Data Criterion', text: 'Concentrations of at least 3 pollutants must be available, and at least one of them must be either PM₂.₅ or PM₁₀.' },
            { label: 'Sub-Index Calculation', text: 'A separate sub-index (Iₚ) is computed for each measured pollutant using linear segmented interpolation between health breakpoint concentrations.' },
            { label: 'Overall AQI Rule', text: 'The final reported AQI equals the highest (maximum) individual sub-index among all monitored pollutants—known as the “dominant pollutant” or worst-case principle.' },
          ],
        },
        {
          type: 'equations',
          title: 'Sub-Index Interpolation & Overall AQI Formula',
          items: [
            {
              label: 'Sub-Index',
              equation: 'I_p = [ (I_HI − I_LO) / (B_HI − B_LO) ] × (C_p − B_LO) + I_LO',
              note: 'C_p = measured concentration; B_HI, B_LO = breakpoint concentrations; I_HI, I_LO = corresponding AQI breakpoints',
            },
            {
              label: 'Overall AQI',
              equation: 'AQI = max( I₁, I₂, I₃, …, I_n )',
              note: 'Reported alongside the prominent pollutant',
            },
          ],
        },
        {
          type: 'table',
          caption: 'Table 2.2 — National AQI categories and health impacts (CPCB, India)',
          headers: ['AQI Range', 'Category', 'Associated Health Impact'],
          rows: [
            ['0 – 50', 'Good', 'Minimal impact; clean air.'],
            ['51 – 100', 'Satisfactory', 'Minor breathing discomfort to sensitive people.'],
            ['101 – 200', 'Moderate', 'Breathing discomfort to people with asthma, lung, or heart disease.'],
            ['201 – 300', 'Poor', 'Breathing discomfort to most people on prolonged exposure.'],
            ['301 – 400', 'Very Poor', 'Respiratory illness on prolonged exposure; pronounced effect on vulnerable groups.'],
            ['401 – 500', 'Severe', 'Affects healthy people and seriously impacts those with existing respiratory/heart diseases.'],
          ],
        },
        {
          type: 'heading',
          text: 'Operational Significance & Public Advisories',
        },
        {
          type: 'paragraph',
          text: 'India’s National AQI was launched in October 2014 under the Swachh Bharat Mission to replace fragmented scientific tables with an intuitive public health indicator. Real-time data from Continuous Ambient Air Quality Monitoring Stations (CAAQMS) feed city advisories, school closures, and emergency action plans such as the Graded Response Action Plan (GRAP) in Delhi–NCR. Notably, because the overall index takes the maximum sub-index rather than an arithmetic mean, acute hazards from a single dominant pollutant (typically PM₂.₅ during winter inversions or O₃ on sunny afternoons) are never masked by low levels of other gases.',
        },
      ],
      keyTakeaways: [
        'Tracks 8 pollutants: PM10, PM2.5, NO2, SO2, CO, O3, NH3, Pb.',
        'Minimum requirement: 3 pollutants measured, including PM10 or PM2.5.',
        'Overall AQI = maximum sub-index (not average), ensuring acute risks are never masked.',
      ],
    },
    {
      id: 'a2-q8',
      assignmentId: 2,
      number: 8,
      concept: 'Baghouse Filter Sizing',
      subConcepts: [
        { label: '(a)', concept: 'Unit Conversion & Required Cloth Area (Q / v_f)' },
        { label: '(b)', concept: 'Cylindrical Lateral Area (πdL) & Rounding Up Bag Count' },
      ],
      question:
        'A bag house is to be constructed using bags of 0.25 m diameter and 10 m long. It is to receive 25 m³/s of air. Assuming the filtration rate of 2 m/min. Determine the no bags required in the bag house.',
      cos: ['CO3'],
      learningLevels: ['L3', 'L4'],
      isNumerical: true,
      summary:
        'Converting 25 m³/s to 1,500 m³/min yields 750 m² of required cloth area. With each bag providing 7.854 m² of lateral surface area (πdL), 96 cylindrical bags are required.',
      twoMarkAnswer: {
        points: [
          'Flow rate Q = 25 m³/s × 60 s/min = 1,500 m³/min.',
          'Total cloth area A = Q / v_f = 1,500 / 2 = 750 m².',
          'Area of one bag A_bag = πdL = π × 0.25 × 10 = 7.854 m².',
          'Number of bags N = 750 / 7.854 = 95.49 ≈ 96 bags (rounded up).',
        ],
        result: 'N = 96 filter bags',
      },
      blocks: [
        {
          type: 'heading',
          text: 'Engineering Background & Operating Principle',
        },
        {
          type: 'paragraph',
          text: 'A baghouse (fabric filter dust collector) is one of the highest-efficiency industrial air pollution control systems, routinely removing more than 99.5–99.9% of dry particulate matter down to sub-micron sizes. Dust-laden flue gas passes through porous cylindrical woven or felted fabric bags; particles are initially captured by interception, inertial impaction, and Brownian diffusion, forming a permeable “dust cake” that itself serves as the primary filtration medium. Sizing hinges on the air-to-cloth ratio (filtration velocity, v_f): too high a velocity causes excessive pressure drop, bag abrasion, and particulate penetration.',
        },
        {
          type: 'heading',
          text: 'Given Data',
        },
        {
          type: 'list',
          items: [
            { label: 'Bag Diameter (d)', text: '0.25 m' },
            { label: 'Bag Length (L)', text: '10 m' },
            { label: 'Air Flow Rate (Q)', text: '25 m³/s' },
            { label: 'Filtration Rate / Air-to-Cloth Ratio (v_f)', text: '2 m/min  [= 2 m³/(min·m²)]' },
          ],
        },
        {
          type: 'derivation',
          title: 'Step-by-Step Numerical Derivation',
          steps: [
            {
              step: '1. Convert volumetric air flow rate into consistent time units (m³/min)',
              formula: 'Q = 25 m³/s × 60 s/min = 1,500 m³/min',
            },
            {
              step: '2. Calculate total required filter cloth area (A_total)',
              formula: 'A_total = Q / v_f = (1,500 m³/min) / (2 m/min)',
              result: 'A_total = 750 m²',
            },
            {
              step: '3. Calculate effective lateral surface area of one cylindrical bag (A_bag)',
              formula: 'A_bag = π × d × L = 3.14159 × 0.25 m × 10 m',
              result: 'A_bag = 7.854 m²',
            },
            {
              step: '4. Determine required number of bags (N)',
              formula: 'N = A_total / A_bag = 750 / 7.854 = 95.49',
              result: 'Round up to next whole integer → N = 96 bags',
            },
          ],
          answer: 'Number of bags required = 96 bags',
        },
        {
          type: 'callout',
          title: 'Engineering Design Note',
          body: 'We always round upward (95.49 → 96) so the actual filtration velocity never exceeds the allowable 2 m/min. (If closed circular bottom caps πd²/4 ≈ 0.049 m² were included, A_bag becomes 7.903 m² yielding 94.9 → 95 bags; standard textbook practice uses lateral area πdL = 7.854 m², giving 96 bags.)',
        },
        {
          type: 'calculator',
          id: 'baghouse-sizing',
        },
      ],
      keyTakeaways: [
        'Match units before dividing: convert 25 m³/s to 1,500 m³/min.',
        'Total area A = Q / v_f = 750 m²; single bag area = πdL = 7.854 m².',
        'Always round UP the number of filter bags (95.49 → 96 bags).',
      ],
    },
    {
      id: 'a2-q9',
      assignmentId: 2,
      number: 9,
      concept: 'Electrostatic Precipitator (ESP)',
      subConcepts: [
        { label: '(a)', concept: 'Corona Discharge Ionization & Particle Charging' },
        { label: '(b)', concept: 'Coulomb Migration, Rapping & Deutsch–Anderson Efficiency' },
      ],
      question: 'Explain mechanism of electrostatic precipitator to separate particulate matter with a schematic diagram.',
      cos: ['CO3'],
      learningLevels: ['L2', 'L3'],
      hasDiagram: true,
      summary:
        'An Electrostatic Precipitator (ESP) removes >99% of fine particulate matter from flue gases by corona-charging particles under high DC voltage (−30 to −100 kV), collecting them on grounded plates, and rapping them into hoppers.',
      twoMarkAnswer: {
        text: 'An ESP removes >99% of fine particulates from flue gas using electrostatic attraction in four steps:',
        points: [
          'Ionization & Charging: High DC voltage (−30 to −100 kV) on discharge wires creates a corona that negatively charges passing dust particles.',
          'Collection & Rapping: Charged particles migrate to positively grounded plates (F = qE) and are periodically shaken off by rappers into bottom ash hoppers.',
        ],
        equation: 'η = 1 − exp( −wA / Q )   (Deutsch–Anderson equation)',
      },
      blocks: [
        {
          type: 'paragraph',
          text: 'An Electrostatic Precipitator (ESP) is a high-efficiency air pollution control device widely installed in thermal power plants, cement kilns, and steel mills to capture fine particulate matter (fly ash, dust, mist down to <0.1 μm) from large flue-gas volumes with very low pressure drop. Typical collection efficiencies exceed 99%.',
        },
        {
          type: 'diagram',
          id: 'electrostatic-precipitator',
          figureLabel: 'Fig. 2.6',
          caption: 'Cross-sectional schematic of a plate-wire Electrostatic Precipitator (ESP) showing corona discharge wires, grounded collecting plates, dust migration, rapping hammers, and ash hopper.',
        },
        {
          type: 'heading',
          text: 'Four-Stage Operating Mechanism',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            {
              label: 'Corona Discharge & Gas Ionization',
              text: 'A very high negative DC voltage (−30 kV to −100 kV) is applied to thin vertical discharge electrodes (wires). The intense localized electric field strips electrons from adjacent gas molecules, forming a faint blue glow (corona) and generating abundant negative ions (O₂⁻, N₂⁻).',
            },
            {
              label: 'Particle Charging',
              text: 'As dirty flue gas flows between the discharge wires and grounded plates, suspended dust particles collide with and capture negative ions via field charging (dominant for >1 μm particles) and diffusion charging (dominant for <0.2 μm particles).',
            },
            {
              label: 'Electrostatic Migration & Collection',
              text: 'Under the Coulomb force (F = q·E), negatively charged particles migrate perpendicularly across the gas stream toward the positively grounded vertical collecting plates, where they adhere and gradually build up a dust cake.',
            },
            {
              label: 'Rapping & Dust Removal',
              text: 'Periodically, mechanical rappers (hammers) strike the collecting plates briefly. The dislodged dust layer slides down in agglomerated sheets into bottom collection hoppers for dry disposal or reuse (e.g., fly ash in cement/bricks). Clean gas exits the ESP.',
            },
          ],
        },
        {
          type: 'equations',
          title: 'Deutsch–Anderson Collection Efficiency Equation',
          items: [
            {
              equation: 'η = 1 − exp( − (w · A) / Q )',
              note: 'η = collection efficiency; w = particle drift (migration) velocity (m/s); A = total collecting plate area (m²); Q = gas volumetric flow rate (m³/s)',
            },
          ],
        },
        {
          type: 'heading',
          text: 'Key Design Factors, Advantages & Limitations',
        },
        {
          type: 'paragraph',
          text: 'ESP performance depends strongly on fly-ash electrical resistivity (ideal range: 10⁴–10¹¹ Ω·cm). Extremely low resistivity causes collected dust to lose charge rapidly and re-entrain into the gas stream, whereas excessively high resistivity (common with low-sulfur Indian coal ash) causes insulating buildup and “back corona” sparking that lowers efficiency. Conditioning agents (such as SO₃ or moisture injection) and sectionalized transformer–rectifier sets are used to mitigate this. Compared with baghouses and venturi scrubbers, ESPs offer very low pressure drop, handle high flue-gas temperatures (up to 400 °C), and recover dry fly ash economically, though their capital cost and floor footprint are substantial.',
        },
      ],
      keyTakeaways: [
        '4 stages: Ionization (corona) → Charging → Migration/Collection → Rapping & Removal.',
        'Operates at −30 to −100 kV DC with >99% efficiency and minimal pressure drop.',
        'Efficiency increases with larger plate area (A) and higher migration velocity (w).',
      ],
    },
    {
      id: 'a2-q10',
      assignmentId: 2,
      number: 10,
      concept: 'Gaseous Air Pollutant Control',
      subConcepts: [
        { label: '(a)', concept: 'Physical Transfer (Absorption, Adsorption, Condensation)' },
        { label: '(b)', concept: 'Destruction/Conversion (Combustion, SCR/SNCR, Biofiltration)' },
      ],
      question: 'Write different techniques used for removal of gaseous pollutant from air.',
      cos: ['CO3'],
      learningLevels: ['L2', 'L3'],
      summary:
        'Major industrial techniques for removing gaseous air pollutants include absorption (wet scrubbers), adsorption (activated carbon), thermal/catalytic combustion, condensation, and biofiltration.',
      twoMarkAnswer: {
        points: [
          'Absorption (Wet Scrubbers): Dissolves soluble gases (SO₂, NH₃, HCl) into liquid spray/packed towers.',
          'Adsorption: Traps VOCs and odours onto porous solids like activated carbon or zeolites.',
          'Combustion / Incineration: Oxidizes flammable VOCs/CO to CO₂ + H₂O (thermal or catalytic).',
          'Condensation, SCR/SNCR & Biofiltration: Liquefies vapours by cooling, reduces NOₓ to N₂, or biodegrades odours.',
        ],
      },
      blocks: [
        {
          type: 'heading',
          text: 'Overview & Physical Basis',
        },
        {
          type: 'paragraph',
          text: 'Unlike particulate matter, gaseous pollutants (SO₂, NOₓ, H₂S, CO, NH₃, HCl, VOCs) exist at molecular scale and pass freely through mechanical cyclones, settling chambers, and fabric filters. Instead, gaseous air pollution control devices separate or chemically transform target gases by exploiting gas-liquid solubility, solid surface affinity, vapour-pressure condensation, high-temperature oxidation, catalytic reduction, or microbial degradation.',
        },
        {
          type: 'heading',
          text: 'Comparison of Major Gaseous Control Techniques',
        },
        {
          type: 'table',
          caption: 'Table 2.3 — Principal control technologies for gaseous air pollutants',
          headers: ['Technique', 'Working Principle', 'Typical Equipment', 'Target Gases & Application'],
          rows: [
            [
              'Absorption (Wet Scrubbing)',
              'Soluble gas molecules dissolve into (and optionally react with) a scrubbing liquid during intimate gas-liquid contact.',
              'Packed-bed towers, plate towers, spray chambers, venturi scrubbers.',
              'SO₂ (limestone slurry — FGD), HCl, NH₃, HF, Cl₂, acid mists.',
            ],
            [
              'Adsorption',
              'Gas molecules adhere physically or chemically onto the vast internal surface area of a porous solid adsorbent; can be regenerated by heating/steam.',
              'Fixed-bed, fluidized-bed, or rotary carbon concentrator adsorbers.',
              'Volatile Organic Compounds (VOCs), solvents, odours, mercury vapour (using activated carbon, silica gel, zeolites, alumina).',
            ],
            [
              'Combustion (Incineration)',
              'Combustible gases are thermally oxidized at high temperature into harmless CO₂ and H₂O (with catalyst to lower operating temperature).',
              'Thermal oxidizers (700–1000 °C), regenerative thermal oxidizers (RTO), catalytic oxidizers (250–450 °C), flare stacks.',
              'CO, hydrocarbons, VOCs, H₂S, refinery & painting fumes.',
            ],
            [
              'Condensation',
              'Vapours are cooled below their dew point (or compressed) so they liquefy and can be recovered directly.',
              'Surface (shell-and-tube) condensers and direct-contact condensers.',
              'High-concentration condensable organic solvents, petrol/fuel vapours, chlorinated hydrocarbons.',
            ],
            [
              'Chemical Conversion (SCR / SNCR)',
              'Selective catalytic or non-catalytic reduction chemically transforms harmful oxides into benign gases using reducing agents.',
              'SCR reactors with V₂O₅/TiO₂ catalyst + NH₃/urea injection; automotive 3-way catalytic converters.',
              'NOₓ → N₂ + H₂O; CO & unburnt HC → CO₂ + H₂O.',
            ],
            [
              'Biofiltration',
              'Polluted air passes through a moist porous bed (compost/wood chips) colonised by microbes that biodegrade odorous and organic gases.',
              'Open or enclosed biofilters, biotrickling filters.',
              'Low-concentration VOCs, H₂S, NH₃, wastewater plant & food-industry odours.',
            ],
          ],
        },
        {
          type: 'heading',
          text: 'Selection Criteria & Industrial Integration',
        },
        {
          type: 'paragraph',
          text: 'Selection of the optimum control technique depends on pollutant concentration, gas temperature, volumetric flow rate, moisture content, recovery value of the condensed or adsorbed chemical, secondary waste handling (e.g., wet-scrubber wastewater or spent activated carbon), and statutory emission norms. For instance, coal-fired power plants commonly pair wet limestone Flue Gas Desulfurization (FGD) for SO₂ removal with Selective Catalytic Reduction (SCR) for NOₓ abatement downstream of particulate ESP units.',
        },
      ],
      keyTakeaways: [
        'Absorption transfers gas into liquid (e.g., FGD for SO₂).',
        'Adsorption traps gas onto porous solids (e.g., activated carbon for VOCs).',
        'Combustion oxidizes organics to CO₂ + H₂O; SCR/SNCR reduces NOₓ to N₂.',
      ],
    },
  ],
};
