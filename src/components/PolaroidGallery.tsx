import {useState} from 'react';
import {RotateCw} from 'lucide-react';
import {PolaroidMoment} from '../data/defaultKeepsake';
import {AppLang, TRANSLATIONS} from '../data/translations';
import {ResilientImage} from './ResilientImage';

interface PolaroidGalleryProps {
  lang: AppLang;
  polaroids: PolaroidMoment[];
  onFoundClue?: (clueId: string) => void;
}

export function PolaroidGallery({
  lang,
  polaroids,
  onFoundClue,
}: PolaroidGalleryProps) {
  const t = TRANSLATIONS[lang].kahani;
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) => {
    const nextFlipped = !flippedIds[id];
    setFlippedIds((prev) => ({...prev, [id]: nextFlipped}));
    if (nextFlipped) {
      onFoundClue?.('clue_polaroid');
    }
  };

  return (
    <section
      id="kahani"
      className="border-b border-[var(--border-main)] bg-[var(--bg-canvas)] py-16 lg:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="pb-8 border-b border-[var(--border-main)]">
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[var(--gold)]">
            {t.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-main)] mt-2 text-balance">
            {t.title}
          </h2>
          <p className="font-prose text-sm sm:text-base text-[var(--text-muted)] mt-2 max-w-2xl">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {polaroids.map((item) => {
            const isFlipped = Boolean(flippedIds[item.id]);

            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => toggleFlip(item.id)}
                  aria-pressed={isFlipped}
                  className="w-full h-full text-start bg-[var(--bg-surface)] rounded-xl border border-[var(--border-main)] hover:border-[var(--accent)] p-4 pb-6 shadow-xs transition-transform duration-200 hover:-translate-y-1 cursor-pointer flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  {!isFlipped ? (
                    <div>
                      <div className="aspect-[4/3] w-full rounded-lg overflow-hidden bg-[var(--bg-muted)] border border-[var(--border-soft)]">
                        <ResilientImage
                          src={item.imageSrc}
                          alt={item.imageAlt}
                          fallbackTitle={item.title[lang]}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="mt-5 px-1">
                        <p className="text-xs text-[var(--text-subtle)]">
                          {item.dateLabel}
                        </p>
                        <h3 className="font-display italic text-2xl font-semibold text-[var(--text-main)] mt-1">
                          {item.title[lang]}
                        </h3>
                      </div>
                    </div>
                  ) : (
                    <div className="min-h-[260px] rounded-lg bg-[var(--bg-muted)] border border-[var(--border-main)] p-6 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-medium text-[var(--accent)]">
                          {item.title[lang]}
                        </p>
                        <p className="font-prose text-base leading-relaxed text-[var(--text-main)] mt-4">
                          “{item.memory[lang]}”
                        </p>
                      </div>
                      <p className="text-xs text-[var(--text-subtle)] mt-6">
                        Canim (C-A-N-I-M) × Forever
                      </p>
                    </div>
                  )}

                  <div className="mt-4 pt-3 border-t border-[var(--border-soft)] px-1 flex items-center justify-between text-xs text-[var(--accent)]">
                    <span>{isFlipped ? t.tapToReturn : t.tapToFlip}</span>
                    <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
