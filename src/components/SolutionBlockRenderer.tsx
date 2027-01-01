import type { SolutionBlock } from '../types/solutions';
import { NumericalCalculator } from './calculators/NumericalCalculators';
import { DiagramRenderer } from './diagrams/DiagramRenderer';

export function SolutionBlockRenderer({ blocks }: { blocks: SolutionBlock[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, idx) => {
        switch (block.type) {
          case 'heading':
            return (
              <h4
                key={idx}
                className="font-serif text-[19px] font-medium text-ink mt-6 mb-2.5 first:mt-0 pb-1.5 border-b border-hairline tracking-[-0.01em]"
              >
                {block.text}
              </h4>
            );

          case 'paragraph':
            return (
              <p key={idx} className="text-[15.5px] leading-[1.75] text-ink/90 max-w-[74ch]">
                {block.text}
              </p>
            );

          case 'list': {
            const ListTag = block.ordered ? 'ol' : 'ul';
            return (
              <ListTag
                key={idx}
                className={`space-y-2.5 text-[15px] leading-[1.68] text-ink/90 max-w-[72ch] pl-5 ${
                  block.ordered ? 'list-decimal marker:text-forest marker:font-mono marker:font-medium' : 'list-disc marker:text-ink-muted/60'
                }`}
              >
                {block.items.map((item, i) => (
                  <li key={i} className="pl-1">
                    {item.label ? (
                      <>
                        <span className="font-semibold text-ink">{item.label}: </span>
                        <span>{item.text}</span>
                      </>
                    ) : (
                      item.text
                    )}
                  </li>
                ))}
              </ListTag>
            );
          }

          case 'table':
            return (
              <div key={idx} className="data-table-wrap my-5 overflow-x-auto rounded-lg border border-hairline bg-white">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-hairline bg-paper-warm/70">
                      {block.headers.map((header) => (
                        <th
                          key={header}
                          className="px-4 py-3 font-semibold text-ink text-xs tracking-wide whitespace-nowrap"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairline">
                    {block.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-paper/60 transition-colors">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-3 align-top leading-relaxed tabular-nums ${
                              cIdx === 0 ? 'font-medium text-ink' : 'text-ink/85'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                {block.caption && (
                  <div className="px-4 py-2.5 border-t border-hairline text-xs font-serif italic text-ink-muted bg-paper/40">
                    {block.caption}
                  </div>
                )}
              </div>
            );

          case 'equations':
            return (
              <div
                key={idx}
                className="reaction-block my-5 rounded-xl border border-hairline bg-paper-warm/50 p-4 sm:p-5 space-y-3"
              >
                {block.title && (
                  <p className="text-xs font-medium text-ink-muted tracking-wide">{block.title}</p>
                )}
                <div className="space-y-3">
                  {block.items.map((eq, eIdx) => (
                    <div
                      key={eIdx}
                      className="rounded-lg bg-white border border-hairline/80 px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                    >
                      <div className="space-y-0.5 min-w-0">
                        {eq.label && (
                          <span className="block text-[11px] font-medium text-forest">{eq.label}</span>
                        )}
                        <code className="block font-mono text-[13.5px] sm:text-sm font-medium text-ink tabular-nums overflow-x-auto">
                          {eq.equation}
                        </code>
                      </div>
                      {eq.note && (
                        <span className="text-xs text-ink-muted italic shrink-0 sm:text-right sm:max-w-[230px]">
                          {eq.note}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );

          case 'callout':
            return (
              <div
                key={idx}
                className="my-5 rounded-xl border border-hairline bg-forest-soft/50 px-5 py-4"
              >
                <p className="text-sm font-semibold text-forest">{block.title}</p>
                <p className="text-[14.5px] leading-relaxed text-ink/85 mt-1">{block.body}</p>
              </div>
            );

          case 'derivation':
            return (
              <div
                key={idx}
                className="derivation-box my-5 rounded-xl border border-hairline bg-white overflow-hidden"
              >
                <div className="px-5 py-3 border-b border-hairline bg-paper-warm/70">
                  <h5 className="text-sm font-semibold text-ink">{block.title}</h5>
                </div>
                <div className="divide-y divide-hairline">
                  {block.steps.map((s, sIdx) => (
                    <div key={sIdx} className="px-5 py-4 space-y-2">
                      <p className="text-sm font-medium text-ink">{s.step}</p>
                      {s.formula && (
                        <pre className="font-mono text-[13px] leading-relaxed text-ink/90 bg-paper rounded-md px-3.5 py-2.5 overflow-x-auto tabular-nums whitespace-pre-wrap">
                          {s.formula}
                        </pre>
                      )}
                      {s.result && (
                        <p className="text-sm font-mono font-semibold text-forest tabular-nums">
                          ⇒ {s.result}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
                <div className="px-5 py-3.5 bg-forest-soft border-t border-hairline flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-forest">Final Answer</span>
                  <span className="font-mono text-sm font-semibold text-forest tabular-nums">
                    {block.answer}
                  </span>
                </div>
              </div>
            );

          case 'diagram':
            return (
              <DiagramRenderer
                key={idx}
                id={block.id}
                figureLabel={block.figureLabel}
                caption={block.caption}
              />
            );

          case 'calculator':
            return <NumericalCalculator key={idx} id={block.id} />;
        }
      })}
    </div>
  );
}
