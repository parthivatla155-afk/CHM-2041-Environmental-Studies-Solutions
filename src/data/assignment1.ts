import type { Assignment } from '../types/solutions';

export const assignment1: Assignment = {
  id: 1,
  title: 'Assignment 1',
  shortTitle: 'Assignment 1',
  topic: 'Introduction to Environmental Studies, Ecosystem and Biodiversity',
  academicYear: '2026–27',
  sourcePdf: '/assets/aistudio/ASSIGMENT_1__IES_CHM_2024_3RD_Sem_2026-27_b2de4a39.pdf',
  questions: [
    {
      id: 'a1-q1',
      assignmentId: 1,
      number: 1,
      concept: 'Multidisciplinary Nature of Environmental Studies',
      subConcepts: [
        { label: '(a)', concept: 'Integration of Pure Sciences, Engineering & Humanities' },
        { label: '(b)', concept: 'Applied Urban Problem-Solving (Law, Economics & Tech)' },
      ],
      question: 'Justify environmental studies is multidisciplinary in nature.',
      cos: ['CO1'],
      learningLevels: ['L1'],
      summary:
        'Environmental studies integrates natural sciences, engineering, social sciences, law, and economics because environmental challenges have interconnected physical, biological, and human dimensions.',
      twoMarkAnswer: {
        text: 'Environmental studies is multidisciplinary because environmental problems involve interconnected physical, biological, engineering, and social factors that no single field can solve alone.',
        points: [
          'Pure Sciences (Biology, Chemistry, Physics): Explain ecosystems, pollutant chemistry, thermodynamics, and meteorology.',
          'Engineering & Math: Design control devices (STPs, ESPs), renewable energy, and dispersion/GIS models.',
          'Humanities & Law: Address economics, public awareness, and legislation (e.g., EPA 1986, EIA).',
        ],
      },
      blocks: [
        {
          type: 'paragraph',
          text: 'Environmental Studies deals with the physical, chemical, biological, social, and cultural interactions between humans and the environment. Because no single academic discipline can independently explain or solve complex issues such as climate change, water pollution, biodiversity loss, or resource depletion, environmental studies is inherently multidisciplinary.',
        },
        {
          type: 'heading',
          text: 'Contributions of Major Disciplines',
        },
        {
          type: 'table',
          caption: 'Table 1.1 — Role of allied disciplines in environmental studies',
          headers: ['Discipline', 'Core Contribution to Environmental Studies'],
          rows: [
            ['Biology, Botany & Zoology', 'Explains ecosystems, food webs, biodiversity, habitat requirements, and bio-indicators of pollution.'],
            ['Chemistry & Biochemistry', 'Studies chemical pollutants, reaction pathways (acid rain, ozone depletion), biogeochemical cycles, and water/air chemistry.'],
            ['Physics & Earth Sciences', 'Explains energy flow, thermodynamics, meteorology, atmospheric circulation, hydrology, soil formation, and remote sensing.'],
            ['Engineering & Technology', 'Designs wastewater treatment plants, electrostatic precipitators, renewable energy systems, clean technologies, and waste management infrastructure.'],
            ['Mathematics & Computer Science', 'Enables pollutant dispersion modelling, population forecasting, GIS mapping, statistical data analysis, and climate simulations.'],
            ['Economics & Management', 'Quantifies cost-benefit ratios, resource valuation, carbon trading, green accounting, and sustainable supply chains.'],
            ['Sociology, Geography & Ethics', 'Addresses population growth, environmental justice, public awareness, traditional ecological knowledge, and conservation ethics.'],
            ['Law & Political Science', 'Formulates and enforces environmental acts (e.g., EPA 1986), international treaties (Paris Agreement, Montreal Protocol), and EIA governance.'],
            ['Medicine & Public Health', 'Evaluates epidemiology, toxicity, dose-response relationships, and health impacts of contaminated air, water, and food.'],
          ],
        },
        {
          type: 'callout',
          title: 'Illustrative Example: Controlling Urban Air Pollution',
          body: 'Solving smog in a metropolitan city requires chemistry to identify NOx and VOCs, atmospheric physics to model inversion layers, mechanical engineering to improve combustion and catalytic converters, economics to price congestion, sociology to promote public transit, and law to enforce emission standards such as Bharat Stage VI.',
        },
        {
          type: 'heading',
          text: 'Scope & Historical Emergence',
        },
        {
          type: 'paragraph',
          text: 'Modern environmental studies emerged as an organized academic field during the 1960s and 1970s in response to visible industrial pollution, pesticide toxicity (highlighted by Rachel Carson’s Silent Spring, 1962), and the 1972 United Nations Conference on the Human Environment in Stockholm. Unlike traditional single-discipline sciences that isolate variables in a laboratory, environmental studies examines coupled human–natural systems across local, regional, and planetary scales.',
        },
        {
          type: 'heading',
          text: 'Applied Integration & Significance',
        },
        {
          type: 'paragraph',
          text: 'Therefore, environmental studies acts as an umbrella discipline that synthesizes theoretical principles from pure sciences, practical tools from engineering, and regulatory frameworks from the humanities. In India, the Supreme Court directed mandatory undergraduate instruction in environmental studies (following M. C. Mehta v. Union of India, 1991) to cultivate ecologically literate citizens and engineers capable of designing sustainable infrastructure and policy.',
        },
      ],
      keyTakeaways: [
        'Environmental problems span ecological, chemical, physical, economic, social, and legal domains.',
        'Pure sciences explain the cause; engineering builds the remedy; law and economics govern implementation.',
      ],
    },
    {
      id: 'a1-q2',
      assignmentId: 1,
      number: 2,
      concept: 'Vertical Structure of the Atmosphere',
      subConcepts: [
        { label: '(a)', concept: 'Atmospheric Stratification & Temperature Lapse Rate' },
        { label: '(b)', concept: 'Significance of Layers (Weather, Ozone, Meteors, Ionosphere)' },
      ],
      question: 'Discuss vertical structure of atmosphere and significance of each layer with suitable diagram.',
      cos: ['CO1'],
      learningLevels: ['L1'],
      hasDiagram: true,
      summary:
        'Based on vertical temperature gradients, the atmosphere is divided into five concentric layers: troposphere, stratosphere, mesosphere, thermosphere (ionosphere), and exosphere.',
      twoMarkAnswer: {
        text: 'Based on temperature variation with altitude, the atmosphere has five layers separated by pauses:',
        points: [
          'Troposphere (0–12 km): Contains ~75% mass; weather, clouds, and life occur here (−6.5 °C/km lapse rate).',
          'Stratosphere (12–50 km): Houses the ozone layer (15–35 km) that absorbs harmful UV radiation; ideal for jets.',
          'Mesosphere (50–85 km): Coldest layer (−90 °C); burns up incoming meteors.',
          'Thermosphere (85–500 km) & Exosphere (>500 km): Ionosphere reflects radio waves and forms auroras; exosphere merges into outer space.',
        ],
      },
      blocks: [
        {
          type: 'paragraph',
          text: 'The atmosphere is the gaseous envelope surrounding the Earth, extending up to roughly 10,000 km above sea level. Nearly 99% of its total mass lies within the lowest 32 km. On the basis of how temperature varies with altitude (lapse rate), the atmosphere is divided into five distinct layers separated by thin transition boundaries known as pauses.',
        },
        {
          type: 'diagram',
          id: 'atmosphere-layers',
          figureLabel: 'Fig. 1.1',
          caption: 'Vertical temperature profile and layered structure of the Earth’s atmosphere showing approximate altitudes, pauses, and key phenomena.',
        },
        {
          type: 'heading',
          text: 'Layers and Their Environmental Significance',
        },
        {
          type: 'table',
          caption: 'Table 1.2 — Summary of atmospheric layers and significance',
          headers: ['Layer', 'Altitude Range', 'Temperature Trend', 'Key Significance'],
          rows: [
            [
              'Troposphere',
              '0 – 8 km (poles) to 18 km (equator); avg. ~12 km',
              'Decreases with altitude (~6.5 °C/km, normal lapse rate) from +15 °C to −56 °C',
              'Contains ~75–80% of atmospheric mass and nearly all water vapour. Site of all weather phenomena (clouds, rain, storms, winds), biological respiration, and conventional commercial aviation.',
            ],
            [
              'Stratosphere',
              '~12 – 50 km',
              'Increases with altitude (−56 °C to ~0 °C) due to UV absorption by ozone',
              'Houses the ozone layer (15–35 km) which absorbs harmful solar UV-B and UV-C radiation, protecting terrestrial life. Calm, dry, turbulence-free air makes it ideal for supersonic and long-haul jet cruising.',
            ],
            [
              'Mesosphere',
              '50 – 85 km',
              'Decreases sharply with altitude (~0 °C down to −90 °C)',
              'Coldest layer of the atmosphere. Burns up most incoming meteoroids through atmospheric friction, protecting the Earth’s surface. Hosts rare noctilucent clouds.',
            ],
            [
              'Thermosphere (Ionosphere)',
              '85 – 500/600 km',
              'Increases rapidly (+500 °C to >1,500 °C) from absorption of solar X-rays and EUV',
              'Gas molecules are ionized by solar radiation, forming the ionosphere (D, E, F layers) which reflects high-frequency radio waves for long-distance communication. Site of auroras (Aurora Borealis/Australis) and Low Earth Orbit satellites including the ISS.',
            ],
            [
              'Exosphere',
              '500/600 – ~10,000 km',
              'Very high kinetic temperature, extremely low density',
              'Gradual transition into outer space dominated by light gases (hydrogen and helium). Satellites orbit with negligible atmospheric drag.',
            ],
          ],
        },
        {
          type: 'heading',
          text: 'Boundary Pauses & Atmospheric Mixing',
        },
        {
          type: 'paragraph',
          text: 'Each atmospheric layer is capped by a thin isothermal boundary zone—the tropopause, stratopause, and mesopause—where the temperature gradient reverses sign. These pauses function as thermal lids that dampen rapid vertical convection and restrict the transfer of water vapour, aerosols, and pollutants between adjacent layers. Notably, the troposphere contains almost all weather and cloud systems because water vapour condenses beneath the cold tropopause, whereas long-lived halocarbons such as CFCs require decades to diffuse upward into the stratosphere.',
        },
        {
          type: 'paragraph',
          text: 'Beyond thermal stratification, atmospheric scientists also classify the atmosphere by composition into the homosphere (surface to ~80–100 km, where turbulence keeps N₂ at ~78%, O₂ at ~21%, Ar at ~0.93%, and trace gases well mixed) and the heterosphere (above ~100 km, where molecular diffusion separates gases by atomic weight into layered zones of N₂, O, He, and H).',
        },
      ],
      keyTakeaways: [
        'Troposphere: weather, life support, lapse rate −6.5 °C/km.',
        'Stratosphere: ozone shield (UV absorption), temperature inversion.',
        'Mesosphere: coldest layer, burns meteors.',
        'Thermosphere/Ionosphere: radio wave reflection, auroras, ISS orbit.',
      ],
    },
    {
      id: 'a1-q3',
      assignmentId: 1,
      number: 3,
      concept: 'Food Chain & Its Types',
      subConcepts: [
        { label: '(a)', concept: 'Definition of Food Chain & Trophic Energy Transfer' },
        { label: '(b)', concept: 'Grazing (GFC), Detritus (DFC) & Parasitic Chains with Examples' },
      ],
      question: 'Define food chain. Write the types of food chain with example.',
      cos: ['CO1'],
      learningLevels: ['L1'],
      summary:
        'A food chain is the linear sequence of organisms transferring food energy through successive trophic levels; the two primary types are Grazing Food Chain (GFC) and Detritus Food Chain (DFC).',
      twoMarkAnswer: {
        text: 'A food chain is the linear transfer of food energy from producers to successive consumers through eating and being eaten.',
        points: [
          'Grazing Food Chain (GFC): Starts from living green plants. Example: Grass → Grasshopper → Frog → Snake → Hawk.',
          'Detritus Food Chain (DFC): Starts from dead organic matter. Example: Dead leaves → Earthworm/Bacteria → Bird → Snake.',
          'Parasitic Food Chain (minor type): Energy moves from larger hosts to smaller parasites. Example: Tree → Bird → Lice → Bacteria.',
        ],
      },
      blocks: [
        {
          type: 'heading',
          text: 'Definition',
        },
        {
          type: 'paragraph',
          text: 'A food chain is the linear sequence of organisms in an ecosystem through which nutrients and chemical energy are transferred in the form of food, from producers (autotrophs) to successive levels of consumers (heterotrophs), by the repeated process of eating and being eaten. Each step in a food chain is called a trophic level.',
        },
        {
          type: 'heading',
          text: 'Types of Food Chains',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            {
              label: 'Grazing Food Chain (GFC)',
              text: 'Starts directly from living green plants or photosynthetic algae (primary producers), proceeds to grazing herbivores (primary consumers), and then to carnivores (secondary and tertiary consumers). It depends directly on solar radiation and is the dominant pathway for energy flow in aquatic ecosystems.',
            },
            {
              label: 'Detritus Food Chain (DFC)',
              text: 'Begins with dead organic matter (detritus—fallen leaves, dead bodies, animal excreta). Detritivores and decomposers (bacteria, fungi, earthworms, springtails) break down the organic material and are in turn consumed by small predators. DFC accounts for a larger fraction of energy flow in mature terrestrial forest ecosystems.',
            },
            {
              label: 'Parasitic Food Chain (Auxiliary Type)',
              text: 'Energy flows from larger host organisms to progressively smaller parasites living on or inside them (e.g., Tree → Fruit-eating birds → Lice/Bugs → Hyper-parasitic protozoa/bacteria). Unlike GFC, the body size of organisms decreases at higher trophic levels.',
            },
          ],
        },
        {
          type: 'table',
          caption: 'Table 1.3 — Representative examples of each food chain type',
          headers: ['Type', 'Ecosystem', 'Example Sequence'],
          rows: [
            ['Grazing (GFC)', 'Grassland', 'Grass → Grasshopper → Frog → Snake → Hawk'],
            ['Grazing (GFC)', 'Pond / Aquatic', 'Phytoplankton → Zooplankton → Small fish → Large fish → Heron'],
            ['Grazing (GFC)', 'Forest', 'Leaves/Shrubs → Deer → Tiger'],
            ['Detritus (DFC)', 'Mangrove / Forest Floor', 'Dead fallen leaves → Earthworm / Bacteria & Fungi → Small bird / Beetle → Frog / Snake'],
            ['Parasitic', 'Terrestrial', 'Tree → Bird → Ectoparasite (tick/louse) → Bacteria'],
          ],
        },
        {
          type: 'heading',
          text: 'Interconnection into Food Webs & Ecological Significance',
        },
        {
          type: 'paragraph',
          text: 'In natural ecosystems, grazing and detritus food chains rarely operate in isolation; they interconnect at multiple trophic levels to form a complex food web. Most consumers exhibit dietary flexibility (omnivory or prey switching), meaning that if one prey species declines, predators can shift to alternatives—greatly increasing ecosystem stability and resilience against disturbance.',
        },
        {
          type: 'paragraph',
          text: 'Food chain length is generally limited to four or five trophic links because roughly 90% of chemical energy is dissipated as respiratory heat at each transfer (Lindeman’s 10% Law). Studying food chains also reveals how persistent toxicants (e.g., DDT, methylmercury) concentrate at apex trophic levels through biomagnification, making top predators sensitive bio-indicators of environmental contamination.',
        },
      ],
      keyTakeaways: [
        'GFC starts with living green plants; dominant in aquatic systems.',
        'DFC starts with dead organic matter; dominant in forest/terrestrial systems.',
        'Energy transfers unidirectionally along trophic levels.',
      ],
    },
    {
      id: 'a1-q4',
      assignmentId: 1,
      number: 4,
      concept: 'Biogeochemical Cycles & Nitrogen Cycle',
      subConcepts: [
        { label: '(a)', concept: 'Biogeochemical Cycle (Gaseous vs. Sedimentary)' },
        { label: '(b)', concept: 'Nitrogen Cycle (Fixation, Nitrification, Assimilation, Ammonification, Denitrification)' },
      ],
      question: 'Define biogeocycle and discuss nitrogen cycle with suitable schematic diagram.',
      cos: ['CO1'],
      learningLevels: ['L2'],
      hasDiagram: true,
      summary:
        'A biogeochemical cycle describes the cyclic movement of essential chemical elements between biotic and abiotic spheres. The nitrogen cycle moves N₂ through fixation, nitrification, assimilation, ammonification, and denitrification.',
      twoMarkAnswer: {
        text: 'A biogeochemical cycle is the cyclic movement of essential elements (C, N, P, O) between biotic (living) and abiotic (air, soil, water) components.',
        points: [
          'Nitrogen Fixation: Atmospheric N₂ (78%) → NH₃/NH₄⁺ via Rhizobium, Azotobacter, lightning, or Haber–Bosch.',
          'Nitrification & Assimilation: Nitrosomonas (NH₄⁺ → NO₂⁻) and Nitrobacter (NO₂⁻ → NO₃⁻); plants absorb NO₃⁻ to build proteins.',
          'Ammonification & Denitrification: Decomposers return organic N to NH₄⁺; Pseudomonas reduces NO₃⁻ back to N₂ gas.',
        ],
        equation: 'N₂ → NH₄⁺ → NO₂⁻ → NO₃⁻ → (Plants) → Organic N → NH₄⁺  |  NO₃⁻ → N₂↑',
      },
      blocks: [
        {
          type: 'heading',
          text: 'Definition of Biogeochemical Cycle (Biogeocycle)',
        },
        {
          type: 'paragraph',
          text: 'A biogeochemical cycle (biogeocycle) is the continuous, cyclic pathway through which essential chemical elements (such as carbon, nitrogen, phosphorus, sulfur, and water) circulate between the living (biotic: plants, animals, microbes) and non-living (abiotic: atmosphere, lithosphere, hydrosphere) components of the biosphere. They are classified as gaseous cycles (e.g., C, N, O) and sedimentary cycles (e.g., P, S).',
        },
        {
          type: 'heading',
          text: 'The Nitrogen Cycle',
        },
        {
          type: 'paragraph',
          text: 'Nitrogen constitutes about 78% of the Earth’s atmosphere by volume and is a vital building block of amino acids, proteins, enzymes, chlorophyll, and nucleic acids (DNA/RNA). However, atmospheric dinitrogen (N₂) contains a very strong triple covalent bond (N≡N) and cannot be absorbed directly by most plants or animals. It must first be converted into biologically usable forms (NH₄⁺, NO₃⁻) through five key stages.',
        },
        {
          type: 'diagram',
          id: 'nitrogen-cycle',
          figureLabel: 'Fig. 1.2',
          caption: 'Schematic representation of the terrestrial and atmospheric nitrogen cycle illustrating all five transformation steps.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            {
              label: 'Nitrogen Fixation',
              text: 'Conversion of inert atmospheric N₂ into ammonia (NH₃) or ammonium ions (NH₄⁺). Occurs via (a) Biological fixation by symbiotic bacteria (Rhizobium in legume root nodules), free-living bacteria (Azotobacter, Clostridium), and cyanobacteria (Anabaena, Nostoc); (b) Atmospheric fixation by lightning converting N₂ + O₂ → NO/NO₂; and (c) Industrial fixation by the Haber–Bosch process (N₂ + 3H₂ → 2NH₃) for fertilizers.',
            },
            {
              label: 'Nitrification',
              text: 'Two-step aerobic oxidation of ammonium into nitrate in soil by chemoautotrophic bacteria. First, Nitrosomonas oxidizes NH₄⁺ to nitrite (NO₂⁻); second, Nitrobacter oxidizes NO₂⁻ to nitrate (NO₃⁻), the preferred form absorbed by plants.',
            },
            {
              label: 'Assimilation',
              text: 'Plant roots absorb NO₃⁻ and NH₄⁺ ions and incorporate nitrogen into organic molecules (amino acids, proteins, nucleic acids). Animals obtain organic nitrogen by feeding on plants or other animals.',
            },
            {
              label: 'Ammonification (Mineralization)',
              text: 'When plants and animals die or excrete waste (urea, uric acid), decomposer bacteria (Bacillus, Proteus) and fungi convert complex organic nitrogen compounds back into ammonia (NH₃) and ammonium (NH₄⁺).',
            },
            {
              label: 'Denitrification',
              text: 'Under anaerobic conditions (waterlogged soils, deep sediments), denitrifying bacteria such as Pseudomonas and Thiobacillus reduce NO₃⁻ back to gaseous N₂ (and minor N₂O), returning nitrogen to the atmosphere and closing the cycle.',
            },
          ],
        },
        {
          type: 'equations',
          title: 'Key Chemical Transformations',
          items: [
            { label: 'Fixation', equation: 'N₂ + 8H⁺ + 8e⁻ + 16ATP  →  2NH₃ + H₂ + 16ADP + 16Pᵢ', note: 'Catalyzed by nitrogenase' },
            { label: 'Nitrification (Step 1)', equation: '2NH₄⁺ + 3O₂  →  2NO₂⁻ + 4H⁺ + 2H₂O', note: 'Nitrosomonas' },
            { label: 'Nitrification (Step 2)', equation: '2NO₂⁻ + O₂  →  2NO₃⁻', note: 'Nitrobacter' },
            { label: 'Denitrification', equation: '2NO₃⁻ + 10e⁻ + 12H⁺  →  N₂↑ + 6H₂O', note: 'Pseudomonas (anaerobic)' },
          ],
        },
        {
          type: 'heading',
          text: 'Human Perturbation of the Nitrogen Cycle',
        },
        {
          type: 'paragraph',
          text: 'Since the early 20th century, industrial ammonia synthesis via the Haber–Bosch process, widespread cultivation of nitrogen-fixing legumes, and high-temperature fossil-fuel combustion have more than doubled the rate of reactive nitrogen entering terrestrial and aquatic ecosystems. Excess nitrate leaching from agricultural fields contaminates groundwater (causing methemoglobinemia or “blue baby syndrome”) and drives eutrophication in lakes and coastal dead zones, while nitrous oxide (N₂O) released during denitrification acts as both a potent greenhouse gas and a stratospheric ozone-depleting substance.',
        },
      ],
      keyTakeaways: [
        'Atmospheric N₂ (78%) is unusable due to its strong N≡N triple bond.',
        'Five stages: Fixation → Nitrification → Assimilation → Ammonification → Denitrification.',
        'Key microbes: Rhizobium/Azotobacter (fixation), Nitrosomonas & Nitrobacter (nitrification), Pseudomonas (denitrification).',
      ],
    },
    {
      id: 'a1-q5',
      assignmentId: 1,
      number: 5,
      concept: 'Energy Flow & Laws of Thermodynamics',
      subConcepts: [
        { label: '(a)', concept: 'Unidirectional Energy Flow & Lindeman’s 10% Law' },
        { label: '(b)', concept: '1st Law (Energy Conservation) & 2nd Law (Entropy Loss)' },
      ],
      question:
        'Discuss energy flow in an ecosystem with a schematic diagram. Justify energy flow in an ecosystem follows the 1st and 2nd laws of thermodynamics.',
      cos: ['CO1'],
      learningLevels: ['L2'],
      hasDiagram: true,
      summary:
        'Energy moves unidirectionally from the sun through trophic levels, losing roughly 90% as metabolic heat at each transfer (Lindeman’s 10% Law), strictly obeying both laws of thermodynamics.',
      twoMarkAnswer: {
        text: 'Energy flows unidirectionally from Sun → Producers → Herbivores → Carnivores, transferring only ~10% to the next trophic level (Lindeman’s 10% Law).',
        points: [
          '1st Law (Conservation): Energy is neither created nor destroyed; plants convert solar energy into chemical energy (glucose), which transfers as biomass, work, and heat.',
          '2nd Law (Entropy): No transfer is 100% efficient—~90% degrades to non-reusable respiratory heat at each step, increasing entropy and preventing energy recycling.',
        ],
      },
      blocks: [
        {
          type: 'paragraph',
          text: 'Energy flow is the movement of energy through an ecosystem’s trophic hierarchy. Unlike nutrients, which recycle repeatedly, energy flows strictly unidirectionally and cannot be reused once dissipated as heat. Solar radiation is the ultimate source of energy for almost all ecosystems (excluding deep-sea hydrothermal vents).',
        },
        {
          type: 'diagram',
          id: 'energy-flow',
          figureLabel: 'Fig. 1.3',
          caption: 'Unidirectional box-and-pipe model of energy flow illustrating Lindeman’s 10% Law and progressive metabolic heat loss.',
        },
        {
          type: 'heading',
          text: 'Lindeman’s 10% Law',
        },
        {
          type: 'paragraph',
          text: 'Formulated by Raymond Lindeman (1942), the 10% Law states that during the transfer of energy from one trophic level to the next, only about 10% of the stored chemical energy is converted into biomass at the higher trophic level. The remaining ~90% is lost to the environment as heat through respiration, movement, maintenance, and undigested waste (detritus). Consequently, food chains rarely exceed 4 to 5 trophic levels.',
        },
        {
          type: 'heading',
          text: 'Justification Using the 1st and 2nd Laws of Thermodynamics',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            {
              label: 'First Law of Thermodynamics (Conservation of Energy)',
              text: 'Energy can neither be created nor destroyed; it can only be transformed from one form to another. In an ecosystem, green plants (producers) do not create energy—they capture solar electromagnetic energy and convert it into chemical bond energy (glucose) via photosynthesis (Gross Primary Productivity). Herbivores and carnivores transform that chemical energy into kinetic energy (movement), bio-electrical signals, new biomass, and thermal energy. At every trophic boundary, Total Energy Entering = Biomass Stored + Waste/Detritus + Heat Released.',
            },
            {
              label: 'Second Law of Thermodynamics (Law of Entropy)',
              text: 'No energy transformation is 100% efficient; during every transfer or conversion, a portion of useful high-quality energy degrades into low-quality, dispersed heat energy, increasing the entropy (disorder) of the universe. In an ecosystem, at every trophic step (plants → herbivores → carnivores), cellular respiration dissipates ~90% of chemical energy as non-reusable infrared heat into the atmosphere. Because heat cannot be recaptured by plants to synthesize food, energy flow is strictly unidirectional and ecosystems require a continuous external supply of sunlight.',
            },
          ],
        },
        {
          type: 'heading',
          text: 'Ecological Pyramids & Energy Accounting',
        },
        {
          type: 'paragraph',
          text: 'Ecological energetics uses three types of pyramids—numbers, biomass, and energy—to represent trophic structure. While pyramids of numbers (e.g., a single tree supporting thousands of insects) and pyramids of biomass (e.g., marine phytoplankton supporting larger zooplankton biomass) can appear inverted, the pyramid of energy is always upright because energy flux strictly declines at every successive trophic transfer under the second law of thermodynamics. Gross Primary Productivity (GPP) represents total solar energy fixed by producers, while Net Primary Productivity (NPP = GPP − R) equals the energy stored as plant biomass available to heterotrophs.',
        },
        {
          type: 'callout',
          title: 'Energy Budget Check',
          body: 'If producers fix 10,000 kcal of chemical energy, primary consumers receive ~1,000 kcal, secondary consumers ~100 kcal, and tertiary consumers only ~10 kcal. This explains why apex predators require vast hunting territories and have much smaller populations than herbivores.',
        },
      ],
      keyTakeaways: [
        '1st Law: Solar energy transforms into chemical, kinetic, and heat energy without loss in total quantity.',
        '2nd Law: ~90% degrades to heat at each trophic transfer, increasing entropy and preventing cycling of energy.',
        'Because of the 10% Law, pyramids of energy are always upright and food chains stay short (3–5 links).',
      ],
    },
    {
      id: 'a1-q6',
      assignmentId: 1,
      number: 6,
      concept: 'Ecological Succession',
      subConcepts: [
        { label: '(a)', concept: 'Concept & Types (Primary vs. Secondary Succession)' },
        { label: '(b)', concept: 'Clements’ Principle & Stages (Nudation to Climax)' },
      ],
      question: 'What is ecological succession, Discuss the principle of ecological succession with a suitable diagram?',
      cos: ['CO1'],
      learningLevels: ['L2'],
      hasDiagram: true,
      summary:
        'Ecological succession is the orderly, directional replacement of biological communities in a habitat over time until a stable climax community is established.',
      twoMarkAnswer: {
        text: 'Ecological succession is the orderly, progressive replacement of communities in a habitat over time until a stable climax community develops.',
        points: [
          'Core Principle: Each community modifies the soil, moisture, and light (reaction), making the habitat suitable for the next, more complex seral stage.',
          'Stages (Clements): Nudation (bare area) → Invasion (pioneer species) → Competition & Coaction → Reaction → Stabilization (climax forest).',
        ],
      },
      blocks: [
        {
          type: 'heading',
          text: 'Definition',
        },
        {
          type: 'paragraph',
          text: 'Ecological succession is the gradual, orderly, and predictable process by which the species composition and structure of an ecological community change over time in a given area, ultimately culminating in a relatively stable, self-perpetuating climax community that is in equilibrium with the local climate and environment.',
        },
        {
          type: 'list',
          items: [
            { label: 'Primary Succession', text: 'Occurs on a previously lifeless, bare substrate lacking soil (e.g., cooled volcanic lava, freshly exposed rock, retreating glacier). Very slow (hundreds to thousands of years).' },
            { label: 'Secondary Succession', text: 'Occurs in an area where a previous community was disturbed or destroyed but soil and some seeds remain (e.g., after forest fire, flood, or abandoned farmland). Much faster (decades).' },
          ],
        },
        {
          type: 'diagram',
          id: 'ecological-succession',
          figureLabel: 'Fig. 1.4',
          caption: 'Sequential stages of ecological succession (xerarch/terrestrial) from bare substrate through pioneer and seral communities to the climax forest.',
        },
        {
          type: 'heading',
          text: 'Principle & Mechanism of Ecological Succession (Clements’ Model)',
        },
        {
          type: 'paragraph',
          text: 'According to F. E. Clements, the fundamental principle of succession is that each community modifies its own physical environment (soil depth, moisture, light, humus), making conditions less suitable for itself and more suitable for the next, more complex seral stage. It proceeds through five core phases:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            {
              label: 'Nudation',
              text: 'Formation of a completely bare, lifeless area due to topographic causes (landslides, erosion), climatic causes (glaciers, severe drought, fire), or biotic factors (overgrazing, deforestation).',
            },
            {
              label: 'Invasion (Migration, Ecesis & Aggregation)',
              text: 'Propagules (spores, seeds, rhizomes) of pioneer species reach the bare site by wind, water, or animals (Migration). They germinate and successfully establish under harsh conditions (Ecesis), then multiply to form dense colonies (Aggregation).',
            },
            {
              label: 'Competition and Coaction',
              text: 'As population density grows, individuals compete (both intraspecifically and interspecifically) for limited nutrients, light, water, and space. Coaction refers to mutual effects species exert on one another, leading to elimination of weaker competitors.',
            },
            {
              label: 'Reaction',
              text: 'The most crucial driving principle of succession: established organisms actively alter the abiotic habitat (lichens secrete weak acids to weather rock; dead organic matter builds humus and retains moisture). These modified conditions favor larger, more demanding incoming species.',
            },
            {
              label: 'Stabilization (Climax Community)',
              text: 'After a sequence of transitional communities (seres), a diverse, mature, and stable community—the climax community (e.g., deciduous or evergreen forest)—emerges in dynamic balance with the regional climate. Productivity/respiration ratio (P/R) approaches 1.',
            },
          ],
        },
        {
          type: 'heading',
          text: 'Ecological Trends & Types of Seres',
        },
        {
          type: 'paragraph',
          text: 'Succession is classified by the initial habitat moisture condition: a hydrosere begins in open freshwater (ponds/lakes) progressing through submerged, floating, reed-swamp, and marsh stages to woodland; a xerosere (lithosere on rock, psammosere on sand) begins in arid conditions with crustose lichens and mosses before transitioning to grasses, shrubs, and forest. Regardless of origin, succession generally exhibits rising species diversity, greater total biomass, deeper soil organic humus, more closed nutrient cycling, and a declining P/R ratio approaching 1 in the climax community.',
        },
      ],
      keyTakeaways: [
        'Each seral community alters the habitat (Reaction), enabling the next community to outcompete it.',
        'Succession stages: Nudation → Invasion → Competition & Coaction → Reaction → Stabilization (Climax).',
        'Key trends: biomass increases, species diversity increases, soil humus deepens, and stability rises.',
      ],
    },
    {
      id: 'a1-q7',
      assignmentId: 1,
      number: 7,
      concept: 'Biodiversity & Its Levels',
      subConcepts: [
        { label: '(a)', concept: 'Definition of Biological Diversity (CBD 1992)' },
        { label: '(b)', concept: 'Genetic, Species & Ecosystem Diversity (α, β, γ)' },
      ],
      question: 'What is biodiversity, Discuss various types of biodiversity',
      cos: ['CO1'],
      learningLevels: ['L1'],
      summary:
        'Biodiversity is the total variety and variability of all living organisms across genes, species, and ecosystems.',
      twoMarkAnswer: {
        text: 'Biodiversity is the total variety and variability among living organisms across terrestrial, marine, and aquatic ecosystems.',
        points: [
          'Genetic Diversity: Variation of genes within a single species (e.g., 50,000+ rice strains in India).',
          'Species Diversity: Richness and relative abundance of different species in a habitat (e.g., frogs in Western Ghats).',
          'Ecosystem Diversity: Variety of habitats and ecological processes (e.g., forests, deserts, mangroves, wetlands).',
        ],
      },
      blocks: [
        {
          type: 'heading',
          text: 'Definition',
        },
        {
          type: 'paragraph',
          text: 'Biodiversity (biological diversity) refers to the variety and variability among all living organisms from all sources—terrestrial, marine, and other aquatic ecosystems—and the ecological complexes of which they are part. It encompasses diversity within species, between species, and of ecosystems (Convention on Biological Diversity, 1992).',
        },
        {
          type: 'heading',
          text: 'Three Fundamental Types of Biodiversity',
        },
        {
          type: 'table',
          caption: 'Table 1.4 — Levels of biological diversity with Indian examples',
          headers: ['Type', 'Definition & Scope', 'Significance', 'Examples'],
          rows: [
            [
              'Genetic Diversity',
              'Variation in genetic makeup (genes, alleles, chromosomes) within individuals of a single species.',
              'Provides raw material for evolution, disease resistance, and adaptation to environmental stress (drought, salinity, climate shifts).',
              'Over 50,000 genetically distinct strains of rice (Oryza sativa) and 1,000+ varieties of mango in India; potency variation of reserpine in Rauwolfia serpentina across Himalayan altitudes.',
            ],
            [
              'Species Diversity',
              'Variety and relative abundance of different species within a given geographical region or habitat. Measured by species richness and evenness.',
              'Enhances ecosystem productivity, pollination, resilience, and functional redundancy against disturbances.',
              'Western Ghats harbour far greater amphibian species richness than the Eastern Ghats; coral reefs and tropical rainforests hold exceptional species counts.',
            ],
            [
              'Ecosystem (Ecological) Diversity',
              'Variety of distinct habitats, biotic communities, ecological processes, and physical environments across a landscape or country.',
              'Sustains major biogeochemical cycles, hydrological regulation, climate buffering, and specialized evolutionary niches.',
              'India exhibits diverse biomes: tropical rainforests, Thar desert, mangroves (Sundarbans), alpine meadows, coral reefs (Gulf of Mannar), and freshwater wetlands (Chilika Lake).',
            ],
          ],
        },
        {
          type: 'heading',
          text: 'Spatial Scales & Ecosystem Services',
        },
        {
          type: 'paragraph',
          text: 'Ecologists further measure species diversity across spatial scales, as proposed by R. H. Whittaker (1960): Alpha (α) diversity counts richness within a single local habitat or community; Beta (β) diversity quantifies the rate of species turnover across environmental gradients between adjacent habitats; and Gamma (γ) diversity captures the total richness across an entire regional landscape.',
        },
        {
          type: 'paragraph',
          text: 'Biodiversity underpins critical ecosystem services classified by the Millennium Ecosystem Assessment into four groups: provisioning (food, timber, medicines, genetic resources), regulating (climate moderation, pollination, flood control, water purification), supporting (soil formation, nutrient cycling, primary production), and cultural (recreation, aesthetic inspiration, spiritual heritage). Preserving all three hierarchical levels is therefore essential for long-term food security, climate resilience, and human welfare.',
        },
      ],
      keyTakeaways: [
        'Genetic diversity ensures adaptability within a species.',
        'Species diversity measures richness and evenness across species.',
        'Ecosystem diversity reflects the variety of habitats and ecological processes.',
      ],
    },
    {
      id: 'a1-q8',
      assignmentId: 1,
      number: 8,
      concept: 'Biodiversity Hotspots of India',
      subConcepts: [
        { label: '(a)', concept: 'Hotspot Criteria (Endemism & Threat — Norman Myers)' },
        { label: '(b)', concept: 'India’s 4 Hotspots (Himalaya, Western Ghats, Indo-Burma, Sundaland)' },
      ],
      question: 'What do you understand by hot spot biodiversity? Briefly discuss the hot spot biodiversity of India.',
      cos: ['CO1'],
      learningLevels: ['L1'],
      summary:
        'A biodiversity hotspot (Myers concept) is a biogeographic region with ≥1,500 endemic vascular plant species that has lost ≥70% of its original habitat. India shares 4 of the world’s 36 hotspots.',
      twoMarkAnswer: {
        text: 'A biodiversity hotspot (Norman Myers) is a region with high endemism under severe threat, meeting two criteria: ≥1,500 endemic vascular plant species and ≥70% loss of original habitat.',
        points: [
          'India shares 4 of the world’s 36 hotspots: (1) Himalayas (red panda, snow leopard), (2) Western Ghats (lion-tailed macaque, Nilgiri tahr), (3) Indo-Burma (Sangai deer, hoolock gibbon), and (4) Sundaland / Nicobar Islands (Nicobar megapode).',
        ],
      },
      blocks: [
        {
          type: 'heading',
          text: 'Meaning & Criteria of Biodiversity Hotspots',
        },
        {
          type: 'paragraph',
          text: 'The term “biodiversity hotspot” was coined by British ecologist Norman Myers in 1988 to prioritize global conservation efforts toward regions with unusually high concentrations of irreplaceable species facing severe threat. According to Conservation International, a region qualifies as a hotspot if it meets two strict criteria:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            { label: 'High Endemism', text: 'Must contain at least 1,500 species of vascular plants (~0.5% of the world’s total) as endemics—species found nowhere else on Earth.' },
            { label: 'High Degree of Threat', text: 'Must have lost at least 70% of its original primary native vegetation (habitat).' },
          ],
        },
        {
          type: 'paragraph',
          text: 'Worldwide, 36 biodiversity hotspots have been recognized. Although they cover only ~2.5% of Earth’s land surface, they support more than half of the world’s endemic plant species and nearly 43% of endemic bird, mammal, reptile, and amphibian species.',
        },
        {
          type: 'heading',
          text: 'The Four Biodiversity Hotspots of India',
        },
        {
          type: 'table',
          caption: 'Table 1.5 — Biodiversity hotspots extending into India',
          headers: ['Hotspot Region', 'Geographical Extent in India', 'Notable Endemic & Threatened Flora / Fauna'],
          rows: [
            [
              '1. The Himalayas (Eastern Himalayas)',
              'Entire Indian Himalayan region (Jammu & Kashmir, Ladakh, Himachal, Uttarakhand, Sikkim, Arunachal Pradesh, Darjeeling hills).',
              'Red panda, snow leopard, golden langur, Himalayan tahr, clouded leopard, musk deer; rich rhododendrons, orchids, and medicinal herbs.',
            ],
            [
              '2. Western Ghats (and Sri Lanka)',
              '1,600 km mountain chain along India’s west coast spanning Gujarat, Maharashtra, Goa, Karnataka, Kerala, and Tamil Nadu.',
              'Lion-tailed macaque, Nilgiri tahr, Malabar civet, Nilgiri langur, purple frog; high amphibian & evergreen plant endemism (Neelakurinji, Dipterocarps).',
            ],
            [
              '3. Indo-Burma',
              'North-eastern India south of the Brahmaputra (Meghalaya, Manipur, Mizoram, Nagaland, Tripura, southern Assam) and parts of Andaman Islands.',
              'Brow-antlered deer (Sangai of Loktak Lake), hoolock gibbon, white-winged wood duck, diverse freshwater turtles, pitcher plant (Nepenthes khasiana).',
            ],
            [
              '4. Sundaland',
              'Nicobar Islands group in the Bay of Bengal (extending into Indonesia, Malaysia, Singapore, Brunei, Philippines).',
              'Nicobar megapode, Nicobar tree shrew, saltwater crocodile, giant leatherback turtle, rich mangrove forests and coral reef ecosystems.',
            ],
          ],
        },
        {
          type: 'heading',
          text: 'Conservation Importance & Threats in Indian Hotspots',
        },
        {
          type: 'paragraph',
          text: 'Because all four Indian hotspots overlap heavily with dense human populations and rapid infrastructure corridors, they experience intense habitat fragmentation, hydropower damming, road expansion, mining, and agricultural conversion. Conservation strategies combine legal protection under the Wildlife (Protection) Act, 1972 (such as Nilgiri, Great Nicobar, and Khangchendzonga Biosphere Reserves) with community-led ecological corridors, eco-sensitive zones, and targeted recovery programmes for flagship endemics such as the lion-tailed macaque, snow leopard, and Sangai deer.',
        },
      ],
      keyTakeaways: [
        'Qualification thresholds: ≥1,500 endemic vascular plant species AND ≥70% habitat loss.',
        'India hosts 4 of 36 global hotspots: Himalaya, Western Ghats, Indo-Burma, and Sundaland (Nicobar).',
      ],
    },
    {
      id: 'a1-q9',
      assignmentId: 1,
      number: 9,
      concept: 'Threats to Biodiversity',
      subConcepts: [
        { label: '(a)', concept: 'Habitat Loss, Fragmentation & Human–Wildlife Conflict' },
        { label: '(b)', concept: 'Poaching, Invasive Species, Pollution & Climate Change' },
      ],
      question: 'Discuss various threats to biodiversity in India.',
      cos: ['CO1'],
      learningLevels: ['L1'],
      summary:
        'Biodiversity in India faces pressure from habitat loss and fragmentation, poaching, human-wildlife conflict, invasive alien species, pollution, over-exploitation, and climate change.',
      twoMarkAnswer: {
        text: 'Major threats to Indian biodiversity include (HIPPO framework):',
        points: [
          'Habitat loss & fragmentation: Deforestation, mining, roads, and dams breaking wildlife corridors.',
          'Poaching & human-wildlife conflict: Illegal trade in ivory, rhino horn, and tiger parts; crop-raiding retaliation.',
          'Invasive species & pollution: Lantana, water hyacinth; pesticides (DDT) and diclofenac wiping out vultures.',
          'Over-exploitation & climate change: Unsustainable harvesting, coral bleaching, and erratic monsoons.',
        ],
      },
      blocks: [
        {
          type: 'heading',
          text: 'Context: Megadiverse India Under Pressure',
        },
        {
          type: 'paragraph',
          text: 'India is one of the world’s 17 megadiverse nations, holding nearly 7–8% of recorded global species (over 45,000 plant and 91,000+ animal species) on just 2.4% of Earth’s land area. However, supporting roughly 17% of the global human population alongside rapid urbanization, linear infrastructure, and industrial growth places severe pressure on native flora and fauna. Conservation biologists commonly organize these drivers under the HIPPCO framework (Habitat loss, Invasive species, Pollution, Population growth, Climate change, and Over-exploitation).',
        },
        {
          type: 'heading',
          text: 'Seven Major Drivers of Biodiversity Loss',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            {
              label: 'Habitat Loss and Fragmentation',
              text: 'The single largest driver of extinction. Deforestation for agriculture, mining, highways, dams, and urban sprawl shrinks ecosystems and breaks continuous forests into isolated patches. Isolated populations suffer inbreeding depression and blocked migratory corridors (affecting tigers, elephants, and birds).',
            },
            {
              label: 'Poaching and Illegal Wildlife Trade',
              text: 'Targeted hunting for commercial products—ivory (elephants), horn (Indian one-horned rhinoceros), skin and bones (tigers and leopards), musk pods (musk deer), and star tortoises—drives severe population crashes despite legal bans.',
            },
            {
              label: 'Human–Wildlife Conflict',
              text: 'Shrinking forest buffers force elephants, leopards, wild boars, and tigers into agricultural fields and settlements, causing crop raiding, livestock loss, and human casualties, which often leads to retaliatory killings and poisoning.',
            },
            {
              label: 'Invasive Alien Species',
              text: 'Non-native organisms introduced accidentally or intentionally outcompete indigenous species lacking natural predators. Examples in India include Lantana camara, Parthenium hysterophorus (congress grass), Prosopis juliflora, and Eichhornia crassipes (water hyacinth choking lakes and wetlands).',
            },
            {
              label: 'Environmental Pollution',
              text: 'Industrial effluents, pesticide runoff (causing DDT biomagnification and eggshell thinning in raptors), veterinary drug diclofenac (wiping out >97% of Indian vultures), plastic ingestion in marine fauna, oil spills, and acid rain degrade habitats and cause direct mortality.',
            },
            {
              label: 'Over-Exploitation of Resources',
              text: 'Unsustainable harvesting of timber, medicinal plants (taxol, sandalwood), groundwater, and commercial overfishing deplete stocks faster than natural regeneration rates.',
            },
            {
              label: 'Climate Change and Extreme Events',
              text: 'Rising temperatures, erratic monsoons, coral bleaching (Gulf of Mannar, Lakshadweep), sea-level rise threatening Sundarbans mangroves, and upward shift of alpine species zones destabilize delicate ecosystems.',
            },
          ],
        },
        {
          type: 'heading',
          text: 'IUCN Red List Status & Mitigation Outlook',
        },
        {
          type: 'paragraph',
          text: 'The International Union for Conservation of Nature (IUCN) classifies threatened taxa into Vulnerable, Endangered, and Critically Endangered categories based on population decline, geographic range, and extinction probability. Notable Indian species recovering through coordinated protection include the greater one-horned rhinoceros, Bengal tiger, and Asiatic lion, while the Great Indian Bustard, gharial, and white-rumped vulture remain critically threatened. Effective mitigation integrates wildlife corridors, strict anti-poaching enforcement, biological control of invasives, and restoration of degraded wetlands and forests.',
        },
      ],
      keyTakeaways: [
        'Habitat loss & fragmentation is the #1 threat to Indian biodiversity.',
        'Classic Indian case studies: diclofenac vulture crash, water hyacinth/Lantana invasion, and rhino/tiger poaching.',
      ],
    },
    {
      id: 'a1-q10',
      assignmentId: 1,
      number: 10,
      concept: 'In-situ vs. Ex-situ Conservation',
      subConcepts: [
        { label: '(a)', concept: 'Comparison of On-site (In-situ) vs. Off-site (Ex-situ)' },
        { label: '(b)', concept: 'Biosphere Reserves, National Parks, Sanctuaries & Sacred Groves' },
      ],
      question:
        'Differentiate In-situ and Ex-Situ conservation of Biodiversity. Discuss various types of in-situ conservation with suitable example.',
      cos: ['CO1'],
      learningLevels: ['L1'],
      summary:
        'In-situ conservation protects species inside their natural habitats, whereas ex-situ protects them off-site under human care. Major in-situ mechanisms in India include Biosphere Reserves, National Parks, Wildlife Sanctuaries, and Sacred Groves.',
      twoMarkAnswer: {
        points: [
          'In-situ (on-site): Conserves species inside natural habitats (cost-effective, preserves entire ecosystem). Ex-situ (off-site): Protects species outside natural habitats (zoos, seed banks, botanical gardens).',
          'Biosphere Reserves: Core–Buffer–Transition zones (e.g., Nilgiri, Similipal).',
          'National Parks: Strictly protected; no grazing/human use (e.g., Kaziranga, Jim Corbett).',
          'Wildlife Sanctuaries & Sacred Groves: Regulated protection for fauna (e.g., Chilika, Periyar) and community-protected forests (e.g., Mawphlang, Meghalaya).',
        ],
      },
      blocks: [
        {
          type: 'heading',
          text: 'Difference Between In-situ and Ex-situ Conservation',
        },
        {
          type: 'table',
          caption: 'Table 1.6 — Comparison of In-situ and Ex-situ conservation approaches',
          headers: ['Parameter', 'In-situ Conservation (On-site)', 'Ex-situ Conservation (Off-site)'],
          rows: [
            ['Location', 'Inside the organism’s natural habitat and ecosystem.', 'Outside the natural habitat in controlled human-managed facilities.'],
            ['Core Focus', 'Preserves the entire ecosystem, food web, and natural evolutionary processes.', 'Preserves individual threatened species or genetic material.'],
            ['Human Interference', 'Minimal; natural ecological interactions continue.', 'High; feeding, breeding, and health are actively managed.'],
            ['Cost & Scale', 'Cost-effective for conserving large numbers of species simultaneously.', 'Relatively expensive per species; limited capacity.'],
            ['Genetic Adaptation', 'Species continue evolving and adapting to environmental changes.', 'Evolutionary pressures are reduced; risk of genetic drift or domestication.'],
            ['Examples', 'National Parks, Wildlife Sanctuaries, Biosphere Reserves, Sacred Groves, Ramsar Wetlands.', 'Zoological parks, Botanical gardens, Seed banks, Gene banks, Cryopreservation, Tissue culture.'],
          ],
        },
        {
          type: 'heading',
          text: 'Types of In-situ Conservation with Indian Examples',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            {
              label: 'Biosphere Reserves',
              text: 'Large internationally recognized landscapes (UNESCO MAB programme) conserving biodiversity alongside traditional human livelihoods. Divided into three zones: strictly protected Core Zone, limited-research Buffer Zone, and sustainable-use Transition Zone. Examples: Nilgiri Biosphere Reserve (TN/KA/KL — India’s first), Similipal (Odisha), Sundarbans (West Bengal), Nanda Devi (Uttarakhand).',
            },
            {
              label: 'National Parks',
              text: 'Strictly protected areas notified under the Wildlife (Protection) Act, 1972 to safeguard wildlife and entire habitats. Grazing, forestry, hunting, and private rights are strictly prohibited. Examples: Kaziranga National Park (Assam — one-horned rhino), Jim Corbett National Park (Uttarakhand — tigers), Gir National Park (Gujarat — Asiatic lion), Bhitarkanika National Park (Odisha — saltwater crocodile).',
            },
            {
              label: 'Wildlife Sanctuaries',
              text: 'Protected areas primarily dedicated to conserving specific fauna. Certain regulated activities such as controlled grazing, firewood collection, or tourism may be permitted so long as they do not harm wildlife. Examples: Chilika (Nalaban) Bird Sanctuary (Odisha), Periyar Wildlife Sanctuary (Kerala), Sariska (Rajasthan).',
            },
            {
              label: 'Sacred Groves',
              text: 'Patches of virgin forest traditionally protected by indigenous communities due to religious and cultural reverence. They act as living gene pools for rare medicinal plants. Examples: Mawphlang and Cherrapunji groves (Khasi & Jaintia Hills, Meghalaya), Sarguja groves (Chhattisgarh), Western Ghats groves (Karnataka/Kerala).',
            },
            {
              label: 'Ramsar Wetlands & Project Reserves',
              text: 'Wetlands of international importance under the Ramsar Convention (e.g., Chilika Lake, Odisha; Loktak Lake, Manipur; Keoladeo, Rajasthan), plus species-focused habitat networks like Project Tiger reserves and Project Elephant corridors.',
            },
          ],
        },
        {
          type: 'heading',
          text: 'Complementary Role of Ex-situ Facilities & Global Targets',
        },
        {
          type: 'paragraph',
          text: 'Although in-situ conservation remains the primary strategy because it preserves co-evolved ecological networks and natural selection, ex-situ repositories act as an essential insurance policy when wild populations become critically small. Modern tools include seed vaults (e.g., India’s National Bureau of Plant Genetic Resources, New Delhi, and the Svalbard Global Seed Vault), captive breeding centres, and cryopreservation of gametes and embryos at −196 °C in liquid nitrogen. Under the Kunming–Montreal Global Biodiversity Framework (2022), nations pledged to protect 30% of land and marine areas by 2030 (“30×30” target).',
        },
      ],
      keyTakeaways: [
        'In-situ keeps species in their natural ecosystem; ex-situ provides backup protection off-site.',
        'Biosphere Reserves follow a three-zone model: Core → Buffer → Transition.',
        'National Parks have stricter legal protection than Wildlife Sanctuaries.',
      ],
    },
  ],
};
