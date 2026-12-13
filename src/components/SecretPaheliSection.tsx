import {FormEvent, useState} from 'react';
import {KeyRound, LockOpen} from 'lucide-react';
import {TrilingualText} from '../data/defaultKeepsake';
import {AppLang, TRANSLATIONS} from '../data/translations';

interface SecretPaheliSectionProps {
  lang: AppLang;
  isUnlocked: boolean;
  letterParagraphs: TrilingualText[];
  onUnlockSecret: () => void;
}

const VALID_CODES = [
  '13-21-8-20-1-18-1-13',
  '1321820118113',
  'MUHTARAM',
  'MOHTARAM',
  'CANIM',
];

export function SecretPaheliSection({
  lang,
  isUnlocked,
  letterParagraphs,
  onUnlockSecret,
}: SecretPaheliSectionProps) {
  const t = TRANSLATIONS[lang].secret;
  const [codeInput, setCodeInput] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = codeInput.trim().toUpperCase();
    if (VALID_CODES.includes(cleaned)) {
      setError(false);
      onUnlockSecret();
    } else {
      setError(true);
    }
  };

  return (
    <section
      id="secret-lock"
      className="border-b border-[var(--border-main)] bg-[var(--bg-canvas)] py-16 lg:py-24"
    >
      <div className="max-w-[960px] mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[var(--gold)]">
            {t.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-main)] mt-2 text-balance">
            {t.title}
          </h2>
          <p className="font-prose text-sm sm:text-base text-[var(--text-muted)] mt-3">
            {t.subtitle}
          </p>
        </div>

        {!isUnlocked ? (
          <div className="mt-8 max-w-lg mx-auto rounded-2xl border border-[var(--border-main)] bg-[var(--bg-muted)] p-7 sm:p-9">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <KeyRound
                  className="w-4 h-4 text-[var(--accent)] absolute top-1/2 -translate-y-1/2 start-3.5"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={codeInput}
                  onChange={(e) => {
                    setCodeInput(e.target.value);
                    if (error) setError(false);
                  }}
                  placeholder={t.placeholder}
                  aria-label={t.placeholder}
                  className="w-full ps-10 pe-4 py-3 min-h-[44px] bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-md text-sm text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent)]"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-[var(--accent)]">
                  {t.wrongCode}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-sm font-medium rounded-md transition-colors cursor-pointer"
              >
                <LockOpen className="w-4 h-4" aria-hidden="true" />
                <span>{t.unlockBtn}</span>
              </button>
            </form>

            <p className="mt-4 text-xs text-center text-[var(--text-subtle)]">
              {t.hint}
            </p>
          </div>
        ) : (
          <article className="mt-10 rounded-2xl border border-[var(--border-main)] bg-[var(--bg-surface)] p-8 sm:p-12 shadow-xs animate-page-enter">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[var(--accent)]">
              {t.unlockedLabel}
            </p>
            <div className="mt-6 space-y-5 font-prose text-base sm:text-[17px] leading-[1.85] text-[var(--text-main)]">
              {letterParagraphs.map((para, idx) => (
                <p key={idx}>{para[lang]}</p>
              ))}
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
