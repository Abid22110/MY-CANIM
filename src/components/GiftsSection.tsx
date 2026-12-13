import {useEffect, useState} from 'react';
import {Check, Flower2, Gift, Heart, X} from 'lucide-react';
import {GiftItem} from '../data/defaultKeepsake';
import {AppLang, TRANSLATIONS} from '../data/translations';
import {ResilientImage} from './ResilientImage';

interface GiftsSectionProps {
  lang: AppLang;
  gifts: GiftItem[];
  onUnwrapGift: (id: string) => void;
}

export function GiftsSection({
  lang,
  gifts,
  onUnwrapGift,
}: GiftsSectionProps) {
  const t = TRANSLATIONS[lang].gifts;
  const [teddySqueezed, setTeddySqueezed] = useState(false);
  const [roseStageGift, setRoseStageGift] = useState<GiftItem | null>(null);

  useEffect(() => {
    if (!roseStageGift) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setRoseStageGift(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [roseStageGift]);

  const handleGiftButton = (gift: GiftItem) => {
    if (gift.unwrapped) return;
    // Step 1: Present a fresh rose first before opening the gift!
    setRoseStageGift(gift);
  };

  const handleAcceptRoseAndOpen = () => {
    if (!roseStageGift) return;
    onUnwrapGift(roseStageGift.id);
    setRoseStageGift(null);
  };

  const handleTeddyHug = () => {
    setTeddySqueezed(true);
    window.setTimeout(() => setTeddySqueezed(false), 2000);
  };

  return (
    <section
      id="gifts"
      className="border-b border-[var(--border-main)] bg-[var(--bg-canvas)] py-16 lg:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-12 border-b border-[var(--border-main)]">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[var(--accent)]">
              {t.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-main)] mt-2 text-balance">
              {t.title}
            </h2>
            <p className="font-prose text-base leading-relaxed text-[var(--text-muted)] mt-4 max-w-[54ch]">
              {t.subtitle}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[var(--border-main)] bg-[var(--bg-muted)]">
              <ResilientImage
                src="/src/assets/images/pink_gifts_chocolate_teddy_1797143402511.jpg"
                alt="Bouquet of pink roses, cream teddy bear, box of chocolates and pearl earrings"
                fallbackTitle={t.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {gifts.map((gift) => (
            <article
              key={gift.id}
              className={`rounded-xl border p-6 sm:p-7 transition-colors duration-150 flex flex-col justify-between ${
                gift.unwrapped
                  ? 'bg-[var(--bg-surface)] border-[var(--border-main)]'
                  : 'bg-[var(--bg-muted)] border-[var(--border-main)]'
              }`}
            >
              <div>
                <p className="text-xs text-[var(--accent)]">
                  {gift.subtitle[lang]}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-main)] mt-1.5">
                  {gift.title[lang]}
                </h3>

                {gift.unwrapped ? (
                  <div className="mt-4 space-y-4 animate-page-enter">
                    <p className="font-prose text-sm sm:text-base leading-relaxed text-[var(--text-muted)]">
                      {gift.note[lang]}
                    </p>
                    <ul className="space-y-1.5 pt-3 border-t border-[var(--border-soft)]">
                      {gift.itemsList.map((item, idx) => (
                        <li
                          key={idx}
                          className="text-xs text-[var(--text-muted)] flex items-center gap-2"
                        >
                          <Check
                            className="w-3.5 h-3.5 text-[var(--accent)] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="font-prose text-sm italic text-[var(--text-subtle)] mt-4">
                    {t.roseFirstKicker}...
                  </p>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border-soft)] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => handleGiftButton(gift)}
                  disabled={gift.unwrapped}
                  className={`inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    gift.unwrapped
                      ? 'bg-[var(--bg-muted)] text-[var(--accent)] border border-[var(--border-main)] cursor-default'
                      : 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] cursor-pointer'
                  }`}
                >
                  <Gift className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {gift.unwrapped ? t.unwrappedBadge : t.unwrapBtn}
                  </span>
                </button>

                {gift.category === 'teddy' && gift.unwrapped && (
                  <button
                    type="button"
                    onClick={handleTeddyHug}
                    className={`inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-md text-xs font-medium border border-[var(--accent)] transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      teddySqueezed
                        ? 'scale-105 bg-[var(--accent)] text-[var(--on-accent)]'
                        : 'text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)]'
                    }`}
                  >
                    <Heart className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    <span>
                      {teddySqueezed ? t.teddySqueezed : t.squeezeTeddy}
                    </span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Rose-First Gift Presentation Modal */}
      {roseStageGift && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.roseFirstTitle}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setRoseStageGift(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl overflow-hidden border border-[var(--border-main)] bg-[var(--bg-surface)] shadow-2xl animate-rose-offer"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setRoseStageGift(null)}
              aria-label="Close rose presentation"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[4/3] bg-[var(--bg-muted)]">
              <ResilientImage
                src="/src/assets/images/pastel_rose_petals_golden_hour_1797145042216.jpg"
                alt="Long-stem blush rose surrounded by petals and warm fairy lights"
                fallbackTitle={t.roseFirstTitle}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 text-center">
              <div className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent)]">
                <Flower2 className="w-4 h-4" aria-hidden="true" />
                <span>{t.roseFirstKicker}</span>
              </div>
              <h3 className="font-display text-3xl font-semibold text-[var(--text-main)] mt-2">
                {t.roseFirstTitle}
              </h3>
              <p className="font-prose text-sm text-[var(--text-muted)] mt-2">
                {t.roseFirstSubtitle}
              </p>

              <button
                type="button"
                onClick={handleAcceptRoseAndOpen}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-sm font-medium rounded-md transition-colors cursor-pointer"
              >
                <Gift className="w-4 h-4" aria-hidden="true" />
                <span>{t.acceptRoseBtn}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
