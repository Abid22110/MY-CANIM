import {Heart, RotateCw} from 'lucide-react';
import {FightItem} from '../data/defaultKeepsake';
import {AppLang, TRANSLATIONS} from '../data/translations';

interface FightsSectionProps {
  lang: AppLang;
  fights: FightItem[];
  onToggleReveal: (id: string) => void;
}

export function FightsSection({
  lang,
  fights,
  onToggleReveal,
}: FightsSectionProps) {
  const t = TRANSLATIONS[lang].fights;

  return (
    <section
      id="fights"
      className="border-b border-[var(--border-main)] bg-[var(--bg-muted)] py-16 lg:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="pb-8 border-b border-[var(--border-main)]">
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[var(--accent)]">
            {t.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-main)] mt-2 text-balance">
            {t.title}
          </h2>
          <p className="font-prose text-sm sm:text-base text-[var(--text-muted)] mt-2 max-w-2xl">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {fights.map((item, idx) => (
            <article
              key={item.id}
              className={`rounded-xl border p-6 flex flex-col justify-between transition-colors duration-200 ${
                item.revealed
                  ? 'bg-[var(--bg-surface)] border-[var(--accent)]'
                  : 'bg-[var(--bg-canvas)] border-[var(--border-main)]'
              }`}
            >
              <div>
                <p className="text-xs text-[var(--accent)] tabular-nums">
                  {String(idx + 1).padStart(2, '0')} <span aria-hidden="true">·</span>{' '}
                  {item.revealed ? t.makeupLabel : t.fightLabel}
                </p>

                {item.revealed ? (
                  <p className="font-prose text-base leading-relaxed text-[var(--text-main)] mt-4">
                    {item.makeup[lang]}
                  </p>
                ) : (
                  <p className="font-display italic text-2xl leading-snug text-[var(--text-main)] mt-4">
                    {item.fight[lang]}
                  </p>
                )}
              </div>

              <div className="mt-8 pt-4 border-t border-[var(--border-soft)]">
                <button
                  type="button"
                  onClick={() => onToggleReveal(item.id)}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[var(--accent)] hover:opacity-80 cursor-pointer"
                >
                  {item.revealed ? (
                    <>
                      <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.hideBtn}</span>
                    </>
                  ) : (
                    <>
                      <Heart className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      <span>{t.revealBtn}</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
