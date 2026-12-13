import {useEffect, useState} from 'react';
import {
  ArrowRight,
  Cake,
  Compass,
  Flower2,
  Gift,
  Heart,
  Lock,
  MailOpen,
  Music,
  Palette,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {CANIM_NICKNAMES, KeepsakeData} from '../data/defaultKeepsake';
import {
  AppLang,
  PageId,
  THEME_LABELS,
  ThemeMood,
  TRANSLATIONS,
} from '../data/translations';
import {startInstrumental, stopInstrumental} from '../utils/instrumentalAudio';
import {CountdownVaults} from './CountdownVaults';
import {ResilientImage} from './ResilientImage';

interface HeroSectionProps {
  data: KeepsakeData;
  onChangeLang: (lang: AppLang) => void;
  onChangeTheme: (theme: ThemeMood) => void;
  onSendHug: () => void;
  onLockSite: () => void;
  onNavigate: (page: PageId) => void;
}

interface ElapsedBreakdown {
  years: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalDays: number;
}

function computeElapsed(startDateStr: string): ElapsedBreakdown {
  const parsed = new Date(`${startDateStr}T00:00:00`);
  const start = Number.isNaN(parsed.getTime())
    ? new Date('2024-02-14T00:00:00')
    : parsed;
  const now = new Date();
  const diffMs = Math.max(0, now.getTime() - start.getTime());

  const totalSeconds = Math.floor(diffMs / 1000);
  const totalMinutes = Math.floor(totalSeconds / 60);
  const totalHours = Math.floor(totalMinutes / 60);
  const totalDays = Math.floor(totalHours / 24);

  return {
    years: Math.floor(totalDays / 365),
    days: totalDays % 365,
    hours: totalHours % 24,
    minutes: totalMinutes % 60,
    seconds: totalSeconds % 60,
    totalDays,
  };
}

const THEMES_ORDER: ThemeMood[] = [
  'romantic',
  'sad',
  'love',
  'pyaar',
  'aap_aur_main',
];

export function HeroSection({
  data,
  onChangeLang,
  onChangeTheme,
  onSendHug,
  onLockSite,
  onNavigate,
}: HeroSectionProps) {
  const lang = data.language;
  const t = TRANSLATIONS[lang].hero;

  const [elapsed, setElapsed] = useState<ElapsedBreakdown>(() =>
    computeElapsed(data.startDate)
  );
  const [hugBurst, setHugBurst] = useState(false);
  const [isPlayingTune, setIsPlayingTune] = useState(false);

  useEffect(() => {
    setElapsed(computeElapsed(data.startDate));
    const timer = window.setInterval(() => {
      setElapsed(computeElapsed(data.startDate));
    }, 1000);
    return () => {
      window.clearInterval(timer);
      stopInstrumental();
    };
  }, [data.startDate]);

  const handleHugClick = () => {
    onSendHug();
    setHugBurst(true);
    window.setTimeout(() => setHugBurst(false), 1800);
  };

  const handleToggleTune = () => {
    if (isPlayingTune) {
      stopInstrumental();
      setIsPlayingTune(false);
    } else {
      const started = startInstrumental();
      if (started) setIsPlayingTune(true);
    }
  };

  const giftsEarnedLabel =
    lang === 'ur'
      ? 'تحفے ملے'
      : lang === 'en'
        ? 'Gifts collected'
        : 'Tohfe mile';

  const doorways: {
    page: PageId;
    num: string;
    title: string;
    desc: string;
    icon: typeof Music;
  }[] = [
    {
      page: 'music',
      num: '01',
      title:
        lang === 'ur'
          ? '۵ رومانوی گانے (ستندر سرتاج)'
          : lang === 'en'
            ? '5 Romantic Songs & Satinder Sartaaj'
            : '5 Special Gaane (Satinder Sartaaj)',
      desc:
        lang === 'ur'
          ? 'تمام ۵ پسندیدہ گانے یہیں سنیں'
          : lang === 'en'
            ? 'Listen to all 5 love songs right inside the site'
            : 'Satinder Sartaaj aur aap ke diye hue sab 5 gaane sunen',
      icon: Music,
    },
    {
      page: 'kahani',
      num: '02',
      title:
        lang === 'ur'
          ? 'ہماری کہانی، وہ دن رات اور نوک جھونک'
          : lang === 'en'
            ? '6 Polaroid Memories & Cute Fights'
            : '6 Polaroids, Ek Din-Raat & Nok-Jhok',
      desc:
        lang === 'ur'
          ? '۶ پولارائڈ تصاویر (ہمارا دن رات کا ساتھ) اور پیار بھری لڑائیاں'
          : lang === 'en'
            ? '6 flip Polaroids incl. our day-night memory, cute fights & clue'
            : 'Fairy lights, chai date, hamara ek din-raat & 1 hidden clue',
      icon: Heart,
    },
    {
      page: 'nakhre',
      num: '03',
      title:
        lang === 'ur'
          ? 'نخرہ مترجم، معاہدہ اور ایوارڈز'
          : lang === 'en'
            ? 'Nakhra Translator, Contract & Awards'
            : 'Nakhra Translator, Muaahida & Awards',
      desc:
        lang === 'ur'
          ? '’’ٹھیک ہے‘‘ کا مطلب، معاہدہ اور کینم کے ۴ خاص ایوارڈز'
          : lang === 'en'
            ? 'Tap "Theek hai", seal our contract & view Canim’s 4 awards'
            : '"Theek hai" button, agreement & Canim ke 4 special awards',
      icon: Sparkles,
    },
    {
      page: 'gifts',
      num: '04',
      title:
        lang === 'ur'
          ? 'پھولوں والے تحفے اور ۱۰۰ گلاب فوٹوز'
          : lang === 'en'
            ? 'Rose-Offered Gifts & 100 Rose Photos'
            : 'Phool Se Khulne Wale Gifts & 100 Roses',
      desc:
        lang === 'ur'
          ? 'پہلے گلاب پیش ہو پھر تحفہ، اور ۱۰۰ الگ پیغامات والی تصاویر'
          : lang === 'en'
            ? 'Rose-offered gifts + 100 real rose photos with unique notes'
            : 'Chocolates + imli, teddy & 100 rose photos (Rose #031 clue)',
      icon: Flower2,
    },
    {
      page: 'open_when',
      num: '05',
      title:
        lang === 'ur'
          ? 'اوپن وین لفافے، روزانہ وہیل اور ۲۱ نوٹس'
          : lang === 'en'
            ? 'Open When Envelopes, Daily Wheel & 21 Notes'
            : 'Open When Lifafe, Daily Wheel & 21 Notes',
      desc:
        lang === 'ur'
          ? '۶ لفافے، دن میں ۱ بار گھومنے والا وہیل اور ۲۱ پیاری باتیں'
          : lang === 'en'
            ? '6 sealed envelopes, 1-spin/day wheel & 21 sweet notes'
            : '6 envelopes, once-a-day spin wheel & 21 sweet notes',
      icon: MailOpen,
    },
    {
      page: 'dreams',
      num: '06',
      title:
        lang === 'ur'
          ? 'خفیہ پہیلی، ۲۵ خواب اور ۲۵ نشانیاں'
          : lang === 'en'
            ? 'Secret Code, 25 Dreams & 25 Signs'
            : 'Secret Paheli, 25 Khwab & 25 Nishaniyan',
      desc:
        lang === 'ur'
          ? 'کینم کا خط، ۲۵ خواب، مہرون نساء اور جانم کی ۲۵ نشانیاں'
          : lang === 'en'
            ? 'Love letter for Canim, 25 dreams & 25 cherished signs'
            : 'Secret code, 25 khwab, Mehroon Nisa & Canim ki 25 nishaniyan',
      icon: Compass,
    },
  ];

  return (
    <section
      id="top"
      className="relative border-b border-[var(--border-main)] bg-transparent"
    >
      <div className="max-w-[1200px] mx-auto px-6 pt-8 pb-16 relative z-10">
        {/* Toolbar: 5 Mood Themes + 3 Languages + Lock */}
        <div className="pb-6 mb-8 border-b border-[var(--border-main)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-subtle)] me-1">
              <Palette className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>{t.themeLabel}:</span>
            </span>
            <div
              role="group"
              aria-label="Mood themes"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[var(--bg-pill)] rounded-lg border border-[var(--border-main)]"
            >
              {THEMES_ORDER.map((themeKey) => {
                const isSelected = data.theme === themeKey;
                return (
                  <button
                    key={themeKey}
                    type="button"
                    onClick={() => onChangeTheme(themeKey)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[var(--bg-surface)] text-[var(--accent)] shadow-xs'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    {THEME_LABELS[themeKey][lang]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center gap-1 p-1 bg-[var(--bg-pill)] rounded-lg border border-[var(--border-main)]"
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
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    lang === code
                      ? 'bg-[var(--bg-surface)] text-[var(--accent)] shadow-xs'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onLockSite}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-md border border-[var(--border-main)] bg-[var(--bg-surface)] hover:border-[var(--accent)] text-xs font-medium text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Lock</span>
            </button>
          </div>
        </div>

        {/* Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[var(--gold)] mb-4">
                {t.kicker} <span aria-hidden="true">·</span> {t.hugsSentLabel}:{' '}
                <span className="tabular-nums text-[var(--accent)]">
                  {data.hugCount}
                </span>{' '}
                <span aria-hidden="true">·</span> {giftsEarnedLabel}:{' '}
                <span className="tabular-nums text-[var(--accent)]">
                  {data.miniGiftsCount}
                </span>
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold leading-[1.1] tracking-tight text-[var(--text-main)] text-balance max-w-xl">
                {t.title}
              </h1>

              <p className="font-prose mt-5 text-base sm:text-lg leading-relaxed text-[var(--text-muted)] max-w-[56ch]">
                {t.subtitle}
              </p>

              {/* Editorial Clean Nicknames Tribute Line (Zero Pills) */}
              <p className="mt-5 pt-4 border-t border-[var(--border-soft)] font-display italic text-base sm:text-lg text-[var(--accent)] leading-relaxed">
                {CANIM_NICKNAMES.map((n) => n[lang]).join(' · ')}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[var(--border-main)] flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleHugClick}
                className={`inline-flex items-center gap-2.5 px-6 py-3 min-h-[44px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-sm font-medium rounded-md transition-transform duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  hugBurst ? 'scale-105' : 'scale-100'
                }`}
              >
                <Heart className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>{hugBurst ? t.hugToast : t.sendHugBtn}</span>
              </button>

              <button
                type="button"
                onClick={handleToggleTune}
                className={`inline-flex items-center gap-2 px-5 py-3 min-h-[44px] border text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isPlayingTune
                    ? 'border-[var(--gold)] bg-[var(--bg-muted)] text-[var(--gold)]'
                    : 'border-[var(--border-main)] hover:border-[var(--gold)] text-[var(--text-main)] bg-[var(--bg-surface)]'
                }`}
              >
                {isPlayingTune ? (
                  <>
                    <Volume2 className="w-4 h-4 text-[var(--gold)]" aria-hidden="true" />
                    <span>{t.musicOn}</span>
                  </>
                ) : (
                  <>
                    <Music className="w-4 h-4 text-[var(--gold)]" aria-hidden="true" />
                    <span>{t.musicOff}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <figure className="flex-1 flex flex-col">
              <div
                className={`relative flex-1 min-h-[310px] lg:min-h-[430px] rounded-xl overflow-hidden border transition-all duration-300 bg-[var(--bg-muted)] ${
                  hugBurst
                    ? 'border-[var(--accent)] ring-4 ring-[var(--accent)]/25'
                    : 'border-[var(--border-main)]'
                }`}
              >
                <ResilientImage
                  src={data.heroImageSrc}
                  alt={data.heroCaption[lang]}
                  fallbackTitle={data.wordmark}
                  className={`w-full h-full lg:absolute lg:inset-0 object-cover transition-transform duration-500 ${
                    hugBurst ? 'scale-105' : 'animate-hug-embrace'
                  }`}
                />
              </div>
              <figcaption className="mt-3 text-xs font-prose italic text-[var(--text-subtle)]">
                {data.heroCaption[lang]}
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Live Time-Together Strip */}
        <div className="mt-12 pt-8 border-t border-[var(--border-main)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[var(--text-subtle)]">
              {t.sinceLabel} <span aria-hidden="true">·</span> {data.startDate}
            </p>
            <p className="text-xs text-[var(--text-subtle)] tabular-nums">
              {elapsed.totalDays.toLocaleString()} {t.totalDaysSuffix}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 border border-[var(--border-main)] rounded-xl bg-[var(--bg-surface)] divide-y md:divide-y-0 md:divide-x divide-[var(--border-main)]">
            <div className="p-5 sm:p-6">
              <div className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-main)] tabular-nums">
                {String(elapsed.years).padStart(2, '0')}
              </div>
              <div className="mt-1 text-xs text-[var(--text-subtle)]">{t.years}</div>
            </div>

            <div className="p-5 sm:p-6">
              <div className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-main)] tabular-nums">
                {String(elapsed.days).padStart(3, '0')}
              </div>
              <div className="mt-1 text-xs text-[var(--text-subtle)]">{t.days}</div>
            </div>

            <div className="p-5 sm:p-6">
              <div className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-main)] tabular-nums">
                {String(elapsed.hours).padStart(2, '0')}
              </div>
              <div className="mt-1 text-xs text-[var(--text-subtle)]">{t.hours}</div>
            </div>

            <div className="p-5 sm:p-6">
              <div className="font-display text-3xl sm:text-4xl font-semibold text-[var(--accent)] tabular-nums">
                {String(elapsed.minutes).padStart(2, '0')}:
                {String(elapsed.seconds).padStart(2, '0')}
              </div>
              <div className="mt-1 text-xs text-[var(--text-subtle)]">{t.minSec}</div>
            </div>
          </div>
        </div>

        {/* 8 January Birthday Countdown + 5-Clue Hidden Gift Quest */}
        <CountdownVaults
          lang={lang}
          foundClues={data.foundClues}
          onNavigate={onNavigate}
        />

        {/* Dedicated Pages / Chapters Doorway Grid */}
        <div className="mt-14 pt-12 border-t border-[var(--border-main)]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-main)] text-balance">
                {t.chaptersHeading}
              </h2>
              <p className="font-prose text-sm sm:text-base text-[var(--text-muted)] mt-2 max-w-2xl">
                {t.chaptersSubtitle}
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--accent)]">
              <Gift className="w-4 h-4" aria-hidden="true" />
              <span>
                {lang === 'ur'
                  ? 'ہر کلک پر نیا پھول اور تحفہ!'
                  : lang === 'en'
                    ? 'Every tap blossoms a mini-gift!'
                    : 'Har click par ek pyara phool & tohfa!'}
              </span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {doorways.map((door) => {
              const Icon = door.icon;
              return (
                <button
                  key={door.page}
                  type="button"
                  onClick={() => onNavigate(door.page)}
                  className="group text-start rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] hover:border-[var(--accent)] p-6 flex flex-col justify-between transition-transform duration-150 hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs text-[var(--gold)] tabular-nums">
                      <span>Chapter {door.num}</span>
                      <Icon className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[var(--text-main)] mt-3">
                      {door.title}
                    </h3>
                    <p className="font-prose text-sm leading-relaxed text-[var(--text-muted)] mt-2">
                      {door.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[var(--border-soft)] flex items-center justify-between text-xs font-medium text-[var(--accent)]">
                    <span>{t.openPageBtn}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Chapter 07: Full-width 8 January Birthday Cake Banner */}
          <button
            type="button"
            onClick={() => onNavigate('birthday')}
            className="mt-6 w-full group text-start rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] hover:border-[var(--gold)] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
          >
            <div>
              <div className="flex items-center gap-2 text-xs text-[var(--gold)]">
                <Cake className="w-4 h-4" aria-hidden="true" />
                <span>Chapter 07 · 8 January Birthday Cake</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-main)] mt-2">
                {lang === 'ur'
                  ? '۸ جنوری کینم کی سالگرہ کا کیک اور ۲۱ موم بتیاں'
                  : lang === 'en'
                    ? '8 January Birthday Cake, 21 Candles & Prayers'
                    : '8 January Canim Birthday Cake & 21 Candles'}
              </h3>
              <p className="font-prose text-sm text-[var(--text-muted)] mt-1">
                {TRANSLATIONS[lang].birthday.subtitle}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--accent)] shrink-0">
              <span>{t.openPageBtn}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </button>

          {/* Chapter 08: Canim Meri Jaan — Nicknames & Our Day-Night Memory Sanctuary */}
          <button
            type="button"
            onClick={() => onNavigate('jan8_meri_jaan')}
            className="mt-4 w-full group text-start rounded-xl border border-[var(--gold)] bg-[var(--bg-muted)] hover:border-[var(--accent)] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--accent)]">
                <Flower2 className="w-4 h-4" aria-hidden="true" />
                <span>Chapter 08 · Meri Jaan Canim (C-A-N-I-M) & 8 January</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-main)] mt-2">
                {TRANSLATIONS[lang].jan8Vault.title}
              </h3>
              <p className="font-prose text-sm text-[var(--text-muted)] mt-1">
                {TRANSLATIONS[lang].jan8Vault.subtitle}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--accent)] shrink-0">
              <span>{t.openPageBtn}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
