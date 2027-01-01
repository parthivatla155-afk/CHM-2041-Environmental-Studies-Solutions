import { RotateCcw } from 'lucide-react';
import { useState } from 'react';
import type { CalculatorId } from '../../types/solutions';

function WtpDosageCalculator() {
  const defaults = {
    flowRate: 500,
    alumMl: 5,
    alumConc: 25,
    limeMl: 3,
    limeConc: 10,
    chlorineMl: 4,
    chlorineConc: 5,
  };
  const [vals, setVals] = useState(defaults);

  const safeNum = (n: number) => (Number.isFinite(n) && n >= 0 ? n : 0);
  const dailyLiters = safeNum(vals.flowRate) * 24 * 1000;
  const calcKg = (ml: number, gPerL: number) => (safeNum(ml) / 1000) * safeNum(gPerL) * (dailyLiters / 1000);

  const alumKg = calcKg(vals.alumMl, vals.alumConc);
  const limeKg = calcKg(vals.limeMl, vals.limeConc);
  const chlorineKg = calcKg(vals.chlorineMl, vals.chlorineConc);
  const totalKg = alumKg + limeKg + chlorineKg;

  const update = (key: keyof typeof defaults, raw: string) => {
    const parsed = raw === '' ? 0 : parseFloat(raw);
    setVals((prev) => ({ ...prev, [key]: Number.isFinite(parsed) ? parsed : 0 }));
  };

  return (
    <div className="no-print my-6 rounded-xl border border-hairline bg-paper-warm/70 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-hairline">
        <div>
          <h4 className="font-serif text-base font-medium text-ink">Interactive Verification Calculator — WTP Chemical Dosage</h4>
          <p className="text-xs text-ink-muted mt-0.5">Adjust values to verify variations or practice exam problems.</p>
        </div>
        <button
          type="button"
          onClick={() => setVals(defaults)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-hairline bg-white text-xs font-medium text-ink hover:bg-paper transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset to Problem</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        <label className="block">
          <span className="text-xs font-medium text-ink-muted">Flow Rate (m³/h)</span>
          <input
            type="number"
            min="0"
            step="10"
            value={vals.flowRate}
            onChange={(e) => update('flowRate', e.target.value)}
            className="mt-1 w-full rounded-md border border-hairline bg-white px-3 py-2 text-sm font-mono tabular-nums text-ink focus:outline-none focus:ring-2 focus:ring-forest/30"
          />
        </label>
        <label className="block">
          <span className="text-xs font-medium text-ink-muted">Alum (mL of g/L)</span>
          <div className="mt-1 grid grid-cols-2 gap-2">
            <input
              type="number"
              min="0"
              step="0.5"
              value={vals.alumMl}
              onChange={(e) => update('alumMl', e.target.value)}
              aria-label="Alum mL"
              className="w-full rounded-md border border-hairline bg-white px-2.5 py-2 text-sm font-mono tabular-nums text-ink focus:outline-none focus:ring-2 focus:ring-forest/30"
            />
            <input
              type="number"
              min="0"
              step="1"
              value={vals.alumConc}
              onChange={(e) => update('alumConc', e.target.value)}
              aria-label="Alum g per L"
              className="w-full rounded-md border border-hairline bg-white px-2.5 py-2 text-sm font-mono tabular-nums text-ink focus:outline-none focus:ring-2 focus:ring-forest/30"
            />
          </div>
        </label>
        <label className="block">
          <span className="text-xs font-medium text-ink-muted">Lime (mL of g/L)</span>
          <div className="mt-1 grid grid-cols-2 gap-2">
            <input
              type="number"
              min="0"
              step="0.5"
              value={vals.limeMl}
              onChange={(e) => update('limeMl', e.target.value)}
              aria-label="Lime mL"
              className="w-full rounded-md border border-hairline bg-white px-2.5 py-2 text-sm font-mono tabular-nums text-ink focus:outline-none focus:ring-2 focus:ring-forest/30"
            />
            <input
              type="number"
              min="0"
              step="1"
              value={vals.limeConc}
              onChange={(e) => update('limeConc', e.target.value)}
              aria-label="Lime g per L"
              className="w-full rounded-md border border-hairline bg-white px-2.5 py-2 text-sm font-mono tabular-nums text-ink focus:outline-none focus:ring-2 focus:ring-forest/30"
            />
          </div>
        </label>
        <label className="block">
          <span className="text-xs font-medium text-ink-muted">Chlorine (mL of g/L)</span>
          <div className="mt-1 grid grid-cols-2 gap-2">
            <input
              type="number"
              min="0"
              step="0.5"
              value={vals.chlorineMl}
              onChange={(e) => update('chlorineMl', e.target.value)}
              aria-label="Chlorine mL"
              className="w-full rounded-md border border-hairline bg-white px-2.5 py-2 text-sm font-mono tabular-nums text-ink focus:outline-none focus:ring-2 focus:ring-forest/30"
            />
            <input
              type="number"
              min="0"
              step="1"
              value={vals.chlorineConc}
              onChange={(e) => update('chlorineConc', e.target.value)}
              aria-label="Chlorine g per L"
              className="w-full rounded-md border border-hairline bg-white px-2.5 py-2 text-sm font-mono tabular-nums text-ink focus:outline-none focus:ring-2 focus:ring-forest/30"
            />
          </div>
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 pt-4 border-t border-hairline">
        <div>
          <p className="text-xs text-ink-muted">Daily Flow</p>
          <p className="text-base font-mono font-semibold tabular-nums text-ink mt-0.5">
            {(dailyLiters / 1_000_000).toLocaleString(undefined, { maximumFractionDigits: 2 })} ML/d
          </p>
        </div>
        <div>
          <p className="text-xs text-ink-muted">Alum</p>
          <p className="text-base font-mono font-semibold tabular-nums text-forest mt-0.5">
            {alumKg.toLocaleString(undefined, { maximumFractionDigits: 2 })} kg/d
          </p>
        </div>
        <div>
          <p className="text-xs text-ink-muted">Lime</p>
          <p className="text-base font-mono font-semibold tabular-nums text-forest mt-0.5">
            {limeKg.toLocaleString(undefined, { maximumFractionDigits: 2 })} kg/d
          </p>
        </div>
        <div>
          <p className="text-xs text-ink-muted">Chlorine (Total {totalKg.toLocaleString(undefined, { maximumFractionDigits: 2 })} kg)</p>
          <p className="text-base font-mono font-semibold tabular-nums text-forest mt-0.5">
            {chlorineKg.toLocaleString(undefined, { maximumFractionDigits: 2 })} kg/d
          </p>
        </div>
      </div>
    </div>
  );
}

function BaghouseSizingCalculator() {
  const defaults = {
    diameter: 0.25,
    length: 10,
    flowM3s: 25,
    filtrationRate: 2,
  };
  const [vals, setVals] = useState(defaults);

  const flowM3Min = Math.max(0, vals.flowM3s) * 60;
  const totalArea = vals.filtrationRate > 0 ? flowM3Min / vals.filtrationRate : 0;
  const areaPerBag = Math.PI * Math.max(0, vals.diameter) * Math.max(0, vals.length);
  const exactBags = areaPerBag > 0 ? totalArea / areaPerBag : 0;
  const requiredBags = Math.ceil(exactBags);

  const update = (key: keyof typeof defaults, raw: string) => {
    const parsed = raw === '' ? 0 : parseFloat(raw);
    setVals((prev) => ({ ...prev, [key]: Number.isFinite(parsed) ? parsed : 0 }));
  };

  return (
    <div className="no-print my-6 rounded-xl border border-hairline bg-paper-warm/70 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-hairline">
        <div>
          <h4 className="font-serif text-base font-medium text-ink">Interactive Verification Calculator — Baghouse Filter Sizing</h4>
          <p className="text-xs text-ink-muted mt-0.5">Uses standard lateral cylindrical surface area (π × d × L).</p>
        </div>
        <button
          type="button"
          onClick={() => setVals(defaults)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-hairline bg-white text-xs font-medium text-ink hover:bg-paper transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset to Problem</span>
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        <label className="block">
          <span className="text-xs font-medium text-ink-muted">Bag Diameter d (m)</span>
          <input
            type="number"
            min="0.01"
            step="0.05"
            value={vals.diameter}
            onChange={(e) => update('diameter', e.target.value)}
            className="mt-1 w-full rounded-md border border-hairline bg-white px-3 py-2 text-sm font-mono tabular-nums text-ink focus:outline-none focus:ring-2 focus:ring-forest/30"
          />
        </label>
        <label className="block">
          <span className="text-xs font-medium text-ink-muted">Bag Length L (m)</span>
          <input
            type="number"
            min="0.5"
            step="0.5"
            value={vals.length}
            onChange={(e) => update('length', e.target.value)}
            className="mt-1 w-full rounded-md border border-hairline bg-white px-3 py-2 text-sm font-mono tabular-nums text-ink focus:outline-none focus:ring-2 focus:ring-forest/30"
          />
        </label>
        <label className="block">
          <span className="text-xs font-medium text-ink-muted">Air Flow Q (m³/s)</span>
          <input
            type="number"
            min="0"
            step="1"
            value={vals.flowM3s}
            onChange={(e) => update('flowM3s', e.target.value)}
            className="mt-1 w-full rounded-md border border-hairline bg-white px-3 py-2 text-sm font-mono tabular-nums text-ink focus:outline-none focus:ring-2 focus:ring-forest/30"
          />
        </label>
        <label className="block">
          <span className="text-xs font-medium text-ink-muted">Filtration Rate (m/min)</span>
          <input
            type="number"
            min="0.1"
            step="0.1"
            value={vals.filtrationRate}
            onChange={(e) => update('filtrationRate', e.target.value)}
            className="mt-1 w-full rounded-md border border-hairline bg-white px-3 py-2 text-sm font-mono tabular-nums text-ink focus:outline-none focus:ring-2 focus:ring-forest/30"
          />
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 pt-4 border-t border-hairline">
        <div>
          <p className="text-xs text-ink-muted">Air Flow</p>
          <p className="text-base font-mono font-semibold tabular-nums text-ink mt-0.5">
            {flowM3Min.toLocaleString(undefined, { maximumFractionDigits: 1 })} m³/min
          </p>
        </div>
        <div>
          <p className="text-xs text-ink-muted">Total Cloth Area</p>
          <p className="text-base font-mono font-semibold tabular-nums text-ink mt-0.5">
            {totalArea.toLocaleString(undefined, { maximumFractionDigits: 2 })} m²
          </p>
        </div>
        <div>
          <p className="text-xs text-ink-muted">Area / Bag (πdL)</p>
          <p className="text-base font-mono font-semibold tabular-nums text-ink mt-0.5">
            {areaPerBag.toFixed(3)} m²
          </p>
        </div>
        <div>
          <p className="text-xs text-ink-muted">Required Bags (raw {exactBags.toFixed(2)})</p>
          <p className="text-base font-mono font-semibold tabular-nums text-forest mt-0.5">
            {requiredBags} bags
          </p>
        </div>
      </div>
    </div>
  );
}

export function NumericalCalculator({ id }: { id: CalculatorId }) {
  if (id === 'wtp-dosage') return <WtpDosageCalculator />;
  return <BaghouseSizingCalculator />;
}
