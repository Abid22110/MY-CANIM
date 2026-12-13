import {FormEvent, useState} from 'react';
import {Flower2, Heart, Lock} from 'lucide-react';
import {AppLang, ThemeMood, TRANSLATIONS} from '../data/translations';
import {ResilientImage} from './ResilientImage';
import {RomanticAnimatedBackdrop} from './RomanticAnimatedBackdrop';

interface PasswordGateProps {
  partnerName: string;
  expectedPasscode: string;
  lang: AppLang;
  theme: ThemeMood;
  onChangeLang: (lang: AppLang) => void;
  onUnlock: () => void;
}

export function PasswordGate({
  partnerName,
  expectedPasscode,
  lang,
  theme,
  onChangeLang,
  onUnlock,
}: PasswordGateProps) {
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);
  const t = TRANSLATIONS[lang].lock;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (input.trim().toUpperCase() === expectedPasscode.trim().toUpperCase()) {
      setError(false);
      onUnlock();
    } else {
      setError(true);
    }
  };

  return (
    <div
      dir={lang === 'ur' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-main)] flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden"
    >
      <RomanticAnimatedBackdrop theme={theme} />

      <div
        role="group"
        aria-label="Choose language"
        className="mb-8 inline-flex items-center gap-1 p-1 bg-[var(--bg-pill)] rounded-lg border border-[var(--border-main)] relative z-10"
      >
        {(
          [
            ['roman', 'Roman English'],
            ['en', 'English'],
            ['ur', 'اردو'],
          ] as [AppLang, string][]
        ).map(([code, label]) => (
          <button
            key={code}
            type="button"
            onClick={() => onChangeLang(code)}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              lang === code
                ? 'bg-[var(--bg-surface)] text-[var(--accent)] shadow-xs'
                : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="w-full max-w-3xl rounded-2xl border border-[var(--border-main)] bg-[var(--bg-surface)]/95 backdrop-blur-sm overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-sm relative z-10">
        <div className="md:col-span-5 bg-[var(--bg-muted)] relative min-h-[250px]">
          <ResilientImage
            src="/src/assets/images/couple_warm_hug_pink_1797143402331.jpg"
            alt="Warm embrace surrounded by pink roses"
            fallbackTitle={partnerName}
            className="w-full h-full md:absolute md:inset-0 object-cover animate-hug-embrace"
          />
        </div>

        <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-center">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] uppercase text-[var(--gold)]">
            <Flower2 className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>{t.kicker}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-main)] mt-2 text-balance">
            {t.title}
          </h1>
          <p className="font-prose text-sm leading-relaxed text-[var(--text-muted)] mt-3">
            {t.subtitle}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-3">
            <div className="relative">
              <Lock
                className="w-4 h-4 text-[var(--accent)] opacity-70 absolute top-1/2 -translate-y-1/2 start-3.5"
                aria-hidden="true"
              />
              <input
                type="password"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (error) setError(false);
                }}
                placeholder={t.placeholder}
                aria-label={t.placeholder}
                className="w-full ps-10 pe-4 py-3 min-h-[44px] bg-[var(--bg-canvas)] border border-[var(--border-main)] rounded-md text-sm text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent)]"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-[var(--accent)]">
                {t.wrongError}
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-sm font-medium rounded-md transition-colors cursor-pointer"
            >
              <Heart className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>{t.unlockBtn}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
