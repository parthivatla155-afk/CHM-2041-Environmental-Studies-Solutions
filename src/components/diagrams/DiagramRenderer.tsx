import { Maximize2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { DiagramId } from '../../types/solutions';
import {
  AtmosphereLayersSvg,
  EcologicalSuccessionSvg,
  EnergyFlowSvg,
  NitrogenCycleSvg,
} from './AtmosphereAndEcology';
import {
  ActivatedSludgeSvg,
  BiomagnificationSvg,
  ElectrostaticPrecipitatorSvg,
  EutrophicationSvg,
  SedimentationTankSvg,
} from './WaterAndAirControl';
import {
  EiaProcedureSvg,
  MswManagementSvg,
  PhotochemicalSmogSvg,
  SustainablePillarsSvg,
} from './SustainabilityAndPolicy';
import {
  CfcOzoneCycleSvg,
  CoagulationFlocculationSvg,
  GreenhouseEffectSvg,
} from './MechanismDiagrams';

function renderDiagramSvg(id: DiagramId) {
  switch (id) {
    case 'atmosphere-layers':
      return <AtmosphereLayersSvg />;
    case 'nitrogen-cycle':
      return <NitrogenCycleSvg />;
    case 'energy-flow':
      return <EnergyFlowSvg />;
    case 'ecological-succession':
      return <EcologicalSuccessionSvg />;
    case 'biomagnification':
      return <BiomagnificationSvg />;
    case 'eutrophication':
      return <EutrophicationSvg />;
    case 'activated-sludge':
      return <ActivatedSludgeSvg />;
    case 'coagulation-flocculation':
      return <CoagulationFlocculationSvg />;
    case 'sedimentation-tank':
      return <SedimentationTankSvg />;
    case 'electrostatic-precipitator':
      return <ElectrostaticPrecipitatorSvg />;
    case 'msw-management':
      return <MswManagementSvg />;
    case 'sustainable-pillars':
      return <SustainablePillarsSvg />;
    case 'cfc-ozone-cycle':
      return <CfcOzoneCycleSvg />;
    case 'greenhouse-effect':
      return <GreenhouseEffectSvg />;
    case 'photochemical-smog':
      return <PhotochemicalSmogSvg />;
    case 'eia-procedure':
      return <EiaProcedureSvg />;
  }
}

interface DiagramRendererProps {
  id: DiagramId;
  figureLabel: string;
  caption: string;
  compact?: boolean;
}

export function DiagramRenderer({ id, figureLabel, caption, compact }: DiagramRendererProps) {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [expanded]);

  return (
    <>
      <figure
        className={`diagram-figure rounded-xl border border-hairline bg-white overflow-hidden ${
          compact ? 'my-0' : 'my-6'
        }`}
      >
        <div className="flex items-center justify-between px-4 py-2 border-b border-hairline bg-paper-warm/60">
          <span className="text-xs font-mono font-medium text-forest">{figureLabel}</span>
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={`Enlarge ${figureLabel}`}
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Enlarge</span>
          </button>
        </div>
        <div className={`${compact ? 'p-3 sm:p-4' : 'p-4 sm:p-5'} overflow-x-auto`}>
          <div className="min-w-[540px] sm:min-w-0">{renderDiagramSvg(id)}</div>
        </div>
        <figcaption className="px-4 py-2.5 border-t border-hairline text-xs font-serif italic text-ink-muted leading-relaxed">
          {figureLabel} — {caption}
        </figcaption>
      </figure>

      {expanded && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-ink/60 backdrop-blur-[2px] p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${figureLabel} enlarged view`}
          onClick={() => setExpanded(false)}
        >
          <div
            className="relative w-full max-w-5xl rounded-xl bg-white border border-hairline shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-hairline bg-paper-warm/60">
              <span className="text-sm font-serif font-medium text-ink">{figureLabel} — Enlarged Diagram</span>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-ink-muted hover:text-ink hover:bg-paper transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span>Close</span>
              </button>
            </div>
            <div className="p-5 sm:p-8 overflow-auto max-h-[75vh]">{renderDiagramSvg(id)}</div>
            <p className="px-5 py-3.5 border-t border-hairline text-xs font-serif italic text-ink-muted">
              {caption}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
