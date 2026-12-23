import { useState } from 'react';
import { ChevronLeft, ChevronRight, Image as ImageIcon, Maximize2 } from 'lucide-react';
import { WANDERLUST_SCREENSHOTS } from '../data/portfolio';

interface WanderlustPreviewProps {
  onOpenFullscreen?: () => void;
}

export function WanderlustPreview({ onOpenFullscreen }: WanderlustPreviewProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedMap, setFailedMap] = useState<Record<string, boolean>>({});

  const current = WANDERLUST_SCREENSHOTS[activeIndex];
  const hasMultiple = WANDERLUST_SCREENSHOTS.length > 1;

  const goPrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + WANDERLUST_SCREENSHOTS.length) % WANDERLUST_SCREENSHOTS.length
    );
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % WANDERLUST_SCREENSHOTS.length);
  };

  return (
    <div className="bg-[#F8F7FC] border border-[#E6E8F0] rounded-xl overflow-hidden flex flex-col">
      {/* Header strip */}
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-white border-b border-[#E6E8F0]">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[#DCE0EC]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#DCE0EC]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#DCE0EC]" />
        </div>
        <div className="text-[11px] font-mono text-[#5E6B85] truncate">
          wanderlust · {current.title.toLowerCase()}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] font-mono text-[#5E6B85] tabular-nums">
            {activeIndex + 1} / {WANDERLUST_SCREENSHOTS.length}
          </span>
          {onOpenFullscreen && (
            <button
              type="button"
              onClick={onOpenFullscreen}
              aria-label="Enlarge project screenshots"
              className="p-1 rounded-md text-[#5E6B85] hover:text-[#0F1E3D] hover:bg-[#F2F0FA] transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Main screenshot viewport */}
      <div className="relative bg-white aspect-[16/9] sm:aspect-[16/10] flex items-center justify-center p-2 sm:p-3 overflow-hidden">
        {failedMap[current.url] ? (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-[#F2F0FA] rounded-lg text-[#5E6B85]">
            <ImageIcon className="w-7 h-7 text-[#5B4FCF]" />
            <p className="text-xs font-medium text-[#0F1E3D]">{current.title}</p>
          </div>
        ) : (
          <img
            src={current.url}
            alt={current.alt}
            referrerPolicy="no-referrer"
            onError={() => setFailedMap((prev) => ({ ...prev, [current.url]: true }))}
            className="w-full h-full object-contain rounded-lg"
          />
        )}

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous screenshot"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/95 hover:bg-[#0F1E3D] text-[#0F1E3D] hover:text-white border border-[#DCE0EC] shadow-sm flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next screenshot"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/95 hover:bg-[#0F1E3D] text-[#0F1E3D] hover:text-white border border-[#DCE0EC] shadow-sm flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* Caption & Thumbnail Selector */}
      <div className="p-4 border-t border-[#E6E8F0] space-y-3 bg-[#F8F7FC]">
        <p className="text-xs text-[#3E4C66] leading-relaxed">{current.caption}</p>

        {hasMultiple && (
          <div className="grid grid-cols-3 gap-2.5">
            {WANDERLUST_SCREENSHOTS.map((shot, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={shot.url}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View screenshot: ${shot.title}`}
                  className={`group text-left rounded-lg overflow-hidden border transition-colors bg-white cursor-pointer ${
                    isSelected
                      ? 'border-[#5B4FCF] ring-1 ring-[#5B4FCF]'
                      : 'border-[#E6E8F0] hover:border-[#CFC7EE]'
                  }`}
                >
                  <div className="aspect-[16/10] bg-white p-1 overflow-hidden">
                    {failedMap[shot.url] ? (
                      <div className="w-full h-full bg-[#F2F0FA] rounded flex items-center justify-center">
                        <ImageIcon className="w-4 h-4 text-[#5B4FCF]" />
                      </div>
                    ) : (
                      <img
                        src={shot.url}
                        alt={shot.alt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedMap((prev) => ({ ...prev, [shot.url]: true }))
                        }
                        className="w-full h-full object-contain rounded transition-transform duration-150 group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                  <p
                    className={`px-2 py-1 text-[11px] font-medium truncate border-t border-[#F0F1F6] ${
                      isSelected ? 'text-[#5B4FCF] bg-[#F2F0FA]/60' : 'text-[#5E6B85]'
                    }`}
                  >
                    {shot.title}
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
