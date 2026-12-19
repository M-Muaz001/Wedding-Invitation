import { ChevronLeft, ChevronRight } from 'lucide-react'

const LABELS = ['Invitation', 'Date', 'Dua', 'Mehndi', 'Barat', 'Walima', 'Venues']

export default function Navigation({ current, total, onBack, onNext, canGoNext = true, nextLabel = 'Continue' }) {
  const isFirst = current === 0
  const isLast = current === total - 1

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(0.9rem,env(safe-area-inset-bottom))] pt-3 sm:px-6"
      aria-label="Invitation navigation"
    >
      <div className="mx-auto flex max-w-xl items-center justify-between gap-3 rounded-2xl border border-gold/30 bg-ivory/85 px-3 py-2.5 shadow-card backdrop-blur-md sm:px-4">
        <button
          type="button"
          onClick={onBack}
          disabled={isFirst}
          aria-label="Go to previous page"
          className="flex h-11 w-11 items-center justify-center rounded-full text-emerald transition-all duration-300 hover:bg-emerald/10 disabled:pointer-events-none disabled:opacity-25 sm:h-10 sm:w-10"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
        </button>

        {/* Progress dots */}
        <div className="flex flex-1 items-center justify-center gap-2" role="tablist" aria-label="Progress">
          <div className="flex items-center gap-1.5">
            {Array.from({ length: total }).map((_, i) => (
              <span
                key={i}
                role="tab"
                aria-selected={i === current}
                aria-label={`${LABELS[i] || `Page ${i + 1}`}${i === current ? ' (current)' : ''}`}
                className={`block rounded-full transition-all duration-500 ${
                  i === current
                    ? 'h-1.5 w-5 bg-gold'
                    : i < current
                    ? 'h-1.5 w-1.5 bg-gold/60'
                    : 'h-1.5 w-1.5 bg-emerald/20'
                }`}
              />
            ))}
          </div>
          <span className="ml-2 hidden font-body text-[11px] uppercase tracking-[0.15em] text-emerald/60 sm:inline">
            {String(current + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>

        {isLast ? (
          <div className="h-11 w-11 sm:h-10 sm:w-10" aria-hidden="true" />
        ) : (
          <button
            type="button"
            onClick={onNext}
            disabled={!canGoNext}
            aria-label={nextLabel}
            className="flex h-11 w-11 items-center justify-center rounded-full text-emerald transition-all duration-300 hover:bg-emerald/10 disabled:pointer-events-none disabled:opacity-25 sm:h-10 sm:w-10"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
          </button>
        )}
      </div>
    </nav>
  )
}
