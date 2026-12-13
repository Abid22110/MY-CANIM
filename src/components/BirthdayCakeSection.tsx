import {Flame, Flower2, RotateCcw, Sparkles} from 'lucide-react';
import {TrilingualText} from '../data/defaultKeepsake';
import {AppLang, TRANSLATIONS} from '../data/translations';

interface BirthdayCakeSectionProps {
  lang: AppLang;
  candlesBlown: boolean;
  wishesParagraphs: TrilingualText[];
  onToggleCandles: () => void;
}

const CONFETTI_PIECES = [
  {left: '6%', top: '12%', color: '#DB2777', kind: 'petal'},
  {left: '14%', top: '24%', color: '#D97706', kind: 'star'},
  {left: '24%', top: '10%', color: '#EC4899', kind: 'petal'},
  {left: '35%', top: '18%', color: '#F59E0B', kind: 'star'},
  {left: '48%', top: '8%', color: '#BE185D', kind: 'petal'},
  {left: '58%', top: '22%', color: '#D97706', kind: 'star'},
  {left: '69%', top: '12%', color: '#EC4899', kind: 'petal'},
  {left: '80%', top: '20%', color: '#F59E0B', kind: 'star'},
  {left: '90%', top: '10%', color: '#BE185D', kind: 'petal'},
];

export function BirthdayCakeSection({
  lang,
  candlesBlown,
  wishesParagraphs,
  onToggleCandles,
}: BirthdayCakeSectionProps) {
  const t = TRANSLATIONS[lang].birthday;
  const candleIndices = Array.from({length: 21}, (_, i) => i);

  return (
    <section
      id="birthday"
      className="border-b border-[var(--border-main)] py-16 lg:py-24 bg-[var(--bg-canvas)]"
    >
      <div className="max-w-[1000px] mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-[var(--gold)]">
            <Flower2 className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
            <span>{t.kicker}</span>
            <Flower2 className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[var(--text-main)] mt-2 text-balance">
            {t.title}
          </h2>
          <p className="font-prose text-sm sm:text-base text-[var(--text-muted)] mt-3">
            {t.subtitle}
          </p>
        </div>

        {/* Interactive 21-Candle Virtual Birthday Cake for Canim (8 January) */}
        <div className="mt-10 relative rounded-2xl border border-[var(--border-main)] bg-[var(--bg-surface)] p-8 sm:p-12 overflow-hidden text-center">
          {candlesBlown && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              {CONFETTI_PIECES.map((c, idx) => (
                <span
                  key={idx}
                  style={{left: c.left, top: c.top, color: c.color}}
                  className="absolute text-xl opacity-90 transition-transform duration-500"
                >
                  {c.kind === 'star' ? '✦' : '✿'}
                </span>
              ))}
            </div>
          )}

          <div
            onClick={onToggleCandles}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onToggleCandles();
              }
            }}
            aria-label={candlesBlown ? t.relightBtn : t.blowBtn}
            className="max-w-md mx-auto cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            <div className="flex items-end justify-center gap-1 sm:gap-1.5 px-4">
              {candleIndices.map((idx) => (
                <div key={idx} className="flex flex-col items-center">
                  {!candlesBlown ? (
                    <span
                      className="w-2 h-3 rounded-full bg-gradient-to-t from-[#F59E0B] via-[#FDE047] to-white shadow-[0_0_8px_rgba(245,158,11,0.8)] animate-candle-flicker"
                      aria-hidden="true"
                    />
                  ) : (
                    <span
                      className="w-1 h-2 rounded-full bg-[#D6D3D1]/70 mb-1"
                      aria-hidden="true"
                    />
                  )}
                  <span className="w-1.5 sm:w-2 h-7 sm:h-8 rounded-t-sm bg-gradient-to-b from-[#FBCFE8] to-[#F472B6] border border-[#DB2777]/30" />
                </div>
              ))}
            </div>

            <div className="mx-auto w-64 sm:w-80 h-14 rounded-t-2xl bg-[var(--accent-soft)] border border-[var(--border-main)] flex items-center justify-center relative">
              <span className="font-display italic text-lg font-semibold text-[var(--accent)]">
                8 Jan · Meri Jaan Canim
              </span>
            </div>
            <div className="mx-auto w-76 sm:w-96 h-16 rounded-t-xl rounded-b-lg bg-[var(--bg-muted)] border border-[var(--border-main)] flex items-center justify-center">
              <span className="text-xs tracking-[0.16em] uppercase text-[var(--gold)]">
                Canim (C-A-N-I-M) × Forever
              </span>
            </div>
            <div className="mx-auto w-80 sm:w-[26rem] h-3 rounded-full bg-[var(--border-main)]" />
          </div>

          <p className="mt-6 font-display italic text-2xl text-[var(--accent)]">
            {candlesBlown ? t.candlesBlown : t.candlesLit}
          </p>

          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={onToggleCandles}
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-sm font-medium rounded-md transition-colors cursor-pointer"
            >
              {candlesBlown ? (
                <>
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>{t.relightBtn}</span>
                </>
              ) : (
                <>
                  <Flame className="w-4 h-4" aria-hidden="true" />
                  <span>{t.blowBtn}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <article className="mt-10 rounded-2xl border border-[var(--border-main)] bg-[var(--bg-surface)] p-8 sm:p-10">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[var(--gold)]">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>{t.letterHeading}</span>
          </div>
          <h3 className="font-display text-3xl font-semibold text-[var(--text-main)] mt-2">
            {t.wishGrantedTitle}
          </h3>
          <div className="mt-5 space-y-4 font-prose text-base sm:text-[17px] leading-[1.85] text-[var(--text-muted)]">
            {wishesParagraphs.map((para, idx) => (
              <p key={idx}>{para[lang]}</p>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
