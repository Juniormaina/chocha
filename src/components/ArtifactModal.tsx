import { X } from 'lucide-react';
import type { ArtifactDefinition } from '../game/types';

interface ArtifactModalProps {
  artifact: ArtifactDefinition;
  onClose: () => void;
}

function ArtifactGraphic({ artifact }: { artifact: ArtifactDefinition }) {
  switch (artifact.id) {
    case 'calendar_1963':
      return (
        <div className="mb-5 rounded-md border border-[#3B2E22]/20 bg-[#EAE0CE] p-3 text-[#2A2017]">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold">
            <span>December 1963</span>
            <span className="font-mono-tabular">UHURU · 1963</span>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center font-mono-tabular text-[11px]">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <span key={`${d}-${i}`} className="opacity-55">
                {d}
              </span>
            ))}
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((day) => (
              <span
                key={day}
                className={
                  day === 12
                    ? 'rounded-full bg-[#B83227] py-0.5 font-semibold text-[#F6EFE3]'
                    : 'py-0.5'
                }
              >
                {day}
              </span>
            ))}
          </div>
        </div>
      );

    case 'banner_1963':
    case 'map_1963':
      return (
        <div className="mb-5 overflow-hidden rounded-md border border-[#1E1916]/25 shadow-sm">
          <div className="h-6 bg-[#151515]" />
          <div className="h-1.5 bg-[#F6F2EA]" />
          <div className="relative flex h-6 items-center justify-center bg-[#B82820]">
            <div className="h-9 w-5 rounded-full border border-[#F6F2EA] bg-[#151515]/80" />
          </div>
          <div className="h-1.5 bg-[#F6F2EA]" />
          <div className="h-6 bg-[#1B6B3A]" />
        </div>
      );

    case 'matatu_panel_2007':
      return (
        <div className="mb-5 overflow-hidden rounded-md border border-black/30">
          <div className="h-3 bg-[#171412]" />
          <div className="h-4 bg-[#D99B3C]" />
          <div className="h-3 bg-[#1C6B6E]" />
          <div className="h-4 bg-[#B83227]" />
          <div className="flex items-center justify-between bg-[#1E1916] px-4 py-2 font-mono-tabular text-xs font-semibold text-[#F5EFE6]">
            <span>046</span>
            <span className="opacity-40">·</span>
            <span>111</span>
            <span className="opacity-40">·</span>
            <span>033</span>
          </div>
        </div>
      );

    case 'seedlings_2007':
    case 'leaf_print_2007':
      return (
        <div className="mb-5 flex items-center justify-around rounded-md border border-[#1E6B43]/25 bg-[#E6EFE8] px-4 py-3">
          {[
            { label: 'Seed', h: 'h-3' },
            { label: 'Sapling', h: 'h-6' },
            { label: 'Canopy', h: 'h-10' },
          ].map((stage) => (
            <div key={stage.label} className="flex flex-col items-center gap-1.5">
              <div className="flex h-12 items-end">
                <div className={`w-1.5 rounded-t bg-[#1E6B43] ${stage.h}`} />
              </div>
              <span className="text-[11px] font-medium text-[#1D3B2B]">
                {stage.label}
              </span>
            </div>
          ))}
        </div>
      );

    case 'runner_poster_2019':
      return (
        <div className="mb-5 flex items-center justify-between rounded-md bg-[#1B1613] px-5 py-4 text-[#F5EFE6]">
          <div>
            <p className="text-xs text-[#D99B3C]">October 12, 2019</p>
            <p className="font-display text-lg font-semibold">
              No Human Is Limited
            </p>
          </div>
          <span className="font-mono-tabular text-xl font-semibold text-[#F5EFE6]">
            01:59:40
          </span>
        </div>
      );

    default:
      return null;
  }
}

export function ArtifactModal({ artifact, onClose }: ArtifactModalProps) {
  const isBlueprint = artifact.theme === 'blueprint';
  const isReceipt = artifact.theme === 'receipt';

  const cardClasses = isBlueprint
    ? 'bg-[#1C2833] text-[#EEF3F7] border-[#9CC0D9]/25'
    : isReceipt
      ? 'bg-[#F8F5EE] text-[#221D18] border-[#221D18]/20 font-mono'
      : 'bg-[#F6EFE3] text-[#221A13] border-[#3E2F20]/20';

  const mutedClasses = isBlueprint ? 'text-[#A8C1D1]' : 'text-[#665544]';
  const highlightClasses = isBlueprint
    ? 'bg-[#121B22] border-[#9CC0D9]/25 text-[#F0C674]'
    : 'bg-[#1E1916] border-[#1E1916] text-[#F5EFE6]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/72 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={artifact.title}
      onClick={onClose}
    >
      <div
        className={`animate-soft-fade relative w-full max-w-lg rounded-lg border p-6 shadow-2xl ${cardClasses}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <p className={`text-xs font-medium ${mutedClasses}`}>
              {artifact.era} · {artifact.sourceLabel}
            </p>
            <h2
              className={`mt-1 text-2xl font-semibold tracking-tight ${
                isReceipt ? 'font-display' : 'font-display'
              }`}
            >
              {artifact.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close clue"
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B3C] ${
              isBlueprint
                ? 'text-[#A8C1D1] hover:bg-white/10 hover:text-white'
                : 'text-[#5A493A] hover:bg-black/10 hover:text-[#1F1813]'
            }`}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <ArtifactGraphic artifact={artifact} />

        <div className="space-y-3 text-[15px] leading-relaxed">
          {artifact.paragraphs.map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}
        </div>

        {artifact.highlightCode && (
          <div
            className={`mt-5 flex items-center justify-between gap-4 rounded-md border px-4 py-3 ${highlightClasses}`}
          >
            <span className="text-xs opacity-80">
              {artifact.highlightLabel ?? 'Clue'}
            </span>
            <span className="font-mono-tabular text-sm font-semibold tracking-wider">
              {artifact.highlightCode}
            </span>
          </div>
        )}

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-[#D99B3C] px-5 py-2 text-sm font-semibold text-[#17120D] transition-colors hover:bg-[#E5AE58] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B3C]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
