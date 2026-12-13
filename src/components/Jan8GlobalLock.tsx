import {FormEvent, useEffect, useState} from 'react';
import {Flower2, KeyRound, Lock} from 'lucide-react';
import {AppLang, ThemeMood, TRANSLATIONS} from '../data/translations';
import {ResilientImage} from './ResilientImage';
import {RomanticAnimatedBackdrop} from './RomanticAnimatedBackdrop';

interface Jan8GlobalLockProps {
  lang: AppLang;
  theme: ThemeMood;
  creatorPasscode: string;
  onChangeLang: (lang: AppLang) => void;
  onUnlockCreatorPreview: () => void;
}

const JAN8_BIRTHDAY_MS = new Date('2027-01-08T00:00:00').getTime();

function computeRemaining() {
  const diff = Math.max(0, JAN8_BIRTHDAY_MS - Date.now());
  const totalSec = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSec / 86400),
    hours: Math.floor((totalSec % 86400) / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
  };
}

export function Jan8GlobalLock({
  lang,
  theme,
  creatorPasscode,
  onChangeLang,
  onUnlockCreatorPreview,
}: Jan8GlobalLockProps) {
  const t = TRANSLATIONS[lang].dec31Global;
  const [remaining, setRemaining] = useState(computeRemaining);
  const [showCreatorPrompt, setShowCreatorPrompt] = useState(false);
  const [creatorInput, setCreatorInput] = useState('');
  const [creatorError, setCreatorError] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining(computeRemaining());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCreatorSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (creatorInput.trim().toUpperCase() === creatorPasscode.toUpperCase()) {
      setCreatorError(false);
      onUnlockCreatorPreview();
    } else {
      setCreatorError(true);
    }
  };

  return (
    <main
      dir={lang === 'ur' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-main)] flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden"
    >
      <RomanticAnimatedBackdrop theme={theme} />

      <div className="max-w-2xl w-full rounded-2xl border border-[var(--border-main)] bg-[var(--bg-surface)]/95 backdrop-blur-sm overflow-hidden shadow-lg relative z-10">
        {/* Floral Bouquet Header Strip */}
        <div className="h-44 sm:h-52 relative overflow-hidden border-b border-[var(--border-main)] bg-[var(--bg-muted)]">
          <ResilientImage
            src="/src/assets/images/rose_pink_garden_cluster_1797145484068.jpg"
            alt="Fragrant pink garden rose bouquet blooming for Canim"
            fallbackTitle="Canim (C-A-N-I-M)"
            className="w-full h-full object-cover animate-hug-embrace"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-surface)] via-transparent to-black/25" />
          <div className="absolute bottom-4 inset-x-0 flex justify-center">
            <div className="w-12 h-12 rounded-full bg-[var(--bg-surface)] border border-[var(--border-main)] flex items-center justify-center text-[var(--accent)] shadow-sm">
              <Lock className="w-5 h-5" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="p-8 sm:p-10 text-center">
          {/* Language Switcher */}
          <div className="flex justify-center mb-5">
            <div className="inline-flex items-center gap-1 p-1 bg-[var(--bg-pill)] rounded-lg border border-[var(--border-main)]">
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
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    lang === code
                      ? 'bg-[var(--bg-surface)] text-[var(--accent)] shadow-xs'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-[var(--gold)]">
            <Flower2 className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
            <span>{t.kicker}</span>
            <Flower2 className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-main)] mt-2 text-balance">
            {t.title}
          </h1>
          <p className="font-prose text-sm sm:text-base text-[var(--text-muted)] mt-3 leading-relaxed">
            {t.subtitle}
          </p>

          {/* Full-Website Live Countdown to 8 January Midnight (Canim's Birthday) */}
          <div className="mt-7 grid grid-cols-4 border border-[var(--border-main)] rounded-xl bg-[var(--bg-muted)] divide-x divide-[var(--border-main)]">
            {[
              {val: remaining.days, label: t.days},
              {val: remaining.hours, label: t.hours},
              {val: remaining.minutes, label: t.minutes},
              {val: remaining.seconds, label: t.seconds},
            ].map((item) => (
              <div key={item.label} className="p-4">
                <div className="font-display text-3xl sm:text-4xl font-semibold text-[var(--accent)] tabular-nums">
                  {String(item.val).padStart(2, '0')}
                </div>
                <div className="text-xs text-[var(--text-subtle)] mt-1">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs text-[var(--text-subtle)]">{t.unlockNote}</p>

          {/* Discreet Creator Preview Access */}
          <div className="mt-7 pt-4 border-t border-[var(--border-soft)]">
            {!showCreatorPrompt ? (
              <button
                type="button"
                onClick={() => setShowCreatorPrompt(true)}
                className="text-[11px] text-[var(--text-subtle)] hover:text-[var(--accent)] cursor-pointer transition-colors"
              >
                Creator Key
              </button>
            ) : (
              <form
                onSubmit={handleCreatorSubmit}
                className="max-w-xs mx-auto space-y-2"
              >
                <div className="relative">
                  <KeyRound
                    className="w-3.5 h-3.5 text-[var(--accent)] absolute top-1/2 -translate-y-1/2 start-3"
                    aria-hidden="true"
                  />
                  <input
                    type="password"
                    value={creatorInput}
                    onChange={(e) => {
                      setCreatorInput(e.target.value);
                      if (creatorError) setCreatorError(false);
                    }}
                    placeholder="Creator key..."
                    aria-label="Creator key"
                    className="w-full ps-8 pe-3 py-2 bg-[var(--bg-muted)] border border-[var(--border-main)] rounded-md text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>
                {creatorError && (
                  <p className="text-[11px] text-[var(--accent)]">
                    Invalid creator key
                  </p>
                )}
                <div className="flex items-center justify-center gap-2">
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded bg-[var(--accent)] text-[var(--on-accent)] text-[11px] font-medium cursor-pointer"
                  >
                    Enter Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCreatorPrompt(false)}
                    className="px-3 py-1.5 rounded border border-[var(--border-main)] text-[11px] text-[var(--text-muted)] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
