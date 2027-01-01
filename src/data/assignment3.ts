import type { Assignment } from '../types/solutions';

export const assignment3: Assignment = {
  id: 3,
  title: 'Assignment 3',
  shortTitle: 'Assignment 3',
  topic: 'Energy, Noise, MSW, Sustainability, Contemporary Issues & Legislations',
  academicYear: '2026',
  sourcePdf: '/assets/aistudio/IES_CHM_2041_Assignment_3_2026_98176f97.pdf',
  questions: [
    {
      id: 'a3-q1',
      assignmentId: 3,
      number: 1,
      concept: 'Renewable & Biomass Energy',
      subConcepts: [
        { label: '(a)', concept: 'Classification (Solar, Wind, Hydro, Biomass, Geothermal, Ocean)' },
        { label: '(b)', concept: 'Biomass Feedstock Sources & Biofuel Conversion Routes' },
      ],
      question: 'Classify renewable energy. Discuss various sources and types of biomass energy.',
      cos: ['CO1'],
      learningLevels: ['L1'],
      summary:
        'Renewable energy is derived from naturally replenishing flows (solar, wind, hydro, geothermal, ocean, biomass). Biomass converts organic matter into solid fuels, biogas, bioethanol, biodiesel, syngas, and bio-oil.',
      twoMarkAnswer: {
        points: [
          'Renewable Energy Types: Solar, Wind, Hydroelectric, Biomass, Geothermal, and Ocean/Tidal energy.',
          'Biomass Sources: Crop residues (bagasse, rice husk), wood waste, cattle dung, municipal organics, and energy crops (Jatropha, algae).',
          'Types of Biomass Energy: Direct combustion (solid fuel), Biogas (anaerobic CH₄), Bioethanol (fermentation), Biodiesel (transesterification), Syngas (gasification), and Bio-oil (pyrolysis).',
        ],
      },
      blocks: [
        {
          type: 'heading',
          text: 'Classification of Renewable Energy',
        },
        {
          type: 'paragraph',
          text: 'Renewable energy originates from natural processes that are replenished continuously on a human timescale, producing far lower greenhouse gas emissions than fossil fuels:',
        },
        {
          type: 'table',
          caption: 'Table 3.1 — Principal classes of renewable energy',
          headers: ['Category', 'Primary Energy Source', 'Common Conversion Technology'],
          rows: [
            ['Solar Energy', 'Direct solar radiation', 'Photovoltaic (PV) panels, solar thermal collectors, concentrated solar power (CSP)'],
            ['Wind Energy', 'Differential atmospheric heating', 'Horizontal & vertical axis wind turbines (onshore/offshore)'],
            ['Hydroelectric Energy', 'Gravitational flow of water', 'Dams, run-of-the-river turbines, micro-hydel stations'],
            ['Biomass / Bioenergy', 'Stored chemical energy in organic matter', 'Combustion, anaerobic digestion, fermentation, gasification, pyrolysis'],
            ['Geothermal Energy', 'Terrestrial internal heat', 'Dry steam, flash steam, and binary-cycle power plants; heat pumps'],
            ['Ocean / Marine Energy', 'Tides, waves & thermal gradients', 'Tidal barrages, wave energy converters, OTEC (Ocean Thermal Energy Conversion)'],
          ],
        },
        {
          type: 'heading',
          text: 'Sources of Biomass',
        },
        {
          type: 'list',
          items: [
            { label: 'Agricultural & Crop Residues', text: 'Rice husk, wheat straw, sugarcane bagasse, corn stover, coconut shells, and cotton stalks.' },
            { label: 'Forestry & Wood Waste', text: 'Firewood, sawdust, logging residues, bark, and wood chips from sustainable plantations.' },
            { label: 'Animal & Livestock Waste', text: 'Cattle dung, poultry litter, and piggery slurry rich in biodegradable organics.' },
            { label: 'Municipal & Industrial Organic Waste', text: 'Kitchen/food waste, sewage sludge, brewery spent grain, and paper-mill black liquor.' },
            { label: 'Dedicated Energy Crops & Algae', text: 'Switchgrass, Napier grass, Jatropha, pongamia seeds, sugarcane, and lipid-rich microalgae.' },
          ],
        },
        {
          type: 'heading',
          text: 'Types of Biomass Energy & Conversion Routes',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            { label: 'Solid Biomass (Direct Combustion)', text: 'Burning firewood, briquettes, or pellets directly for cooking, industrial steam, or co-firing in thermal power stations.' },
            { label: 'Biogas (Anaerobic Digestion)', text: 'Microbial breakdown of wet organic waste (cow dung, sewage) without oxygen yielding ~55–65% CH₄ + 35–40% CO₂ for clean cooking fuel or power.' },
            { label: 'Bioethanol (Fermentation)', text: 'Yeast fermentation of sugars/starch (sugarcane molasses, corn) to produce C₂H₅OH blended with petrol (e.g., E20 programme in India).' },
            { label: 'Biodiesel (Transesterification)', text: 'Reaction of vegetable oils, waste cooking oil, or Jatropha oil with methanol to yield fatty acid methyl esters (FAME) replacing petroleum diesel.' },
            { label: 'Syngas / Producer Gas (Gasification)', text: 'Partial oxidation of dry biomass at 700–1,000 °C producing combustible CO, H₂, and CH₄ for engines and electricity generation.' },
            { label: 'Bio-oil & Biochar (Pyrolysis)', text: 'Thermal decomposition of biomass in the complete absence of oxygen yielding liquid bio-oil, solid biochar, and combustible gas.' },
          ],
        },
        {
          type: 'heading',
          text: 'Carbon Balance, Advantages & Challenges',
        },
        {
          type: 'paragraph',
          text: 'Over short biological timescales, biomass energy is often treated as lower-carbon than fossil fuels because the CO₂ released during combustion or fermentation roughly matches the atmospheric CO₂ recently absorbed by growing plants. However, sustainability depends on responsible feedstock sourcing so that energy crops do not trigger deforestation, biodiversity loss, or competition with food crops. In India, the National Bioenergy Programme and the E20 Ethanol Blending initiative promote decentralized biogas plants, agricultural-residue briquettes, and sugarcane/grain bioethanol to cut crude oil imports and curb open stubble burning.',
        },
      ],
      keyTakeaways: [
        'Six renewable classes: Solar, Wind, Hydro, Biomass, Geothermal, Ocean.',
        'Biomass is considered carbon-neutral over short cycles because CO₂ released matches CO₂ recently fixed via photosynthesis.',
      ],
    },
    {
      id: 'a3-q2',
      assignmentId: 3,
      number: 2,
      concept: 'Decibel Scale & Noise Control',
      subConcepts: [
        { label: '(a)', concept: 'Logarithmic Sound Pressure & Intensity Equations (dB)' },
        { label: '(b)', concept: 'Source, Transmission Path, Receiver & Legal Controls' },
      ],
      question: 'What is decibel? Explain different major noise control strategies.',
      cos: ['CO4'],
      learningLevels: ['L1'],
      summary:
        'The decibel (dB) is a logarithmic unit expressing sound intensity or pressure relative to the human threshold of hearing. Noise control operates at the source, along the transmission path, and at the receiver.',
      twoMarkAnswer: {
        text: 'Decibel (dB) is a logarithmic unit measuring sound intensity or pressure relative to the human hearing threshold (I₀ = 10⁻¹² W/m², P₀ = 20 μPa).',
        points: [
          'Source Control: Quieter machines, lubrication, silencers/mufflers, vibration pads.',
          'Transmission Path Control: Acoustic enclosures, barrier walls, greenbelts, urban zoning.',
          'Receiver & Legal Control: Earplugs/earmuffs, shift rotation, Noise Pollution Rules 2000 (residential limit: 55 dB day / 45 dB night).',
        ],
        equation: 'L_p = 20 log₁₀(P / P₀)  [dB]    |    L_I = 10 log₁₀(I / I₀)  [dB]',
      },
      blocks: [
        {
          type: 'heading',
          text: 'Definition of Decibel (dB)',
        },
        {
          type: 'paragraph',
          text: 'The decibel (dB) is a dimensionless logarithmic unit used to express the ratio of a measured sound intensity (I) or sound pressure (P) to a standard reference value corresponding to the threshold of human hearing at 1 kHz. Because the human ear perceives loudness logarithmically across an enormous dynamic range, the dB scale compresses sound levels into manageable numbers (0 dB = threshold of hearing; ~120–130 dB = threshold of pain).',
        },
        {
          type: 'equations',
          title: 'Sound Level Equations',
          items: [
            { label: 'Sound Intensity Level', equation: 'L_I = 10 · log₁₀( I / I₀ )  [dB]', note: 'I₀ = 10⁻¹² W/m²' },
            { label: 'Sound Pressure Level', equation: 'L_p = 20 · log₁₀( P / P₀ )  [dB]', note: 'P₀ = 20 μPa = 2 × 10⁻⁵ N/m²' },
          ],
        },
        {
          type: 'paragraph',
          text: 'A 10 dB increase represents a 10-fold rise in sound intensity (roughly perceived as twice as loud), while an increase of 3 dB doubles the acoustic energy.',
        },
        {
          type: 'table',
          caption: 'Table 3.2 — CPCB Ambient Noise Standards in India [dB(A) Leq]',
          headers: ['Zone / Category', 'Day Time (6 AM – 10 PM)', 'Night Time (10 PM – 6 AM)'],
          rows: [
            ['Industrial Area', '75 dB(A)', '70 dB(A)'],
            ['Commercial Area', '65 dB(A)', '55 dB(A)'],
            ['Residential Area', '55 dB(A)', '45 dB(A)'],
            ['Silence Zone (100 m around hospitals, schools, courts)', '50 dB(A)', '40 dB(A)'],
          ],
        },
        {
          type: 'heading',
          text: 'Major Noise Control Strategies',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            {
              label: 'Control at the Source (Most Effective)',
              text: 'Redesigning or replacing noisy equipment with quieter machines, regular lubrication and dynamic balancing of rotating parts, installing automotive silencers/mufflers, fitting rubber vibration-damping pads beneath machinery, and strictly enforcing no-horn zones.',
            },
            {
              label: 'Control Along the Transmission Path',
              text: 'Building acoustic enclosures around turbines/generators, erecting roadside sound barrier walls, lining indoor halls with sound-absorbing materials (fibreglass, acoustic foam, heavy drapes), planting dense multi-row greenbelts of broad-leaved trees along highways and industrial perimeters, and smart urban zoning separating industrial and residential belts.',
            },
            {
              label: 'Protection at the Receiver',
              text: 'Providing personal protective equipment (earplugs reducing ~15–25 dB and earmuffs reducing ~25–35 dB) to industrial workers, rotating shift duties to limit daily exposure duration, and soundproofing control rooms and residential windows (double-glazed glass).',
            },
            {
              label: 'Legislative & Administrative Measures',
              text: 'Enforcing the Noise Pollution (Regulation and Control) Rules, 2000 under EPA 1986, banning high-decibel firecrackers and loudspeakers between 10 PM and 6 AM, and monitoring urban zones continuously.',
            },
          ],
        },
        {
          type: 'heading',
          text: 'Health Effects & Acoustic Scale Context',
        },
        {
          type: 'paragraph',
          text: 'Prolonged exposure to elevated noise levels (>85 dB(A) over an 8-hour workday) causes temporary or permanent noise-induced hearing loss (damage to cochlear hair cells), tinnitus, hypertension, sleep disruption, cardiovascular stress, and impaired cognitive performance in children. For perspective, a quiet library measures ~30–40 dB, normal conversation ~60 dB, busy city traffic ~80–85 dB, a rock concert ~110 dB, and a jet engine at close range ~130–140 dB. The A-weighted scale [dB(A)] mirrors the frequency sensitivity of the human ear.',
        },
      ],
      keyTakeaways: [
        'Decibel uses a log scale: L_p = 20 log₁₀(P/P₀), L_I = 10 log₁₀(I/I₀).',
        'Three-tier hierarchy: Source control → Transmission path control → Receiver protection.',
        'CPCB residential limit: 55 dB(A) day / 45 dB(A) night.',
      ],
    },
    {
      id: 'a3-q3',
      assignmentId: 3,
      number: 3,
      concept: 'Municipal Solid Waste (MSW) Management',
      subConcepts: [
        { label: '(a)', concept: 'Source Segregation, Collection & Transfer Stations' },
        { label: '(b)', concept: 'MRF Recycling, Composting, Biogas, WtE & Sanitary Landfill' },
      ],
      question: 'Discuss municipal solid waste management technique with a suitable schematic diagram.',
      cos: ['CO4'],
      learningLevels: [],
      hasDiagram: true,
      summary:
        'Integrated Municipal Solid Waste (MSW) management moves sequentially from source segregation and collection through material recovery/recycling, biological treatment (composting/biomethanation), waste-to-energy, and sanitary landfilling.',
      twoMarkAnswer: {
        text: 'Integrated MSW management follows the 3R hierarchy (Reduce, Reuse, Recycle) across four stages:',
        points: [
          'Segregation & Collection: Separate wet (organic), dry (recyclable), and hazardous waste at source; haul via transfer stations.',
          'Processing: Recycling/MRF for dry waste; composting & biomethanation for wet waste; incineration/pyrolysis (Waste-to-Energy) for RDF.',
          'Final Disposal: Inert rejects go to lined sanitary landfills with leachate treatment and methane capture.',
        ],
      },
      blocks: [
        {
          type: 'paragraph',
          text: 'Municipal Solid Waste (MSW) comprises everyday household, commercial, institutional, and street-sweeping wastes (organic kitchen waste, paper, plastics, glass, metals, inert debris). Modern Integrated Solid Waste Management (ISWM) prioritizes the 3R hierarchy—Reduce, Reuse, Recycle—before energy recovery and safe final disposal.',
        },
        {
          type: 'diagram',
          id: 'msw-management',
          figureLabel: 'Fig. 3.1',
          caption: 'Integrated Municipal Solid Waste (MSW) management workflow from source segregation through resource recovery to sanitary landfill.',
        },
        {
          type: 'heading',
          text: 'Key Functional Elements & Processing Techniques',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            {
              label: 'Source Segregation & Storage',
              text: 'Dividing waste at the point of generation into Wet/Biodegradable (green bin), Dry/Recyclable (blue bin), and Domestic Hazardous/Sanitary waste (red/black bin), greatly improving downstream recovery efficiency.',
            },
            {
              label: 'Collection, Transfer & Transport',
              text: 'Door-to-door collection in compartmentalized vehicles, routed to local transfer stations where waste is compacted into bulk haulers to minimize fuel costs and littering.',
            },
            {
              label: 'Material Recovery & Recycling (MRF)',
              text: 'Dry recyclables (paper, cardboard, PET/HDPE plastics, glass, aluminium, ferrous metals) are sorted manually or mechanically (trommels, magnetic separators, eddy-current separators) and supplied to recycling industries.',
            },
            {
              label: 'Biological Treatment (Wet Organic Waste)',
              text: 'Composting / Vermicomposting converts aerobic organic matter (food scraps, garden waste) into nutrient-rich humus/soil conditioner. Anaerobic Digestion (Biomethanation) breaks down high-moisture organics without oxygen to produce biogas (CH₄) and organic digestate.',
            },
            {
              label: 'Thermal Treatment / Waste-to-Energy',
              text: 'Used for non-recyclable high-calorific fractions (Refuse Derived Fuel, RDF): Incineration (850–1,100 °C) reduces waste volume by ~85–90% while generating steam/electricity (requires flue-gas scrubbers to trap dioxins and NOₓ/SO₂). Pyrolysis and Gasification convert wastes into syngas or fuel oil under oxygen-starved conditions.',
            },
            {
              label: 'Sanitary Landfilling (Final Disposal)',
              text: 'Only residual, inert ash and non-recoverable rejects enter engineered landfills lined with impermeable HDPE geomembranes and compacted clay to prevent groundwater contamination. Leachate is collected and treated, methane gas is flared or recovered, and cells are capped daily with soil.',
            },
          ],
        },
        {
          type: 'heading',
          text: 'Indian Regulatory Framework & Circular Economy',
        },
        {
          type: 'paragraph',
          text: 'In India, municipal solid waste is governed by the Solid Waste Management Rules, 2016 (notified under the Environment (Protection) Act, 1986), which mandate universal door-to-door segregated collection, prohibit open burning and unlined dumping, enforce Extended Producer Responsibility (EPR) for packaging waste, and require bulk generators (hotels, campuses, gated townships) to compost biodegradable waste on-site. Cities such as Indore and Surat demonstrate that disciplined source segregation combined with biomethanation and MRF recovery can divert the majority of waste away from landfills.',
        },
      ],
      keyTakeaways: [
        'Follows the hierarchy: Prevention → Reuse → Recycling → Composting/Biogas → Waste-to-Energy → Sanitary Landfill.',
        'Sanitary landfills prevent pollution using impermeable liners, leachate treatment, and methane capture.',
      ],
    },
    {
      id: 'a3-q4',
      assignmentId: 3,
      number: 4,
      concept: 'Three Pillars of Sustainable Development',
      subConcepts: [
        { label: '(a)', concept: 'Triple Bottom Line (Environmental, Social & Economic)' },
        { label: '(b)', concept: 'Intergenerational Equity & UN Sustainable Development Goals' },
      ],
      question: 'Explain the 3 pillar of sustainable developments and its major goal.',
      cos: ['CO5'],
      learningLevels: ['L3'],
      hasDiagram: true,
      summary:
        'Sustainable development rests on three interlocking pillars—Environmental Integrity, Social Equity, and Economic Viability (Triple Bottom Line)—aimed at meeting present needs without compromising future generations.',
      twoMarkAnswer: {
        text: 'Meeting present needs without compromising future generations’ ability to meet theirs (Brundtland, 1987) rests on three pillars:',
        points: [
          'Environmental (Planet): Protect biodiversity, clean air/water, and stay within ecological limits.',
          'Social (People): Ensure equity, health, education, and safe livelihoods.',
          'Economic (Profit): Promote inclusive, green, circular growth and decent jobs.',
          'Major Goals: End poverty, ensure clean water & renewable energy, cut emissions, and conserve ecosystems (UN 17 SDGs).',
        ],
      },
      blocks: [
        {
          type: 'heading',
          text: 'Definition',
        },
        {
          type: 'paragraph',
          text: 'As defined by the UN Brundtland Commission (Our Common Future, 1987), sustainable development is “development that meets the needs of the present without compromising the ability of future generations to meet their own needs.”',
        },
        {
          type: 'diagram',
          id: 'sustainable-pillars',
          figureLabel: 'Fig. 3.2',
          caption: 'The Three Pillars of Sustainable Development (Triple Bottom Line: Planet, People, Profit) showing their pairwise overlaps and central sustainability sweet spot.',
        },
        {
          type: 'heading',
          text: 'The Three Pillars (Triple Bottom Line)',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            {
              label: 'Environmental Pillar (Planet)',
              text: 'Focuses on conserving biodiversity, maintaining clean air/water/soil, curbing greenhouse gas emissions, restoring degraded ecosystems, shifting to renewable energy, and respecting Earth’s carrying capacity so resource use does not exceed regeneration.',
            },
            {
              label: 'Social Pillar (People)',
              text: 'Ensures human well-being, equitable access to healthcare, quality education, clean drinking water, gender equality, safe working conditions, cultural preservation, and environmental justice across present and future communities.',
            },
            {
              label: 'Economic Pillar (Profit / Prosperity)',
              text: 'Promotes long-term financial viability, green innovation, decent employment, circular production models, and fair resource distribution without relying on destructive extraction or unchecked short-term growth.',
            },
          ],
        },
        {
          type: 'paragraph',
          text: 'Pairwise intersections produce only partial balance: Environmental + Economic = Viable; Environmental + Social = Bearable; Social + Economic = Equitable. True Sustainability emerges only where all three pillars overlap.',
        },
        {
          type: 'heading',
          text: 'Major Goals of Sustainable Development',
        },
        {
          type: 'list',
          items: [
            { text: 'Eradicate extreme poverty and hunger while ensuring clean water and sanitation (UN SDGs 1, 2, 6).' },
            { text: 'Transition rapidly to affordable, clean, renewable energy and resilient low-carbon infrastructure (SDGs 7, 9, 13).' },
            { text: 'Decouple economic growth from resource depletion via circular economy and responsible consumption (SDG 12).' },
            { text: 'Halt biodiversity loss and protect terrestrial and marine ecosystems (SDGs 14, 15).' },
            { text: 'Ensure inclusive quality education, gender equality, and reduced societal inequalities (SDGs 4, 5, 10).' },
          ],
        },
        {
          type: 'heading',
          text: 'Global Milestones & Policy Frameworks',
        },
        {
          type: 'paragraph',
          text: 'The global sustainability agenda evolved from the 1972 Stockholm Conference and the 1987 Brundtland Report to the 1992 Rio Earth Summit (Agenda 21, UNFCCC, and CBD), the 2000 Millennium Development Goals (MDGs), and the 2015 United Nations 2030 Agenda adopting 17 Sustainable Development Goals (SDGs) with 169 measurable targets. Unlike earlier growth models that treated natural resources as limitless, modern sustainability integrates life-cycle assessment (LCA), circular economy principles, and carbon pricing into engineering design and national budgeting.',
        },
      ],
      keyTakeaways: [
        'Brundtland 1987 definition anchors intergenerational equity.',
        'Three pillars: Environmental (Planet), Social (People), Economic (Profit).',
        'Operationalized globally by the 17 UN Sustainable Development Goals (2030 Agenda).',
      ],
    },
    {
      id: 'a3-q5',
      assignmentId: 3,
      number: 5,
      concept: 'Rainwater Harvesting & Watershed Management',
      subConcepts: [
        { label: '(a)', concept: 'Rooftop & Surface Rainwater Harvesting Components' },
        { label: '(b)', concept: 'Ridge-to-Valley Soil, Water, Forestry & Community Strategies' },
      ],
      question: 'Discuss various strategies of rainwater harvesting and watershed management.',
      cos: ['CO5'],
      learningLevels: ['L2'],
      summary:
        'Rainwater harvesting captures precipitation locally via rooftops and surface check structures, while watershed management integrates forestry, soil conservation, and community governance across an entire drainage basin.',
      twoMarkAnswer: {
        points: [
          'Rainwater Harvesting: Rooftop systems (roof catchment → gutter → first-flush diverter → sand-gravel filter → tank or recharge pit) and surface runoff harvesting (check dams, percolation ponds).',
          'Watershed Management (“ridge-to-valley”): Afforestation, contour ploughing, terracing, gully plugging, check dams, drip irrigation, and community participation.',
        ],
      },
      blocks: [
        {
          type: 'heading',
          text: 'Rainwater Harvesting (RWH) Strategies',
        },
        {
          type: 'paragraph',
          text: 'Rainwater harvesting is the deliberate collection, conveyance, filtration, and storage or artificial groundwater recharge of rainwater right where it falls—reducing urban flooding, water scarcity, and groundwater depletion.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            {
              label: 'Rooftop Rainwater Harvesting',
              text: 'Uses building roofs as clean catchments. Essential components include: (1) Catchment surface (concrete/tiled/metal roof), (2) Gutters & downpipes, (3) First-flush diverter (discards initial dirty runoff carrying dust and bird droppings), (4) Sand–gravel–charcoal filtration unit, and (5) Storage tank for direct non-potable/potable use OR recharge pit/trench to replenish groundwater.',
            },
            {
              label: 'Surface Runoff Harvesting',
              text: 'Captures overland rainwater flowing across open landscapes, roads, and farms using small check dams, percolation tanks, sunken farm ponds, recharge shafts, and subsurface dykes to slow runoff and boost infiltration.',
            },
            {
              label: 'Traditional Indian Structures',
              text: 'Proven regional systems include Tankas and Kunds (Rajasthan), Baolis/Stepwells (Gujarat/Rajasthan), Johads (Alwar revival), Bamboo drip irrigation (Meghalaya), and Eris/Tanks (Tamil Nadu).',
            },
          ],
        },
        {
          type: 'heading',
          text: 'Watershed Management Strategies',
        },
        {
          type: 'paragraph',
          text: 'A watershed is a topographically bounded land area whose surface runoff drains to a common point (stream, river, or lake). Integrated watershed management coordinates land, water, soil, and vegetation conservation from the upper ridge down to the lower valley (“ridge-to-valley” approach):',
        },
        {
          type: 'list',
          items: [
            { label: 'Afforestation & Vegetation Cover', text: 'Planting native trees and grasses on degraded slopes slows raindrop impact, reduces soil erosion, increases organic matter, and enhances infiltration.' },
            { label: 'Contour Farming & Terracing', text: 'Ploughing across the slope rather than downhill (contour bunding) and cutting bench terraces on steep hills creates natural micro-dams that hold water and topsoil.' },
            { label: 'Gully Plugging & Check Dams', text: 'Installing brushwood, stone, or gabion barriers across eroding gullies and seasonal streams traps silt and recharges valley aquifers.' },
            { label: 'Mulching & Water-Efficient Irrigation', text: 'Covering soil with crop residue reduces evaporation; drip and sprinkler systems maximize crop output per drop.' },
            { label: 'Community Participation & Governance', text: 'Engaging local gram panchayats and user groups (e.g., Ralegan Siddhi and Sukhomajri success stories) ensures equitable water sharing, controlled grazing, and long-term maintenance.' },
          ],
        },
        {
          type: 'heading',
          text: 'Hydrological Impact & National Initiatives',
        },
        {
          type: 'paragraph',
          text: 'Integrated rainwater harvesting and watershed development raise local water tables, revive seasonal springs, buffer farms against erratic monsoons, curtail urban flash flooding, and significantly reduce pumping energy. Notable Indian case studies include the community-led rejuvenation of the Arvari River in Alwar (Rajasthan) and watershed transformation in Ralegan Siddhi (Maharashtra) and Sukhomajri (Haryana). Nationwide initiatives such as the Jal Shakti Abhiyan and mandatory rooftop harvesting clauses in municipal building bylaws scale these principles across both rural and urban India.',
        },
      ],
      keyTakeaways: [
        'Rooftop RWH essentials: Catchment → Gutter → First-flush diverter → Filter → Tank/Recharge pit.',
        'Watershed management follows a holistic ridge-to-valley strategy combining engineering, forestry, and community action.',
      ],
    },
    {
      id: 'a3-q6',
      assignmentId: 3,
      number: 6,
      concept: 'CFC Catalytic Ozone Depletion',
      subConcepts: [
        { label: '(a)', concept: 'UV Photolysis & Cl• Free-Radical Chain Reactions' },
        { label: '(b)', concept: 'Catalytic Regeneration (~10⁵ Cycles) vs. Reservoir Termination' },
      ],
      question:
        'Justify one molecule of chlorofluorocarbon (chlorine) degrade more than 1 lakh number of ozone molecule with suitable chemical reaction.',
      cos: ['CO5'],
      learningLevels: [],
      hasDiagram: true,
      summary:
        'Because chlorine radicals (Cl•) released by UV photolysis of CFCs act as self-regenerating catalysts, a single Cl atom repeats the ozone-destruction cycle roughly 100,000 times before being inactivated into a reservoir species.',
      twoMarkAnswer: {
        text: 'UV photolysis releases a chlorine radical (Cl•) that acts as a self-regenerating catalyst—it is not consumed during ozone breakdown and repeats the cycle ~10⁵ times (1 lakh) before forming reservoir species (HCl, ClONO₂).',
        points: [
          'Net Catalytic Effect: Converts protective ozone (O₃) + atomic oxygen (O) into ordinary O₂.',
        ],
        equation: 'CF₂Cl₂ + hν → CF₂Cl• + Cl•   |   Cl• + O₃ → ClO• + O₂   |   ClO• + O → Cl• + O₂',
      },
      blocks: [
        {
          type: 'diagram',
          id: 'cfc-ozone-cycle',
          figureLabel: 'Fig. 3.3',
          caption: 'Self-regenerating chlorine radical loop destroying ~1,00,000 ozone molecules before slow termination into HCl or ClONO₂.',
        },
        {
          type: 'paragraph',
          text: 'Chlorofluorocarbons (CFCs, e.g., Freon-12: CF₂Cl₂) are chemically inert, non-toxic, and non-flammable in the troposphere, allowing them to persist for decades and slowly drift upward into the stratosphere. There, intense solar ultraviolet radiation (UV-C, λ < 240 nm) breaks their C–Cl bond, initiating a catalytic free-radical chain reaction that destroys ozone rapidly.',
        },
        {
          type: 'equations',
          title: 'Catalytic Ozone Destruction Chain Reaction',
          items: [
            {
              label: '1. Initiation (UV Photolysis)',
              equation: 'CF₂Cl₂ + hν (UV-C)  →  CF₂Cl• + Cl•',
              note: 'Releases a highly reactive chlorine free radical (Cl•)',
            },
            {
              label: '2. Propagation — Step A',
              equation: 'Cl• + O₃  →  ClO• + O₂',
              note: 'Cl• destroys one ozone molecule, forming chlorine monoxide radical',
            },
            {
              label: '3. Propagation — Step B (Regeneration)',
              equation: 'ClO• + O  →  Cl• + O₂',
              note: 'ClO• reacts with atomic oxygen, regenerating the original Cl• radical',
            },
            {
              label: 'Net Catalytic Reaction',
              equation: 'O₃ + O  →  2O₂   (catalyzed by Cl•)',
              note: 'No net consumption of Cl• occurs',
            },
            {
              label: '4. Termination (Reservoir Formation)',
              equation: 'Cl• + CH₄  →  HCl + CH₃•    |    ClO• + NO₂  →  ClONO₂',
              note: 'Temporary deactivation into stable reservoir compounds',
            },
          ],
        },
        {
          type: 'heading',
          text: 'Why One Chlorine Radical Destroys >1,00,000 Ozone Molecules',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            {
              label: 'Catalytic Regeneration',
              text: 'In Step 3, the exact same Cl• radical consumed in Step 2 is returned unchanged to the stratosphere, immediately available to attack another O₃ molecule. It is not permanently destroyed in the reaction.',
            },
            {
              label: 'Slow Termination Rate',
              text: 'The stratosphere contains abundant O₃ and atomic oxygen (O) but very low concentrations of terminating gases like methane (CH₄) and NO₂. Therefore, the propagation cycle loops roughly 10⁵ times (1 lakh cycles) over a period of 1–2 years before a termination reaction finally locks the chlorine atom into HCl or ClONO₂.',
            },
            {
              label: 'Polar Stratospheric Clouds (Antarctic Ozone Hole)',
              text: 'During polar winter, reservoir species (HCl and ClONO₂) react on icy Polar Stratospheric Clouds (PSCs) to release Cl₂, which splits back into fresh Cl• radicals at Antarctic spring sunrise, driving severe seasonal ozone depletion.',
            },
          ],
        },
        {
          type: 'heading',
          text: 'The Montreal Protocol & Ozone Layer Recovery',
        },
        {
          type: 'paragraph',
          text: 'Following the discovery of the Antarctic ozone hole by Farman, Gardiner, and Shanklin (1985) and the Nobel Prize–winning atmospheric chemistry research of Crutzen, Molina, and Rowland, nations adopted the Montreal Protocol on Substances that Deplete the Ozone Layer (1987). The treaty phased out CFCs, halons, and carbon tetrachloride, shifting refrigeration toward HCFCs and HFCs (the latter now being phased down under the 2016 Kigali Amendment due to their high global warming potential). Because stratospheric mixing is slow, atmospheric CFC levels decline gradually, with global ozone projected to recover to 1980 baselines around mid-century.',
        },
      ],
      keyTakeaways: [
        'Cl• acts as a homogeneous catalyst: consumed in Step A, regenerated in Step B.',
        'Net effect converts protective O₃ + O into ordinary O₂.',
        'Each Cl atom cycles ~100,000 (1 lakh) times before forming reservoir HCl or ClONO₂.',
      ],
    },
    {
      id: 'a3-q7',
      assignmentId: 3,
      number: 7,
      concept: 'Greenhouse Effect & GHGs',
      subConcepts: [
        { label: '(a)', concept: 'Shortwave Transmission & Longwave IR Re-radiation' },
        { label: '(b)', concept: 'GHG Sources & GWP (CO₂, CH₄, N₂O, F-Gases, O₃, H₂O)' },
      ],
      question: 'Explain what is Green House Effect? Discuss different greenhouse gases and their sources of formation.',
      cos: ['CO5'],
      learningLevels: ['L2'],
      hasDiagram: true,
      summary:
        'The greenhouse effect is the natural warming process where atmospheric gases transmit incoming solar shortwave radiation but absorb and re-radiate outgoing terrestrial longwave infrared radiation. Human emissions amplify this into global warming.',
      twoMarkAnswer: {
        text: 'The greenhouse effect occurs when atmospheric gases let incoming shortwave sunlight pass but absorb and re-radiate outgoing longwave infrared heat, keeping Earth warm (~+15 °C vs −18 °C without it).',
        points: [
          'CO₂: Fossil-fuel burning, cement, deforestation.',
          'CH₄: Rice paddies, cattle digestion, landfills, gas leaks.',
          'N₂O & F-gases (CFCs/HFCs/SF₆): Nitrogen fertilizers, biomass burning; refrigerants, ACs, and electrical switchgear (plus H₂O vapour & tropospheric O₃).',
        ],
      },
      blocks: [
        {
          type: 'diagram',
          id: 'greenhouse-effect',
          figureLabel: 'Fig. 3.4',
          caption: 'Radiative heat balance of the greenhouse effect showing shortwave sunlight passing through and longwave IR re-radiated downward by GHGs.',
        },
        {
          type: 'heading',
          text: 'The Greenhouse Effect',
        },
        {
          type: 'paragraph',
          text: 'Incoming solar energy reaches Earth primarily as shortwave visible and ultraviolet radiation, which passes freely through the atmosphere and warms the planet’s surface. The warmed surface emits energy back toward space as longwave thermal infrared (IR) radiation. Greenhouse gases (GHGs)—molecules with three or more atoms capable of dipole vibration—absorb a large fraction of this outgoing IR radiation and re-emit it in all directions, including back downward to the surface.',
        },
        {
          type: 'paragraph',
          text: 'The natural greenhouse effect is vital for life: without it, Earth’s average surface temperature would plunge from about +15 °C to roughly −18 °C. However, anthropogenic emissions since the Industrial Revolution have intensified radiative forcing, causing the enhanced greenhouse effect (global warming and climate change).',
        },
        {
          type: 'heading',
          text: 'Major Greenhouse Gases, Sources & Warming Potential',
        },
        {
          type: 'table',
          caption: 'Table 3.3 — Major greenhouse gases and their anthropogenic/natural sources',
          headers: ['Greenhouse Gas', 'GWP (100-yr)', 'Approx. Share of Warming*', 'Major Sources of Formation'],
          rows: [
            ['Carbon Dioxide (CO₂)', '1', '~65–75%', 'Combustion of fossil fuels (coal, oil, gas) for electricity & transport, cement calcination, deforestation, wildfires, respiration.'],
            ['Methane (CH₄)', '~28', '~16–20%', 'Anaerobic decomposition in flooded rice paddies, enteric fermentation in cattle/ruminants, landfills, wetlands, coal/oil/gas extraction leaks.'],
            ['Nitrous Oxide (N₂O)', '~273', '~6%', 'Nitrogen fertilizer application (microbial nitrification/denitrification), biomass burning, industrial adipic/nitric acid production, vehicle exhaust.'],
            ['CFCs, HFCs, PFCs, SF₆ (F-gases)', '1,000 – 25,000+', '~2%', 'Refrigerants, air conditioning, aerosol propellants, foam blowing (CFCs phased down under Montreal Protocol; HFCs targeted by Kigali Amendment), electrical switchgear (SF₆).'],
            ['Tropospheric Ozone (O₃)', 'Short-lived', 'Indirect / variable', 'Not emitted directly; formed photochemically when NOₓ and VOCs react in sunlight near ground level.'],
            ['Water Vapour (H₂O)', 'Feedback gas', 'Dominant natural', 'Evaporation from oceans/lakes and plant transpiration; concentration rises as air warms (positive climate feedback).'],
          ],
        },
        {
          type: 'paragraph',
          text: '*Relative contribution shares refer to direct anthropogenic radiative forcing excluding water vapour feedback.',
        },
        {
          type: 'heading',
          text: 'Consequences & Global Climate Agreements',
        },
        {
          type: 'paragraph',
          text: 'Rising GHG concentrations—atmospheric CO₂ having climbed from ~280 ppm in pre-industrial times to over 420 ppm—drive global mean surface warming, thermal expansion of oceans, glacier retreat, sea-level rise, marine heatwaves, coral bleaching, and intensified droughts, floods, and cyclones. International mitigation is coordinated under the UN Framework Convention on Climate Change (UNFCCC) and the 2015 Paris Agreement, which seeks to hold global warming well below 2 °C (pursuing 1.5 °C) above pre-industrial levels. India’s updated Nationally Determined Contributions (NDCs) target 50% non-fossil electric power capacity by 2030 and net-zero emissions by 2070 (Panchamrit pledges).',
        },
      ],
      keyTakeaways: [
        'Shortwave sunlight enters freely; outgoing longwave IR is absorbed & re-radiated by GHGs.',
        'Natural greenhouse effect keeps Earth at +15 °C (instead of −18 °C).',
        'CO₂ dominates total human warming; CH₄, N₂O, and F-gases have much higher per-molecule GWP.',
      ],
    },
    {
      id: 'a3-q8',
      assignmentId: 3,
      number: 8,
      concept: 'Industrial vs. Photochemical Smog',
      subConcepts: [
        { label: '(a)', concept: 'Comparison: London (Reducing SO₂) vs. LA (Oxidizing O₃/PAN)' },
        { label: '(b)', concept: 'NO₂ Photolysis, VOC Peroxy Radicals & Ozone Accumulation' },
      ],
      question:
        'Differentiate industrial and photochemical smog. Explain mechanism of photochemical smog with a suitable schematic diagram.',
      cos: ['CO5'],
      learningLevels: ['L2'],
      hasDiagram: true,
      summary:
        'Industrial (London) smog is a reducing coal-smoke/SO₂ fog formed in cold humid mornings, whereas photochemical (Los Angeles) smog is an oxidizing brown haze formed when NOₓ and VOCs react under strong sunlight.',
      twoMarkAnswer: {
        text: 'Industrial (London) smog is a cold, wet, reducing SO₂/smoke fog; photochemical (LA) smog is a warm, sunny, oxidizing NOₓ + VOC brown haze forming O₃ and PAN.',
        points: [
          'Industrial (London) Smog: SO₂ + coal smoke + fog; cold/wet mornings; reducing & acidic (H₂SO₄ mist).',
          'Photochemical (LA) Smog: NOₓ + VOCs + UV sunlight; warm/dry afternoons; oxidizing brown haze (O₃ + PAN).',
          'Mechanism: UV splits NO₂ into NO + O; O + O₂ forms O₃. VOC-derived peroxy radicals (RO₂•) convert NO → NO₂ without destroying O₃, causing O₃ and PAN to accumulate.',
        ],
        equation: 'NO₂ + hν → NO + O   →   O + O₂ → O₃   (+ VOCs/RO₂• → PAN)',
      },
      blocks: [
        {
          type: 'heading',
          text: 'Difference Between Industrial and Photochemical Smog',
        },
        {
          type: 'table',
          caption: 'Table 3.4 — Comparison of Industrial (London) vs. Photochemical (Los Angeles) Smog',
          headers: ['Parameter', 'Industrial (Classical / London) Smog', 'Photochemical (Los Angeles) Smog'],
          rows: [
            ['Primary Pollutants', 'SO₂, smoke, soot/particulate matter, fog droplets.', 'NOₓ (NO, NO₂) and Volatile Organic Compounds (VOCs/hydrocarbons) from vehicle exhaust.'],
            ['Secondary Products', 'H₂SO₄ mist, sulfate aerosols.', 'Ground-level ozone (O₃), PAN (Peroxyacetyl Nitrate), aldehydes, HNO₃.'],
            ['Role of Sunlight', 'Not required; forms in low light.', 'Essential (photochemical initiation via UV).'],
            ['Climate / Season', 'Cold, damp, foggy winter mornings.', 'Warm, sunny, dry summer afternoons with temperature inversion.'],
            ['Chemical Nature', 'Reducing (acidic) smog.', 'Oxidizing smog.'],
            ['Appearance & Peak Time', 'Thick grey/black fog; peaks early morning.', 'Brownish-yellow irritating haze; peaks midday/afternoon.'],
            ['Major Health Effects', 'Bronchitis, asthma attacks, acid irritation.', 'Severe eye/throat irritation, lung tissue damage, rubber cracking, crop injury.'],
          ],
        },
        {
          type: 'heading',
          text: 'Mechanism of Photochemical Smog Formation',
        },
        {
          type: 'diagram',
          id: 'photochemical-smog',
          figureLabel: 'Fig. 3.5',
          caption: 'Photochemical smog cycle showing morning vehicle emissions (NOₓ + VOCs) transformed by UV sunlight into midday ground-level ozone (O₃) and Peroxyacetyl Nitrate (PAN).',
        },
        {
          type: 'equations',
          title: 'Key Photochemical Chain Reactions',
          items: [
            { label: '1. NO₂ Photolysis', equation: 'NO₂ + hν (UV)  →  NO + O (atomic oxygen)', note: 'Triggered by sunlight' },
            { label: '2. Ozone Formation', equation: 'O + O₂ + M  →  O₃ + M', note: 'M is a stabilizing third body (N₂/O₂)' },
            { label: '3. Natural Titration', equation: 'NO + O₃  →  NO₂ + O₂', note: 'Without VOCs, O₃ reaches low steady state' },
            { label: '4. VOC Intervention', equation: 'RH (VOC) + OH•  →  R• + H₂O   →   RO₂•', note: 'Peroxy radicals oxidize NO → NO₂ without destroying O₃!' },
            { label: '5. PAN Formation', equation: 'RCO₃• + NO₂  →  RCO₃NO₂  (PAN)', note: 'Strong lachrymator (eye irritant) & phytotoxin' },
          ],
        },
        {
          type: 'paragraph',
          text: 'Because peroxy radicals (RO₂•) derived from unburnt hydrocarbons convert NO back into NO₂ without consuming ozone, Step 3 is bypassed—causing ground-level O₃, aldehydes, and PAN to accumulate rapidly by midday until winds disperse the haze.',
        },
        {
          type: 'heading',
          text: 'Historical Episodes & Control Strategies',
        },
        {
          type: 'paragraph',
          text: 'The catastrophic Great Smog of London (December 1952), driven by coal smoke and SO₂ trapped under a cold winter inversion, caused an estimated 4,000–12,000 excess deaths and directly spurred the UK Clean Air Act (1956). Conversely, Los Angeles experienced persistent photochemical smog from rapid automotive growth surrounded by mountain basins. Controlling photochemical smog requires simultaneously curbing both NOₓ and VOC emissions via three-way catalytic converters, stringent vehicle standards (e.g., Bharat Stage VI in India), vapour recovery at fuel stations, cleaner fuels, and expanded electric public transit.',
        },
      ],
      keyTakeaways: [
        'Industrial smog = coal/SO₂/cold/wet/reducing; Photochemical smog = NOₓ/VOCs/sunlight/dry/oxidizing.',
        'VOCs break the natural NO–O₃ equilibrium, causing O₃ and PAN to spike at midday.',
      ],
    },
    {
      id: 'a3-q9',
      assignmentId: 3,
      number: 9,
      concept: 'Acid Rain & Its Impacts',
      subConcepts: [
        { label: '(a)', concept: 'Impacts on Living Systems (Aquatic, Forest, Microbes, Health)' },
        { label: '(b)', concept: 'Impacts on Non-living Systems (Marble Leprosy, Corrosion, Soil)' },
      ],
      question: 'Discuss the major impact of acid rain in living and nonliving system.',
      cos: ['CO5'],
      learningLevels: ['L2'],
      summary:
        'Acid rain (pH < 5.6) forms when atmospheric SO₂ and NOₓ oxidize into H₂SO₄ and HNO₃, damaging aquatic ecosystems, forests, soil microbes, human airways, metallic structures, and limestone/marble monuments.',
      twoMarkAnswer: {
        text: 'Acid rain (pH < 5.6) forms when atmospheric SO₂ and NOₓ convert into H₂SO₄ and HNO₃.',
        points: [
          'Living Systems: Acidifies lakes (fish kills via Al³⁺ toxicity), damages leaf cuticles/forests, inhibits soil microbes, and worsens asthma/bronchitis.',
          'Non-living Systems: Erodes marble/limestone monuments (“marble leprosy”, e.g., Taj Mahal), corrodes steel bridges/pipes, fades paints, and leaches soil nutrients (Ca²⁺, Mg²⁺).',
        ],
        equation: 'CaCO₃ + H₂SO₄ → CaSO₄·2H₂O (gypsum) + CO₂↑',
      },
      blocks: [
        {
          type: 'paragraph',
          text: 'Unpolluted rainwater is naturally slightly acidic (pH ≈ 5.6) because dissolved CO₂ forms weak carbonic acid (H₂CO₃). Acid rain (acid deposition—wet or dry) refers to precipitation with a pH below 5.6, typically ranging from 4.0 to 4.5, caused primarily by sulfur dioxide (SO₂) and nitrogen oxides (NOₓ) from coal power plants, smelters, and vehicles reacting with atmospheric water vapour and oxidants.',
        },
        {
          type: 'equations',
          title: 'Formation & Monument Corrosion Reactions',
          items: [
            { label: 'Sulfuric Acid', equation: '2SO₂ + O₂ + 2H₂O  →  2H₂SO₄', note: 'Accounts for ~60–70% of acidity' },
            { label: 'Nitric Acid', equation: '4NO₂ + O₂ + 2H₂O  →  4HNO₃', note: 'Accounts for ~30–40% of acidity' },
            { label: 'Marble Leprosy', equation: 'CaCO₃ + H₂SO₄  →  CaSO₄·2H₂O (gypsum) + CO₂↑', note: 'Flaking & yellowing of marble (e.g., Taj Mahal)' },
          ],
        },
        {
          type: 'heading',
          text: 'Impacts on Living Systems',
        },
        {
          type: 'list',
          items: [
            { label: 'Aquatic Ecosystems', text: 'Lowers lake and river pH below 5.0, killing fish eggs, fry, amphibians, and crustaceans. Acidic water leaches toxic Al³⁺ ions from catchment soils into streams, clogging fish gills.' },
            { label: 'Forests & Vegetation', text: 'Damages protective waxy leaf cuticles, causes chlorosis (yellowing), inhibits photosynthesis, reduces seed germination, and weakens trees against frost, drought, and fungal pests.' },
            { label: 'Soil Microorganisms', text: 'Inhibits beneficial nitrogen-fixing bacteria and decomposers, slowing nutrient cycling and overall soil fertility.' },
            { label: 'Human Health', text: 'Inhaling fine acidic sulfate and nitrate aerosols irritates eyes and respiratory tracts, aggravating asthma, bronchitis, and cardiovascular conditions. Indirectly, acidic drinking water can leach lead, copper, or zinc from plumbing pipes.' },
          ],
        },
        {
          type: 'heading',
          text: 'Impacts on Non-Living Systems',
        },
        {
          type: 'list',
          items: [
            { label: 'Historical Monuments & Stone Buildings', text: 'Reacts with calcium carbonate in marble, limestone, and sandstone to form soft soluble gypsum that washes away and peels (“marble leprosy”), famously threatening the Taj Mahal (Agra) and Parthenon (Athens).' },
            { label: 'Metals & Infrastructure', text: 'Accelerates rusting and corrosion of steel bridges, railway tracks, overhead transmission towers, vehicle bodies, and underground pipelines, increasing maintenance costs.' },
            { label: 'Paints, Glass & Textiles', text: 'Causes premature peeling, chalking, and fading of automotive and building paints, etching of stained glass, and weakening of leather/paper/textiles in archives.' },
            { label: 'Soil Chemistry', text: 'Leaches vital exchangeable plant nutrients (Ca²⁺, Mg²⁺, K⁺) deep below the root zone while mobilizing heavy metals (Cd, Pb, Al).' },
          ],
        },
        {
          type: 'heading',
          text: 'Indian Case Study & Mitigation Measures',
        },
        {
          type: 'paragraph',
          text: 'In India, concern over yellowing of the Taj Mahal’s white Makrana marble from nearby Mathura refinery and foundry SO₂ emissions led the Supreme Court to establish the Taj Trapezium Zone (TTZ, ~10,400 km²), mandating cleaner natural gas, relocation of polluting kilns, and stricter stack norms. Broadly, acid rain is prevented by installing Flue Gas Desulfurization (FGD) scrubbers in coal power plants, switching to low-sulfur fuels and renewables, fitting catalytic converters and Selective Catalytic Reduction (SCR) units to curb NOₓ, and liming severely acidified lakes as a temporary buffering measure.',
        },
      ],
      keyTakeaways: [
        'Acid rain threshold: pH < 5.6 due to H₂SO₄ and HNO₃.',
        'Living impacts: aquatic collapse (Al³⁺ toxicity), forest damage, asthma.',
        'Non-living impacts: marble leprosy (Taj Mahal), metallic corrosion, nutrient leaching.',
      ],
    },
    {
      id: 'a3-q10',
      assignmentId: 3,
      number: 10,
      concept: 'Environmental Legislations of India',
      subConcepts: [
        { label: '(i)', concept: 'Wildlife (Protection) Act, 1972 — Species & Protected Areas' },
        { label: '(ii)', concept: 'Water Act, 1974 — CPCB/SPCB & Effluent Control' },
        { label: '(iii)', concept: 'Air Act, 1981 — Air Standards & Emission Control' },
        { label: '(iv)', concept: 'Environment (Protection) Act, 1986 — Umbrella Governance' },
      ],
      question: 'Enlist 4 important environmental laws and their major objectives.',
      cos: ['CO6'],
      learningLevels: ['L2'],
      summary:
        'Four cornerstone Indian environmental statutes are the Wildlife (Protection) Act 1972, Water Act 1974, Air Act 1981, and Environment (Protection) Act 1986.',
      twoMarkAnswer: {
        points: [
          'Wildlife (Protection) Act, 1972: Protects wild species, bans hunting/trade, creates National Parks & Sanctuaries.',
          'Water Act, 1974: Prevents water pollution; created CPCB & SPCBs to regulate effluent discharge.',
          'Air Act, 1981: Controls air pollution (and noise via 1987 amendment) and sets emission standards.',
          'Environment (Protection) Act, 1986: Umbrella law coordinating agencies, standards, hazardous waste, and EIA.',
        ],
      },
      blocks: [
        {
          type: 'heading',
          text: 'Constitutional Mandate & Historical Context',
        },
        {
          type: 'paragraph',
          text: 'Guided by the 42nd Constitutional Amendment (1976)—which introduced Article 48A (directing the State to protect and improve the environment) and Article 51A(g) (making environmental protection a fundamental duty of every citizen)—India’s Parliament enacted a layered framework of environmental statutes to prevent pollution, conserve wildlife and forests, and regulate industrial development.',
        },
        {
          type: 'heading',
          text: 'Four Cornerstone Environmental Statutes',
        },
        {
          type: 'table',
          caption: 'Table 3.5 — Four foundational environmental legislations of India',
          headers: ['Environmental Law (Year)', 'Key Institutions', 'Major Objectives'],
          rows: [
            [
              '1. Wildlife (Protection) Act, 1972',
              'National & State Boards for Wildlife, Chief Wildlife Warden',
              'Protects wild animals, birds, and plants across graded schedules; bans hunting and illegal wildlife trade; empowers creation of National Parks, Wildlife Sanctuaries, and Conservation Reserves.',
            ],
            [
              '2. Water (Prevention and Control of Pollution) Act, 1974',
              'Central Pollution Control Board (CPCB) & State PCBs (SPCBs)',
              'Prevents and controls water pollution; maintains or restores wholesomeness of rivers, lakes, and groundwater; mandates prior Consent to Establish/Operate for industrial effluent discharge.',
            ],
            [
              '3. Air (Prevention and Control of Pollution) Act, 1981',
              'CPCB & SPCBs (extended mandate)',
              'Prevents, controls, and abates air pollution (including noise added via 1987 amendment); empowers states to declare Air Pollution Control Areas and enforce emission/ambient air quality standards.',
            ],
            [
              '4. Environment (Protection) Act, 1986',
              'Central Government / MoEFCC, CPCB, designated authorities',
              'Serves as umbrella legislation enacted after the 1984 Bhopal Gas Tragedy to protect and improve overall environmental quality, coordinate agencies, set discharge standards, and regulate hazardous substances and EIA.',
            ],
          ],
        },
        {
          type: 'heading',
          text: 'Supporting Statutes & Judicial Enforcement',
        },
        {
          type: 'paragraph',
          text: 'These four core laws are reinforced by companion statutes including the Forest (Conservation) Act, 1980 (checking diversion of forest land for non-forest projects), the Biological Diversity Act, 2002 (governing access and benefit-sharing), and the National Green Tribunal (NGT) Act, 2010 (creating a specialized fast-track court for environmental disputes). Together, they operationalize key jurisprudence principles such as the Polluter Pays Principle, the Precautionary Principle, and Public Trust Doctrine.',
        },
      ],
      keyTakeaways: [
        'Memorize years accurately: Wildlife (1972), Water (1974), Air (1981), EPA (1986).',
        'Water Act 1974 established CPCB and SPCBs; EPA 1986 acts as the umbrella statute.',
      ],
    },
    {
      id: 'a3-q11',
      assignmentId: 3,
      number: 11,
      concept: 'Environment (Protection) Act, 1986',
      subConcepts: [
        { label: '(a)', concept: 'Objectives (Post-Bhopal Umbrella Law, Article 253)' },
        { label: '(b)', concept: 'Functions & Powers (Sec. 3, 5, 6, 10–11, 15 & Citizen Suit Sec. 19)' },
      ],
      question: 'Discuss the objective and function of environmental protection act 1986',
      cos: ['CO6'],
      learningLevels: ['L1'],
      summary:
        'Enacted under Article 253 following the 1984 Bhopal Gas Tragedy, the Environment (Protection) Act, 1986 is India’s umbrella legislation empowering the Central Government to set standards, regulate hazardous waste, close polluting units, and notify EIA rules.',
      twoMarkAnswer: {
        text: 'Enacted after the 1984 Bhopal Gas Tragedy under Article 253 as India’s umbrella environmental law.',
        points: [
          'Objectives: Protect and improve air, water, and land quality; prevent hazards; coordinate central/state agencies.',
          'Key Functions: Set emission/effluent standards & EIA rules (Sec. 3); order closure or power/water cutoff of polluters (Sec. 5); regulate hazardous waste (Sec. 6); inspect/sample (Sec. 10–11); penalties & citizen suits with 60-day notice (Sec. 15, 19).',
        ],
      },
      blocks: [
        {
          type: 'heading',
          text: 'Background',
        },
        {
          type: 'paragraph',
          text: 'The Environment (Protection) Act, 1986 (EPA 1986) was enacted by Parliament under Article 253 of the Constitution to implement the decisions of the 1972 UN Stockholm Conference on the Human Environment and to fill critical legislative gaps exposed by the catastrophic 1984 Bhopal Gas Tragedy. It comprises 26 sections across 4 chapters and serves as India’s overarching “umbrella” environmental law.',
        },
        {
          type: 'heading',
          text: 'Major Objectives',
        },
        {
          type: 'list',
          items: [
            { text: 'Protect and improve the overall quality of air, water, and land as an integrated whole.' },
            { text: 'Prevent environmental hazards to human beings, other living creatures, plants, and property.' },
            { text: 'Establish a strong central authority to coordinate the fragmented actions of existing state and central agencies (Water/Air Acts).' },
            { text: 'Provide stringent, deterrent penalties for environmental polluters and violators.' },
            { text: 'Safeguard regulation of handling, transport, storage, and disposal of hazardous substances.' },
          ],
        },
        {
          type: 'heading',
          text: 'Core Functions & Powers of the Central Government',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            { label: 'Section 3 — General Measures & Standard Setting', text: 'Empowers the Central Government to plan nationwide environmental programmes, lay down ambient quality standards and effluent/emission limits, restrict or prohibit industries in ecologically fragile zones (e.g., CRZ, Eco-Sensitive Zones), and frame EIA Notification rules.' },
            { label: 'Section 5 — Power to Issue Binding Directions', text: 'Directly issue written orders to any industry, officer, or authority including the closure, prohibition, or regulation of operations, or stoppage of electricity, water, or other essential services.' },
            { label: 'Section 6 — Rules for Hazardous Waste & Pollution Control', text: 'Formulate binding rules on maximum permissible pollutant concentrations, hazardous waste management, MSW rules, e-waste rules, plastic waste rules, and noise limits.' },
            { label: 'Sections 10 & 11 — Inspection & Sampling', text: 'Authorized officers may enter premises, inspect equipment/records, and take air, water, or soil samples for legal laboratory analysis.' },
            { label: 'Sections 15 & 16 — Penalties & Corporate Liability', text: 'Specifies imprisonment up to 5 years (extendable to 7 years on continuing default) and/or heavy fines; holds company directors/heads personally liable unless they prove lack of knowledge or due diligence.' },
            { label: 'Section 19 — Citizen’s Suit Provision', text: 'Enables any private citizen to file a legal complaint against a polluter after serving a 60-day prior notice to the designated government authority.' },
          ],
        },
        {
          type: 'heading',
          text: 'Major Rules Notified Under EPA 1986 & Significance',
        },
        {
          type: 'paragraph',
          text: 'EPA 1986 functions primarily as enabling legislation under which the Central Government issues detailed subordinate rules that adapt to emerging environmental challenges without requiring fresh parliamentary acts. Major notifications framed under the Act include the Hazardous and Other Wastes Rules (2016), Solid Waste Management Rules (2016), E-Waste Management Rules (2022), Plastic Waste Management Rules (2016, amended), Bio-Medical Waste Rules (2016), Noise Pollution Rules (2000), Coastal Regulation Zone (CRZ) Notifications, and the EIA Notification (2006). Because Section 24 grants EPA 1986 overriding effect where conflicts arise with older laws, it remains the central pillar of Indian environmental governance.',
        },
      ],
      keyTakeaways: [
        'Enacted post-Bhopal Gas Tragedy (1984) under Article 253 to implement the 1972 Stockholm Declaration.',
        'Empowers closure/power-cut orders (Sec. 5), hazardous waste/EIA rules (Sec. 3 & 6), and citizen suits (Sec. 19).',
      ],
    },
    {
      id: 'a3-q12',
      assignmentId: 3,
      number: 12,
      concept: 'EIA Approval Procedure',
      subConcepts: [
        { label: '(a)', concept: 'Screening (Cat A/B1/B2), Scoping (ToR) & Draft EIA/EMP' },
        { label: '(b)', concept: 'Public Hearing, Appraisal (EAC/SEAC), EC & Monitoring' },
      ],
      question: 'Using a schematic diagram, explain the EIA approval procedure for a newly proposed project.',
      cos: ['CO6'],
      learningLevels: ['L1'],
      hasDiagram: true,
      summary:
        'Under India’s EIA Notification 2006, proposed projects progress through Screening (Category A / B1 / B2), Scoping (ToR), Baseline & Draft EIA, Public Consultation, Final EIA, Expert Appraisal (EAC/SEAC), Environmental Clearance Decision, and Post-EC Monitoring.',
      twoMarkAnswer: {
        text: 'Under India’s EIA Notification 2006 (EPA 1986), new projects follow sequential Environmental Clearance steps:',
        points: [
          '1. Screening: Categorize into Cat A (Central MoEFCC/EAC) or Cat B1/B2 (State SEIAA/SEAC; B2 exempt).',
          '2. Scoping & Draft EIA: Define Terms of Reference (ToR), collect baseline data, and prepare Draft EIA/EMP.',
          '3. Public Hearing → Final EIA: SPCB conducts public consultation; proponent submits Final EIA.',
          '4. Appraisal → EC → Monitoring: EAC/SEAC reviews → Grant/Reject Clearance → 6-monthly compliance reports.',
        ],
      },
      blocks: [
        {
          type: 'paragraph',
          text: 'Environmental Impact Assessment (EIA) is a systematic predictive tool used to identify, evaluate, and mitigate potential environmental, ecological, social, and health impacts of a proposed industrial or infrastructure project before construction begins. In India, it is legally governed by the EIA Notification, 2006 issued under the Environment (Protection) Act, 1986.',
        },
        {
          type: 'diagram',
          id: 'eia-procedure',
          figureLabel: 'Fig. 3.6',
          caption: 'Sequential Environmental Impact Assessment (EIA) and Environmental Clearance (EC) approval procedure under India’s EIA Notification, 2006.',
        },
        {
          type: 'heading',
          text: 'Step-by-Step EIA Approval Procedure',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            {
              label: 'Stage 1: Screening (Applicability & Categorization)',
              text: 'Determines whether a project requires full EIA based on its scale and pollution potential. Category A projects (high impact, e.g., large thermal plants, major mines) go directly to the Central MoEFCC & Expert Appraisal Committee (EAC). Category B projects go to State Authorities (SEIAA/SEAC) and are screened into B1 (requires full EIA) or B2 (exempt from EIA/public hearing; appraised on Form-1).',
            },
            {
              label: 'Stage 2: Scoping & Terms of Reference (ToR)',
              text: 'The EAC (for Cat A) or SEAC (for Cat B1) defines comprehensive Terms of Reference specifying exact environmental parameters, study radius (usually 10 km), and key issues the EIA report must address.',
            },
            {
              label: 'Stage 3: Baseline Study & Draft EIA Report',
              text: 'Accredited consultants collect one non-monsoon season (or full year) of baseline data on air, water, soil, noise, ecology, and socio-economics, predict project impacts, formulate an Environmental Management Plan (EMP), and prepare a Draft EIA + Executive Summary.',
            },
            {
              label: 'Stage 4: Public Consultation (Public Hearing)',
              text: 'Conducted by the State Pollution Control Board (SPCB) at or near the project site (with 30 days prior notice) so local affected communities and stakeholders can raise concerns, supplemented by written public comments.',
            },
            {
              label: 'Stage 5: Final EIA & EMP Submission',
              text: 'The project proponent formally incorporates public hearing proceedings, answers objections, updates mitigation commitments, and submits the Final EIA/EMP report to the regulatory authority.',
            },
            {
              label: 'Stage 6: Appraisal by EAC / SEAC',
              text: 'Independent subject-matter experts rigorously scrutinize technical feasibility, pollution control systems, greenbelt plans, and health/disaster risk assessments before recommending grant or rejection (normally within 60 days).',
            },
            {
              label: 'Stage 7: Decision & Environmental Clearance (EC)',
              text: 'MoEFCC (Cat A) or SEIAA (Cat B) grants Environmental Clearance with binding conditions, or rejects the proposal with stated reasons (typically within 45 days of appraisal recommendation).',
            },
            {
              label: 'Stage 8: Post-EC Compliance Monitoring',
              text: 'During construction and operation, the proponent must submit mandatory six-monthly compliance reports; regional offices verify adherence to air, water, noise, and rehabilitation conditions.',
            },
          ],
        },
        {
          type: 'heading',
          text: 'Significance, Limitations & Evolution of EIA in India',
        },
        {
          type: 'paragraph',
          text: 'India first made Environmental Clearance mandatory in 1994 before overhauling the framework via the EIA Notification, 2006 to decentralize Category B appraisal to state-level authorities (SEIAA/SEAC). When properly executed, EIA prevents irreversible ecological damage, integrates public participation into infrastructure planning, and anchors enforceable pollution-control conditions. Common practical challenges cited by researchers include short public consultation windows, consultant conflicts of interest when hired directly by project proponents, incomplete baseline data coverage across seasons, and weak post-EC field monitoring by understaffed regional offices.',
        },
      ],
      keyTakeaways: [
        '4 statutory core stages in EIA 2006: Screening → Scoping → Public Consultation → Appraisal.',
        'Category A = MoEFCC/EAC (Central); Category B = SEIAA/SEAC (State; B1 needs EIA, B2 exempt).',
        'Post-EC monitoring ensures binding EMP mitigation measures are actually executed.',
      ],
    },
  ],
};
