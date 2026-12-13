import {Check, Compass, Heart, Home, Sparkles} from 'lucide-react';
import {BucketItem, TrilingualText} from '../data/defaultKeepsake';
import {AppLang, TRANSLATIONS} from '../data/translations';
import {ResilientImage} from './ResilientImage';

interface VisionBoardSectionProps {
  lang: AppLang;
  bucketList: BucketItem[];
  canimSigns: TrilingualText[];
  onToggleBucket: (id: string) => void;
}

export function VisionBoardSection({
  lang,
  bucketList,
  canimSigns,
  onToggleBucket,
}: VisionBoardSectionProps) {
  const t = TRANSLATIONS[lang].khwab;
  const checkedCount = bucketList.filter((b) => b.checked).length;

  return (
    <section
      id="khwab"
      className="border-b border-[var(--border-main)] bg-[var(--bg-muted)] py-16 lg:py-24"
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

        {/* Top Spotlight: Apna Chhota Sa Ghar & Mehroon Nisa */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 rounded-xl overflow-hidden border border-[var(--border-main)] bg-[var(--bg-surface)]">
            <div className="aspect-[4/3] bg-[var(--bg-muted)]">
              <ResilientImage
                src="/src/assets/images/dream_home_mehroon_nisa_1797144313095.jpg"
                alt="Sunlit kitchen wooden shelf with classic wristwatch, pink roses, and cottage sketch"
                fallbackTitle={t.homeTitle}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--accent)]">
                <Home className="w-4 h-4" aria-hidden="true" />
                <span>{t.homeTitle}</span>
              </div>
              <h3 className="font-display text-3xl font-semibold text-[var(--text-main)] mt-2">
                {t.homeTitle}
              </h3>
              <p className="font-prose text-sm sm:text-base leading-relaxed text-[var(--text-muted)] mt-2">
                {t.homeDesc}
              </p>
            </div>

            <div className="pt-6 border-t border-[var(--border-soft)]">
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--gold)]">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>{t.daughterTitle}</span>
              </div>
              <h3 className="font-display italic text-3xl font-semibold text-[var(--text-main)] mt-1">
                {t.daughterName}
              </h3>
              <p className="font-prose text-sm leading-relaxed text-[var(--text-muted)] mt-2">
                {t.daughterDesc}
              </p>
            </div>
          </div>
        </div>

        {/* 25 Shared Dreams & Promises */}
        <div className="mt-10 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[var(--border-soft)]">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-main)]">
                {t.bucketTitle}
              </h3>
            </div>
            <span className="text-xs font-medium text-[var(--accent)] tabular-nums">
              {checkedCount} / {bucketList.length} {t.bucketProgress}
            </span>
          </div>

          <ul className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3">
            {bucketList.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onToggleBucket(item.id)}
                  aria-pressed={item.checked}
                  className={`w-full h-full p-4 rounded-xl border flex items-start gap-3.5 text-start transition-colors cursor-pointer ${
                    item.checked
                      ? 'border-[var(--accent)] bg-[var(--bg-muted)]'
                      : 'border-[var(--border-soft)] bg-[var(--bg-surface)] hover:border-[var(--accent)]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                      item.checked
                        ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--on-accent)]'
                        : 'bg-[var(--bg-surface)] border-[var(--border-main)] text-transparent'
                    }`}
                  >
                    <Check className="w-3 h-3 stroke-[2.5]" />
                  </span>
                  <span>
                    <span className="block font-display text-lg sm:text-xl font-semibold text-[var(--text-main)]">
                      {item.label[lang]}
                    </span>
                    <span className="block font-prose text-xs text-[var(--text-muted)] mt-1">
                      {item.subtitle[lang]}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* 25 Cherished Signs & Beloved Habits About Canim */}
        <div className="mt-10 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <div className="pb-5 border-b border-[var(--border-soft)]">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[var(--gold)]">
              <Heart className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span>Canim × Mohtaram</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-main)] mt-1.5">
              {t.signsTitle}
            </h3>
            <p className="font-prose text-sm text-[var(--text-muted)] mt-1">
              {t.signsSubtitle}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {canimSigns.map((sign, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-muted)]"
              >
                <p className="font-prose text-sm leading-relaxed text-[var(--text-main)]">
                  {sign[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
