/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useRef, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Flower2,
  Gift,
  Lock,
  Sparkles,
} from 'lucide-react';
import {
  KeepsakeData,
  MINI_GIFT_TREATS,
  loadKeepsake,
  saveKeepsake,
} from './data/defaultKeepsake';
import {
  AppLang,
  PageId,
  THEME_LABELS,
  ThemeMood,
  TRANSLATIONS,
} from './data/translations';
import {Jan8GlobalLock} from './components/Jan8GlobalLock';
import {PasswordGate} from './components/PasswordGate';
import {RomanticAnimatedBackdrop} from './components/RomanticAnimatedBackdrop';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {MusicPlayerSection} from './components/MusicPlayerSection';
import {PolaroidGallery} from './components/PolaroidGallery';
import {NakhreContractSection} from './components/NakhreContractSection';
import {GiftsSection} from './components/GiftsSection';
import {BotanicalGarden} from './components/BotanicalGarden';
import {OpenWhenAndWheel} from './components/OpenWhenAndWheel';
import {FightsSection} from './components/FightsSection';
import {SecretPaheliSection} from './components/SecretPaheliSection';
import {VisionBoardSection} from './components/VisionBoardSection';
import {BirthdayCakeSection} from './components/BirthdayCakeSection';
import {Jan8MeriJaanPage} from './components/Jan8MeriJaanPage';

const JAN8_BIRTHDAY_MS = new Date('2027-01-08T00:00:00').getTime();

const PAGE_SEQUENCE: PageId[] = [
  'home',
  'music',
  'kahani',
  'nakhre',
  'gifts',
  'open_when',
  'dreams',
  'birthday',
  'jan8_meri_jaan',
];

const PETAL_OFFSETS = [
  {left: '5%', delay: '0s', duration: '11s', kind: 'petal'},
  {left: '13%', delay: '2.1s', duration: '13s', kind: 'blossom'},
  {left: '21%', delay: '1.1s', duration: '10s', kind: 'petal'},
  {left: '29%', delay: '3.6s', duration: '14s', kind: 'blossom'},
  {left: '38%', delay: '0.7s', duration: '12s', kind: 'petal'},
  {left: '46%', delay: '2.9s', duration: '11.5s', kind: 'blossom'},
  {left: '54%', delay: '1.6s', duration: '13.5s', kind: 'petal'},
  {left: '63%', delay: '4.4s', duration: '12.5s', kind: 'blossom'},
  {left: '72%', delay: '0.4s', duration: '10.8s', kind: 'petal'},
  {left: '81%', delay: '3.0s', duration: '13.2s', kind: 'blossom'},
  {left: '89%', delay: '1.9s', duration: '11.8s', kind: 'petal'},
  {left: '95%', delay: '4.8s', duration: '12.8s', kind: 'blossom'},
];

export default function App() {
  const [keepsake, setKeepsake] = useState<KeepsakeData>(() => loadKeepsake());
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isCreatorPreview, setIsCreatorPreview] = useState(false);
  const [activePage, setActivePage] = useState<PageId>('home');
  const [petalsActive, setPetalsActive] = useState(true);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [miniGiftBanner, setMiniGiftBanner] = useState<string | null>(null);
  const giftTimerRef = useRef<number | null>(null);

  const lang = keepsake.language;
  const theme = keepsake.theme;
  const tf = TRANSLATIONS[lang].footer;
  const tn = TRANSLATIONS[lang].nav;

  useEffect(() => {
    saveKeepsake(keepsake);
  }, [keepsake]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => {
      window.clearInterval(timer);
      if (giftTimerRef.current) window.clearTimeout(giftTimerRef.current);
    };
  }, []);

  const realJan8Passed = nowMs >= JAN8_BIRTHDAY_MS;
  const isSiteOpenForJan8 = realJan8Passed || isCreatorPreview;

  const triggerMiniGift = (customMsg?: string) => {
    setKeepsake((prev) => {
      const nextCount = prev.miniGiftsCount + 1;
      const treat =
        MINI_GIFT_TREATS[nextCount % MINI_GIFT_TREATS.length][prev.language];
      setMiniGiftBanner(customMsg || treat);
      return {...prev, miniGiftsCount: nextCount};
    });

    if (giftTimerRef.current) window.clearTimeout(giftTimerRef.current);
    giftTimerRef.current = window.setTimeout(() => {
      setMiniGiftBanner(null);
    }, 3400);
  };

  const navigateTo = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleChangeLang = (nextLang: AppLang) => {
    setKeepsake((prev) => ({...prev, language: nextLang}));
  };

  const handleChangeTheme = (nextTheme: ThemeMood) => {
    setKeepsake((prev) => ({...prev, theme: nextTheme}));
  };

  const handleFoundClue = (clueId: string) => {
    setKeepsake((prev) => {
      if (prev.foundClues.includes(clueId)) return prev;
      return {...prev, foundClues: [...prev.foundClues, clueId]};
    });
    triggerMiniGift(
      lang === 'ur'
        ? 'نیا اشارہ اور گلاب کا تحفہ مل گیا!'
        : lang === 'en'
          ? 'Clue Discovered + Blooming Rose Mini-Gift!'
          : '8 Jan Clue & Ek Taaza Gulaab Tohfa Mil Gaya!'
    );
  };

  // Global Gate 1: Before 8 January, ONLY show Canim's 8 January Bouquet Countdown (unless Creator Key preview is active)
  if (!isSiteOpenForJan8) {
    return (
      <div data-theme={theme}>
        <Jan8GlobalLock
          lang={lang}
          theme={theme}
          creatorPasscode={keepsake.creatorPasscode}
          onChangeLang={handleChangeLang}
          onUnlockCreatorPreview={() => {
            setIsCreatorPreview(true);
            setIsUnlocked(true);
          }}
        />
      </div>
    );
  }

  // Global Gate 2: Require CANIM&CHAMP password on 8 January
  if (!isUnlocked) {
    return (
      <div data-theme={theme}>
        <PasswordGate
          partnerName={keepsake.partnerName}
          expectedPasscode={keepsake.passcode}
          lang={lang}
          theme={theme}
          onChangeLang={handleChangeLang}
          onUnlock={() => setIsUnlocked(true)}
        />
      </div>
    );
  }

  const currentIdx = PAGE_SEQUENCE.indexOf(activePage);
  const nextPage =
    currentIdx >= 0 && currentIdx < PAGE_SEQUENCE.length - 1
      ? PAGE_SEQUENCE[currentIdx + 1]
      : 'home';

  return (
    <div
      data-theme={theme}
      dir={lang === 'ur' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-main)] flex flex-col relative transition-colors duration-200"
    >
      {/* Continuous Animated Blooming Flower Bouquet Backdrop */}
      <RomanticAnimatedBackdrop theme={theme} />

      {/* Lush Floating Rose Petals & Five-Petal Flowers Overlay */}
      {petalsActive && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
        >
          {PETAL_OFFSETS.map((p, idx) =>
            p.kind === 'blossom' ? (
              <svg
                key={idx}
                viewBox="0 0 24 24"
                style={{
                  left: p.left,
                  animationDelay: p.delay,
                  animationDuration: p.duration,
                }}
                className={`w-5 h-5 absolute -top-6 animate-petal-fall ${
                  idx % 2 === 0 ? 'text-[var(--accent)]/45' : 'text-[var(--gold)]/40'
                }`}
              >
                <circle cx="12" cy="7" r="3.2" fill="currentColor" />
                <circle cx="16.8" cy="10.5" r="3.2" fill="currentColor" />
                <circle cx="15" cy="16" r="3.2" fill="currentColor" />
                <circle cx="9" cy="16" r="3.2" fill="currentColor" />
                <circle cx="7.2" cy="10.5" r="3.2" fill="currentColor" />
                <circle cx="12" cy="12" r="2.2" fill="#FDE047" />
              </svg>
            ) : (
              <svg
                key={idx}
                viewBox="0 0 24 24"
                style={{
                  left: p.left,
                  animationDelay: p.delay,
                  animationDuration: p.duration,
                }}
                className={`w-4 h-4 absolute -top-6 animate-petal-fall ${
                  idx % 3 === 0 ? 'text-[var(--gold)]/45' : 'text-[var(--accent)]/45'
                }`}
              >
                <path
                  fill="currentColor"
                  d="M12 2C15 6 19 9 19 14C19 18 15.8 21 12 21C8.2 21 5 18 5 14C5 9 9 6 12 2Z"
                />
              </svg>
            )
          )}
        </div>
      )}

      {/* Discreet Creator Preview Banner (only shown if unlocked via Creator Key before 8 January) */}
      {isCreatorPreview && !realJan8Passed && (
        <div className="bg-[var(--bg-surface)] border-b border-[var(--gold)] relative z-30">
          <div className="max-w-[1200px] mx-auto px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--gold)]">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>8 January Countdown Preview — Canim (C-A-N-I-M)</span>
            </span>
            <button
              type="button"
              onClick={() => {
                setIsCreatorPreview(false);
                setIsUnlocked(false);
                setActivePage('home');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[var(--accent)] text-[var(--on-accent)] font-medium cursor-pointer"
            >
              <Lock className="w-3 h-3" aria-hidden="true" />
              <span>Return to 8 Jan Lock</span>
            </button>
          </div>
        </div>
      )}

      <Header
        wordmark={keepsake.wordmark}
        lang={lang}
        activePage={activePage}
        onNavigate={navigateTo}
      />

      {/* Subpage Top Bar Breadcrumb & Quick Theme/Petal Bar */}
      {activePage !== 'home' && (
        <div className="border-b border-[var(--border-main)] bg-[var(--bg-muted)]/95 relative z-10">
          <div className="max-w-[1200px] mx-auto px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="inline-flex items-center gap-2 text-xs font-medium text-[var(--accent)] hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{tn.backHome}</span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1 p-1 bg-[var(--bg-pill)] rounded-md border border-[var(--border-main)]">
                {(
                  [
                    'romantic',
                    'sad',
                    'love',
                    'pyaar',
                    'aap_aur_main',
                  ] as ThemeMood[]
                ).map((tk) => (
                  <button
                    key={tk}
                    type="button"
                    onClick={() => handleChangeTheme(tk)}
                    className={`px-2 py-1 text-[11px] font-medium rounded cursor-pointer ${
                      theme === tk
                        ? 'bg-[var(--bg-surface)] text-[var(--accent)]'
                        : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {THEME_LABELS[tk][lang]}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setPetalsActive((prev) => !prev)}
                aria-label="Toggle rose petals"
                className="p-2 rounded-md border border-[var(--border-main)] bg-[var(--bg-surface)] text-[var(--accent)] cursor-pointer"
              >
                <Flower2 className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      <main key={activePage} className="flex-1 animate-page-enter relative z-10">
        {activePage === 'home' && (
          <HeroSection
            data={keepsake}
            onChangeLang={handleChangeLang}
            onChangeTheme={handleChangeTheme}
            onSendHug={() => {
              setKeepsake((prev) => ({...prev, hugCount: prev.hugCount + 1}));
              triggerMiniGift();
            }}
            onLockSite={() => {
              setIsCreatorPreview(false);
              setIsUnlocked(false);
            }}
            onNavigate={navigateTo}
          />
        )}

        {activePage === 'music' && (
          <MusicPlayerSection
            lang={lang}
            activeTrackIndex={keepsake.activeTrackIndex}
            onSelectTrack={(idx) => {
              setKeepsake((prev) => ({...prev, activeTrackIndex: idx}));
              triggerMiniGift();
            }}
          />
        )}

        {activePage === 'kahani' && (
          <>
            <PolaroidGallery
              lang={lang}
              polaroids={keepsake.polaroids}
              onFoundClue={handleFoundClue}
            />
            <FightsSection
              lang={lang}
              fights={keepsake.fights}
              onToggleReveal={(id) => {
                setKeepsake((prev) => ({
                  ...prev,
                  fights: prev.fights.map((f) =>
                    f.id === id ? {...f, revealed: !f.revealed} : f
                  ),
                }));
                triggerMiniGift();
              }}
            />
          </>
        )}

        {activePage === 'nakhre' && (
          <NakhreContractSection
            lang={lang}
            clauses={keepsake.contractClauses}
            agreed={keepsake.contractAgreed}
            awards={keepsake.awards}
            onAgreeForever={() => {
              setKeepsake((prev) => ({...prev, contractAgreed: true}));
              triggerMiniGift();
            }}
          />
        )}

        {activePage === 'gifts' && (
          <>
            <GiftsSection
              lang={lang}
              gifts={keepsake.gifts}
              onUnwrapGift={(id) => {
                setKeepsake((prev) => ({
                  ...prev,
                  gifts: prev.gifts.map((g) =>
                    g.id === id ? {...g, unwrapped: true} : g
                  ),
                }));
                triggerMiniGift();
              }}
            />
            <BotanicalGarden
              lang={lang}
              partnerName={keepsake.partnerName}
              clueFound={keepsake.foundClues.includes('clue_rose')}
              onFoundClue={handleFoundClue}
            />
          </>
        )}

        {activePage === 'open_when' && (
          <OpenWhenAndWheel
            lang={lang}
            envelopes={keepsake.openWhenEnvelopes}
            blessings={keepsake.twentyOneBlessings}
            lastWheelSpinDate={keepsake.lastWheelSpinDate}
            lastWheelPrizeIndex={keepsake.lastWheelPrizeIndex}
            onOpenEnvelope={(id) => {
              setKeepsake((prev) => ({
                ...prev,
                openWhenEnvelopes: prev.openWhenEnvelopes.map((ow) =>
                  ow.id === id ? {...ow, opened: true} : ow
                ),
              }));
              triggerMiniGift();
            }}
            onWheelSpunToday={(dateStr, prizeIdx) => {
              setKeepsake((prev) => ({
                ...prev,
                lastWheelSpinDate: dateStr,
                lastWheelPrizeIndex: prizeIdx,
              }));
              triggerMiniGift();
            }}
            onFoundClue={handleFoundClue}
            onNavigate={navigateTo}
          />
        )}

        {activePage === 'dreams' && (
          <>
            <SecretPaheliSection
              lang={lang}
              isUnlocked={keepsake.secretUnlocked}
              letterParagraphs={keepsake.mohtaramLetterParagraphs}
              onUnlockSecret={() => {
                setKeepsake((prev) => ({
                  ...prev,
                  secretUnlocked: true,
                  foundClues: prev.foundClues.includes('clue_paheli')
                    ? prev.foundClues
                    : [...prev.foundClues, 'clue_paheli'],
                }));
                triggerMiniGift();
              }}
            />
            <VisionBoardSection
              lang={lang}
              bucketList={keepsake.bucketList}
              canimSigns={keepsake.canimTreasuredSigns}
              onToggleBucket={(id) => {
                setKeepsake((prev) => ({
                  ...prev,
                  bucketList: prev.bucketList.map((b) =>
                    b.id === id ? {...b, checked: !b.checked} : b
                  ),
                }));
                triggerMiniGift();
              }}
            />
          </>
        )}

        {activePage === 'birthday' && (
          <BirthdayCakeSection
            lang={lang}
            candlesBlown={keepsake.candlesBlown}
            wishesParagraphs={keepsake.birthdayWishesParagraphs}
            onToggleCandles={() => {
              setKeepsake((prev) => ({
                ...prev,
                candlesBlown: !prev.candlesBlown,
              }));
              triggerMiniGift();
            }}
          />
        )}

        {activePage === 'jan8_meri_jaan' && (
          <Jan8MeriJaanPage
            lang={lang}
            letterParagraphs={keepsake.jan8MeriJaanLetterParagraphs}
            onSendHug={() => {
              setKeepsake((prev) => ({...prev, hugCount: prev.hugCount + 1}));
              triggerMiniGift();
            }}
          />
        )}

        {/* Subpage Chapter Footer Bar */}
        {activePage !== 'home' && (
          <div className="bg-[var(--bg-muted)]/95 border-b border-[var(--border-main)] py-8">
            <div className="max-w-[1200px] mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => navigateTo('home')}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-md border border-[var(--border-main)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-main)] hover:border-[var(--accent)] cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{tn.backHome}</span>
              </button>

              <button
                type="button"
                onClick={() => navigateTo(nextPage)}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-xs font-medium text-[var(--on-accent)] cursor-pointer"
              >
                <span>{tn.nextChapter}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Mini-Gift Floral Surprise Toast Whenever Canim Interacts */}
      {miniGiftBanner && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 end-5 z-40 max-w-sm rounded-xl border border-[var(--gold)] bg-[var(--bg-surface)]/95 backdrop-blur-sm px-4 py-3 shadow-lg flex items-center gap-3 animate-rose-offer"
        >
          <span className="w-9 h-9 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
            <Gift className="w-4 h-4" aria-hidden="true" />
          </span>
          <div className="text-xs leading-snug">
            <p className="font-semibold text-[var(--accent)]">{miniGiftBanner}</p>
            <p className="text-[11px] text-[var(--text-subtle)] mt-0.5 tabular-nums">
              Canim · #{keepsake.miniGiftsCount}
            </p>
          </div>
        </div>
      )}

      <footer className="bg-[var(--bg-canvas)]/90 py-12 relative z-10">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-display italic text-2xl text-[var(--text-main)]">
              {keepsake.wordmark}
            </p>
            <p className="text-xs text-[var(--text-subtle)] mt-1">{tf.madeFor}</p>
          </div>
          <p className="text-xs text-[var(--accent)]">
            Hamesha sirf aap ka — {keepsake.partnerName} (C-A-N-I-M)
          </p>
        </div>
      </footer>
    </div>
  );
}
