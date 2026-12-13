import {useState} from 'react';
import {Award, Check, Heart, MessageCircleHeart} from 'lucide-react';
import {AwardBadge, TrilingualText} from '../data/defaultKeepsake';
import {AppLang, TRANSLATIONS} from '../data/translations';

interface NakhreContractSectionProps {
  lang: AppLang;
  clauses: TrilingualText[];
  agreed: boolean;
  awards: AwardBadge[];
  onAgreeForever: () => void;
}

const TRANSLATOR_RESPONSES: Record<AppLang, string[]> = {
  roman: [
    'Asal matlab: Pyaar se mana lijiye!',
    'Asal matlab: Aik tight jhappi aur imli chocolate ki zaroorat hai!',
    'Asal matlab: Sirf aap ka intezaar ho raha hai, jaldi se pyaar se baat karein!',
  ],
  en: [
    'Actual meaning: Come win me over sweetly!',
    'Actual meaning: Needs one tight hug and imli chocolate immediately!',
    'Actual meaning: Just waiting for you to say something sweet!',
  ],
  ur: [
    'اصل مطلب: پیار سے منا لیجیے!',
    'اصل مطلب: ابھی ایک پیاری جھپی اور املی چاکلیٹ کی ضرورت ہے!',
    'اصل مطلب: بس آپ کی پیار بھری باتوں کا انتظار ہو رہا ہے!',
  ],
};

export function NakhreContractSection({
  lang,
  clauses,
  agreed,
  awards,
  onAgreeForever,
}: NakhreContractSectionProps) {
  const t = TRANSLATIONS[lang].nakhre;
  const [clickCount, setClickCount] = useState(0);

  const responses = TRANSLATOR_RESPONSES[lang];
  const currentTranslation =
    clickCount > 0 ? responses[(clickCount - 1) % responses.length] : null;

  return (
    <section
      id="nakhre"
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

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
              <MessageCircleHeart className="w-4 h-4" aria-hidden="true" />
              <span>{t.translatorTitle}</span>
            </div>

            <p className="font-prose text-sm leading-relaxed text-[var(--text-muted)] mt-3">
              {t.translatorHint}
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => setClickCount((prev) => prev + 1)}
                className="px-6 py-3 min-h-[44px] bg-[var(--text-main)] hover:opacity-90 text-[var(--bg-surface)] text-sm font-medium rounded-md transition-opacity cursor-pointer"
              >
                {t.theekHaiBtn}
              </button>
            </div>

            {currentTranslation && (
              <div
                role="status"
                className="mt-6 p-4 rounded-lg bg-[var(--accent-soft)] border border-[var(--border-main)]"
              >
                <p className="font-display italic text-2xl text-[var(--accent)]">
                  {currentTranslation}
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] p-6 sm:p-8">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-main)]">
              {t.contractTitle}
            </h3>
            <p className="font-prose text-sm text-[var(--text-muted)] mt-1">
              {t.contractSubtitle}
            </p>

            <ul className="mt-6 divide-y divide-[var(--border-soft)] border-t border-b border-[var(--border-soft)]">
              {clauses.map((clause, idx) => (
                <li
                  key={idx}
                  className="py-3.5 flex items-start gap-3 text-sm text-[var(--text-main)]"
                >
                  <Check
                    className="w-4 h-4 text-[var(--accent)] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-prose leading-relaxed">
                    {clause[lang]}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={onAgreeForever}
                className={`inline-flex items-center gap-2 px-6 py-3 min-h-[44px] text-sm font-medium rounded-md transition-colors cursor-pointer ${
                  agreed
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]'
                    : 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)]'
                }`}
              >
                <Heart className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>{agreed ? t.agreedText : t.agreeBtn}</span>
              </button>

              {agreed && (
                <span className="text-xs font-medium text-[var(--gold)]">
                  Canim (C-A-N-I-M) × Forever · Signed
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-10 border-t border-[var(--border-main)]">
          <h3 className="font-display text-2xl font-semibold text-[var(--text-main)] mb-6">
            {t.awardsTitle}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {awards.map((award) => (
              <article
                key={award.id}
                className="rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--gold)]">
                    <span>{award.recipient}</span>
                    <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </div>
                  <h4 className="font-display text-2xl font-semibold text-[var(--text-main)] mt-2">
                    {award.title}
                  </h4>
                  <p className="font-prose text-xs sm:text-sm leading-relaxed text-[var(--text-muted)] mt-2">
                    {award.citation[lang]}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
