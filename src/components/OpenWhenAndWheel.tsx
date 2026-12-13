import {useEffect, useRef, useState} from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Gift,
  Mail,
  MailOpen,
  RotateCw,
  Sparkles,
} from 'lucide-react';
import {
  OpenWhenEnvelope,
  SPIN_WHEEL_OPTIONS,
  TrilingualText,
} from '../data/defaultKeepsake';
import {AppLang, PageId, TRANSLATIONS} from '../data/translations';

interface OpenWhenAndWheelProps {
  lang: AppLang;
  envelopes: OpenWhenEnvelope[];
  blessings: TrilingualText[];
  lastWheelSpinDate: string;
  lastWheelPrizeIndex: number | null;
  onOpenEnvelope: (id: string) => void;
  onWheelSpunToday: (dateStr: string, prizeIdx: number) => void;
  onFoundClue: (clueId: string) => void;
  onNavigate: (page: PageId) => void;
}

const SLICE_COLORS = [
  '#FBCFE8',
  '#FDE68A',
  '#F9A8D4',
  '#FECDD3',
  '#F5D0FE',
  '#FED7AA',
];

function getTodayDateString(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function createSlicePath(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
}

export function OpenWhenAndWheel({
  lang,
  envelopes,
  blessings,
  lastWheelSpinDate,
  lastWheelPrizeIndex,
  onOpenEnvelope,
  onWheelSpunToday,
  onFoundClue,
  onNavigate,
}: OpenWhenAndWheelProps) {
  const t = TRANSLATIONS[lang].openWhen;
  const todayStr = getTodayDateString();
  const alreadySpunToday =
    lastWheelSpinDate === todayStr && lastWheelPrizeIndex !== null;

  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const openedCount = envelopes.filter((e) => e.opened).length;

  const handleEnvelopeClick = (id: string, alreadyOpened: boolean) => {
    if (!alreadyOpened) {
      onOpenEnvelope(id);
      if (openedCount + 1 >= envelopes.length) {
        onFoundClue('clue_envelopes');
      }
    }
  };

  const handleSpin = () => {
    if (spinning || alreadySpunToday) return;
    setSpinning(true);
    const sliceCount = SPIN_WHEEL_OPTIONS.length;
    const winningIdx = Math.floor(Math.random() * sliceCount);
    const sliceAngle = 360 / sliceCount;
    const centerOfWinning = winningIdx * sliceAngle + sliceAngle / 2;
    const targetMod = (360 - centerOfWinning) % 360;
    const currentMod = rotation % 360;
    const delta = (targetMod - currentMod + 360) % 360;
    const nextRotation = rotation + 1440 + delta;
    setRotation(nextRotation);

    timerRef.current = window.setTimeout(() => {
      setSpinning(false);
      onWheelSpunToday(todayStr, winningIdx);
      onFoundClue('clue_wheel');
    }, 2400);
  };

  const [revealedBlessings, setRevealedBlessings] = useState<
    Record<number, boolean>
  >({0: true});

  const toggleBlessing = (idx: number) => {
    setRevealedBlessings((prev) => ({...prev, [idx]: !prev[idx]}));
  };

  const sliceAngle = 360 / SPIN_WHEEL_OPTIONS.length;
  const activePrize =
    alreadySpunToday && lastWheelPrizeIndex !== null
      ? SPIN_WHEEL_OPTIONS[lastWheelPrizeIndex]
      : null;

  return (
    <div className="bg-[var(--bg-canvas)]">
      {/* Section 1: 6 Open When Sealed Envelopes */}
      <section className="border-b border-[var(--border-main)] py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[var(--border-main)]">
            <div>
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
            <p className="text-xs font-medium text-[var(--accent)] tabular-nums shrink-0">
              {t.openedLabel}: {openedCount} / {envelopes.length}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {envelopes.map((env, idx) => (
              <article
                key={env.id}
                className="rounded-2xl border border-[var(--border-main)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-[var(--gold)]">
                    <span>#{String(idx + 1).padStart(2, '0')}</span>
                    {env.opened ? (
                      <MailOpen className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                    ) : (
                      <Mail className="w-4 h-4 text-[var(--gold)]" aria-hidden="true" />
                    )}
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[var(--text-main)] mt-3">
                    {env.title[lang]}
                  </h3>

                  {env.opened && (
                    <p className="font-prose text-sm leading-relaxed text-[var(--text-muted)] mt-4 pt-4 border-t border-[var(--border-soft)]">
                      “{env.message[lang]}”
                    </p>
                  )}
                </div>

                {!env.opened && (
                  <button
                    type="button"
                    onClick={() => handleEnvelopeClick(env.id, env.opened)}
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-xs font-medium rounded-md transition-colors cursor-pointer"
                  >
                    <MailOpen className="w-4 h-4" aria-hidden="true" />
                    <span>{t.openEnvelopeBtn}</span>
                  </button>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Once-a-Day Chai & Nakhra Decision Spin Wheel (Cleanly Without the 6-Item Bottom Grid) */}
      <section className="border-b border-[var(--border-main)] bg-[var(--bg-muted)] py-16 lg:py-24">
        <div className="max-w-[960px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[var(--gold)]">
              {t.wheelKicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-main)] mt-2 text-balance">
              {t.wheelTitle}
            </h2>
            <p className="font-prose text-sm sm:text-base text-[var(--text-muted)] mt-2">
              {t.wheelSubtitle}
            </p>
          </div>

          <div className="mt-10 flex flex-col items-center">
            <div
              className="w-0 h-0 border-l-[12px] border-r-[12px] border-t-[20px] border-l-transparent border-r-transparent border-t-[var(--accent)] mb-2"
              aria-hidden="true"
            />

            <div className="relative w-72 h-72 sm:w-88 sm:h-88">
              <svg
                viewBox="0 0 320 320"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  transition: 'transform 2.4s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="w-full h-full drop-shadow-md rounded-full border-4 border-[var(--border-main)] bg-[var(--bg-surface)]"
                aria-label="Once-a-day surprise spin wheel"
              >
                {SPIN_WHEEL_OPTIONS.map((_, idx) => {
                  const start = idx * sliceAngle;
                  const end = start + sliceAngle;
                  const midAngle = start + sliceAngle / 2;
                  return (
                    <g key={idx}>
                      <path
                        d={createSlicePath(160, 160, 152, start, end)}
                        fill={SLICE_COLORS[idx % SLICE_COLORS.length]}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      <text
                        x="160"
                        y="64"
                        textAnchor="middle"
                        fill="#1E181B"
                        fontSize="13"
                        fontWeight="600"
                        transform={`rotate(${midAngle} 160 160)`}
                      >
                        ★ #{idx + 1}
                      </text>
                    </g>
                  );
                })}
                <circle cx="160" cy="160" r="24" fill="var(--accent)" />
                <circle cx="160" cy="160" r="8" fill="#FFFFFF" />
              </svg>
            </div>

            <button
              type="button"
              disabled={spinning || alreadySpunToday}
              onClick={handleSpin}
              className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 min-h-[46px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-65 text-[var(--on-accent)] text-sm font-medium rounded-md transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              {alreadySpunToday ? (
                <>
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>{t.spunTodayBtn}</span>
                </>
              ) : (
                <>
                  <RotateCw
                    className={`w-4 h-4 ${spinning ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{spinning ? t.spinningText : t.spinBtn}</span>
                </>
              )}
            </button>

            {/* Today's Won Reward Card + Direct Link to Khwab & 8 January */}
            {activePrize && (
              <div className="mt-8 max-w-lg w-full rounded-2xl border border-[var(--gold)] bg-[var(--bg-surface)] p-7 text-center animate-page-enter">
                <div className="flex items-center justify-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[var(--gold)]">
                  <Gift className="w-4 h-4" aria-hidden="true" />
                  <span>{t.alreadySpunMsg}</span>
                </div>

                <h3 className="font-display text-3xl font-semibold text-[var(--text-main)] mt-3">
                  {activePrize[lang]}
                </h3>

                <p className="font-prose text-xs sm:text-sm text-[var(--text-muted)] mt-3">
                  {t.comeTomorrowMsg}
                </p>

                <button
                  type="button"
                  onClick={() => onNavigate('dreams')}
                  className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-md border border-[var(--border-main)] bg-[var(--bg-muted)] hover:border-[var(--accent)] text-xs font-medium text-[var(--accent)] cursor-pointer transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.exploreDreamsBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section 3: 21 Blessings / Level 21 Notes */}
      <section className="border-b border-[var(--border-main)] py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="pb-8 border-b border-[var(--border-main)]">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[var(--gold)]">
              {t.blessingsKicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-main)] mt-2 text-balance">
              {t.blessingsTitle}
            </h2>
            <p className="font-prose text-sm sm:text-base text-[var(--text-muted)] mt-2 max-w-2xl">
              {t.blessingsSubtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {blessings.map((note, idx) => {
              const isOpen = Boolean(revealedBlessings[idx]);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleBlessing(idx)}
                  className={`text-start rounded-xl border p-5 transition-colors cursor-pointer ${
                    isOpen
                      ? 'border-[var(--accent)] bg-[var(--bg-surface)]'
                      : 'border-[var(--border-main)] bg-[var(--bg-muted)] hover:border-[var(--accent)]'
                  }`}
                >
                  <p className="text-xs font-medium text-[var(--gold)] tabular-nums">
                    Note #{String(idx + 1).padStart(2, '0')} / 21
                  </p>
                  {isOpen ? (
                    <p className="font-prose text-sm leading-relaxed text-[var(--text-main)] mt-2">
                      {note[lang]}
                    </p>
                  ) : (
                    <p className="font-display italic text-lg text-[var(--text-subtle)] mt-2">
                      {t.openEnvelopeBtn}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
