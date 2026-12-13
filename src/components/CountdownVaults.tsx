import {useEffect, useState} from 'react';
import {
  Cake,
  CheckCircle2,
  Circle,
  Flower2,
  Gift,
  Sparkles,
} from 'lucide-react';
import {ALL_CLUE_IDS} from '../data/defaultKeepsake';
import {AppLang, PageId, TRANSLATIONS} from '../data/translations';

interface CountdownVaultsProps {
  lang: AppLang;
  foundClues: string[];
  onNavigate: (page: PageId) => void;
}

interface RemainingTime {
  unlocked: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const JAN8_BIRTHDAY_MS = new Date('2027-01-08T00:00:00').getTime();

function computeRemaining(targetMs: number): RemainingTime {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return {unlocked: true, days: 0, hours: 0, minutes: 0, seconds: 0};
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return {unlocked: false, days, hours, minutes, seconds};
}

const CLUE_METADATA: Record<
  string,
  {page: PageId; label: Record<AppLang, string>}
> = {
  clue_polaroid: {
    page: 'kahani',
    label: {
      roman: 'Polaroid Kahani palat kar dekhein',
      en: 'Flip a Polaroid in Story & Fights',
      ur: 'کہانی کے صفحے پر پولارائڈ پلٹ کر دیکھیں',
    },
  },
  clue_rose: {
    page: 'gifts',
    label: {
      roman: '100 Roses — Bed 02 mein Rose #031 kholein',
      en: 'Open Rose #031 in Bed 02 (100 Rose Photos)',
      ur: '۱۰۰ گلابوں میں باغیچہ ۰۲ کا گلاب #۰۳۱ کھولیں',
    },
  },
  clue_envelopes: {
    page: 'open_when',
    label: {
      roman: 'Sab 6 Open When lifafe kholein',
      en: 'Unseal all 6 Open When Envelopes',
      ur: 'تمام ۶ اوپن وین لفافے کھولیں',
    },
  },
  clue_wheel: {
    page: 'open_when',
    label: {
      roman: 'Chai & Nakhra Spin Wheel ghumayein',
      en: 'Spin the Chai & Nakhra Wheel',
      ur: 'چائے و نخرہ فیصلہ وہیل گھمائیں',
    },
  },
  clue_paheli: {
    page: 'dreams',
    label: {
      roman: 'Secret Paheli Code suljhayein',
      en: 'Solve the Secret Code Riddle',
      ur: 'خفیہ پہیلی کا کوڈ حل کریں',
    },
  },
};

export function CountdownVaults({
  lang,
  foundClues,
  onNavigate,
}: CountdownVaultsProps) {
  const t = TRANSLATIONS[lang].countdowns;
  const [jan8, setJan8] = useState<RemainingTime>(() =>
    computeRemaining(JAN8_BIRTHDAY_MS)
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setJan8(computeRemaining(JAN8_BIRTHDAY_MS));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const allCluesFound = ALL_CLUE_IDS.every((id) => foundClues.includes(id));

  return (
    <div className="mt-12 pt-10 border-t border-[var(--border-main)] grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Card 1: 8 January — Canim Birthday Countdown & Direct Birthday Doorway */}
      <article className="rounded-2xl border border-[var(--border-main)] bg-[var(--bg-surface)] p-6 sm:p-8 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[var(--gold)]">
              {t.dec31Kicker}
            </p>
            <Flower2 className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-main)] mt-2">
            {t.dec31Title}
          </h2>
          <p className="font-prose text-sm text-[var(--text-muted)] mt-2 leading-relaxed">
            {jan8.unlocked ? t.dec31UnlockedDesc : t.dec31LockedDesc}
          </p>
        </div>

        <div className="mt-6">
          <div className="grid grid-cols-4 border border-[var(--border-main)] rounded-xl bg-[var(--bg-muted)] divide-x divide-[var(--border-main)] text-center">
            {[
              {val: jan8.days, unit: 'D'},
              {val: jan8.hours, unit: 'H'},
              {val: jan8.minutes, unit: 'M'},
              {val: jan8.seconds, unit: 'S'},
            ].map((cell) => (
              <div key={cell.unit} className="py-3 px-2">
                <div className="font-display text-2xl sm:text-3xl font-semibold text-[var(--accent)] tabular-nums">
                  {String(cell.val).padStart(2, '0')}
                </div>
                <div className="text-[11px] text-[var(--text-subtle)]">{cell.unit}</div>
              </div>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('birthday')}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-xs font-medium text-[var(--on-accent)] cursor-pointer transition-colors"
            >
              <Cake className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {lang === 'ur'
                  ? '۸ جنوری کیک اور دعائیں'
                  : lang === 'en'
                    ? '8 Jan Cake & Wishes'
                    : '8 Jan Cake & Duaein'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('jan8_meri_jaan')}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-md border border-[var(--border-main)] bg-[var(--bg-surface)] hover:border-[var(--accent)] text-xs font-medium text-[var(--accent)] cursor-pointer transition-colors"
            >
              <Flower2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {lang === 'ur'
                  ? 'میری جان کینم صفحہ'
                  : lang === 'en'
                    ? 'Meri Jaan Tribute Page'
                    : 'Meri Jaan Canim Page'}
              </span>
            </button>
          </div>
        </div>
      </article>

      {/* Card 2: 8 January Hidden Birthday Gift Quest */}
      <article className="rounded-2xl border border-[var(--border-main)] bg-[var(--bg-surface)] p-6 sm:p-8 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[var(--accent)]">
              {t.jan8Kicker}
            </p>
            <span className="text-xs font-medium text-[var(--accent)] tabular-nums">
              {t.cluesProgress}: {foundClues.length} / {ALL_CLUE_IDS.length}
            </span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-main)] mt-2">
            {t.jan8Title}
          </h2>
          <p className="font-prose text-sm text-[var(--text-muted)] mt-2 leading-relaxed">
            {t.jan8Desc}
          </p>

          <div className="mt-4 flex items-center gap-2 text-xs text-[var(--gold)]">
            <Gift className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Canim (C-A-N-I-M) · 08 January</span>
          </div>
        </div>

        {allCluesFound ? (
          <div className="mt-6 p-5 rounded-xl border border-[var(--gold)] bg-[var(--bg-muted)]">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[var(--gold)]">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>{t.jan8UnlockedTitle}</span>
            </div>
            <p className="font-prose text-sm leading-relaxed text-[var(--text-main)] mt-2">
              {t.jan8UnlockedMsg}
            </p>
          </div>
        ) : (
          <div className="mt-5 pt-4 border-t border-[var(--border-soft)] space-y-2">
            {ALL_CLUE_IDS.map((cid) => {
              const found = foundClues.includes(cid);
              const meta = CLUE_METADATA[cid];
              return (
                <button
                  key={cid}
                  type="button"
                  onClick={() => onNavigate(meta.page)}
                  className="w-full flex items-center justify-between gap-3 py-1.5 text-start text-xs hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    {found ? (
                      <CheckCircle2
                        className="w-4 h-4 text-[var(--accent)] shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <Circle
                        className="w-4 h-4 text-[var(--text-subtle)] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={
                        found
                          ? 'line-through text-[var(--text-subtle)]'
                          : 'text-[var(--text-main)]'
                      }
                    >
                      {meta.label[lang]}
                    </span>
                  </span>
                  <span className="text-[11px] text-[var(--accent)] shrink-0">→</span>
                </button>
              );
            })}
          </div>
        )}
      </article>
    </div>
  );
}
