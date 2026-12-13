import {useMemo, useState} from 'react';
import {ChevronLeft, ChevronRight, Sparkles} from 'lucide-react';
import {
  ROSE_PHOTO_PLATES,
  UNIQUE_100_ROSE_MESSAGES,
} from '../data/rosesData';
import {AppLang, TRANSLATIONS} from '../data/translations';
import {ResilientImage} from './ResilientImage';

interface BotanicalGardenProps {
  lang: AppLang;
  partnerName: string;
  clueFound: boolean;
  onFoundClue: (clueId: string) => void;
}

const SECRET_ROSE_INDEX = 30; // Rose #031 in Bed 02 (0-indexed 30)

export function BotanicalGarden({
  lang,
  partnerName,
  clueFound,
  onFoundClue,
}: BotanicalGardenProps) {
  const t = TRANSLATIONS[lang].garden;
  const [bedIndex, setBedIndex] = useState(0); // 4 beds x 25 roses = 100 real photographic roses
  const [selectedGlobal, setSelectedGlobal] = useState(0);
  const [openedIds, setOpenedIds] = useState<number[]>([0]);

  const allRoses = useMemo(() => {
    return Array.from({length: 100}, (_, i) => {
      const plate = ROSE_PHOTO_PLATES[i % ROSE_PHOTO_PLATES.length];
      return {
        globalIndex: i,
        plate,
      };
    });
  }, []);

  const visibleBed = allRoses.slice(bedIndex * 25, (bedIndex + 1) * 25);
  const selectedRose = allRoses[selectedGlobal];
  const messages = UNIQUE_100_ROSE_MESSAGES[lang];
  const activeMessage = messages[selectedGlobal] || messages[0];
  const isSecretRose = selectedGlobal === SECRET_ROSE_INDEX;

  const handleSelect = (globalIdx: number) => {
    setSelectedGlobal(globalIdx);
    const targetBed = Math.floor(globalIdx / 25);
    if (targetBed !== bedIndex) {
      setBedIndex(targetBed);
    }
    if (!openedIds.includes(globalIdx)) {
      setOpenedIds((prev) => [...prev, globalIdx]);
    }
    if (globalIdx === SECRET_ROSE_INDEX) {
      onFoundClue('clue_rose');
    }
  };

  return (
    <section
      id="garden"
      className="border-b border-[var(--border-main)] bg-[var(--bg-muted)] py-16 lg:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[var(--border-main)]">
          <div>
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[var(--accent)]">
              {t.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-main)] mt-2 text-balance">
              {t.title}
            </h2>
            <p className="font-prose text-sm text-[var(--text-muted)] mt-2 max-w-2xl">
              {t.subtitle}
            </p>
          </div>

          <p className="text-xs font-medium text-[var(--accent)] tabular-nums shrink-0">
            {t.pickedLabel}: {openedIds.length} / 100
          </p>
        </div>

        {/* Active Opened Rose Photo Specimen Card — Every 1 of 100 Roses Has a Real Photo & Unique Message */}
        <article
          key={selectedGlobal}
          className={`mt-8 p-6 sm:p-8 rounded-2xl border bg-[var(--bg-surface)] grid grid-cols-1 md:grid-cols-12 gap-8 items-center animate-rose-offer ${
            isSecretRose || (clueFound && selectedGlobal === SECRET_ROSE_INDEX)
              ? 'border-[var(--gold)] ring-2 ring-[var(--gold)]/25'
              : 'border-[var(--border-main)]'
          }`}
        >
          <div className="md:col-span-5">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[var(--border-main)] bg-[var(--bg-muted)]">
              <ResilientImage
                src={selectedRose.plate.src}
                alt={selectedRose.plate.alt}
                fallbackTitle={`Rose #${String(selectedGlobal + 1).padStart(3, '0')}`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-7 text-center md:text-start">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--gold)] tabular-nums">
              Rose #{String(selectedGlobal + 1).padStart(3, '0')} / 100{' '}
              <span aria-hidden="true">·</span> {selectedRose.plate.variety[lang]}{' '}
              <span aria-hidden="true">·</span> {t.chapterPrefix}{' '}
              {String(Math.floor(selectedGlobal / 25) + 1).padStart(2, '0')}
            </p>

            <h3 className="font-display italic text-2xl sm:text-3xl font-semibold text-[var(--text-main)] mt-3 leading-snug">
              “{activeMessage}”
            </h3>

            <p className="mt-3 text-xs text-[var(--text-muted)]">
              {partnerName} <span aria-hidden="true">·</span> {t.promptHint}
            </p>

            {isSecretRose && (
              <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[var(--gold)] bg-[var(--bg-muted)] text-xs font-medium text-[var(--gold)]">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>{t.clueFoundBadge}</span>
              </div>
            )}

            <div className="mt-6 pt-5 border-t border-[var(--border-soft)] flex flex-wrap items-center justify-center md:justify-start gap-3">
              <button
                type="button"
                disabled={selectedGlobal === 0}
                onClick={() => handleSelect(Math.max(0, selectedGlobal - 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-md border border-[var(--border-main)] bg-[var(--bg-surface)] hover:border-[var(--accent)] disabled:opacity-40 text-xs font-medium text-[var(--text-main)] cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Rose #{String(Math.max(1, selectedGlobal)).padStart(3, '0')}</span>
              </button>

              <button
                type="button"
                disabled={selectedGlobal === 99}
                onClick={() => handleSelect(Math.min(99, selectedGlobal + 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-md border border-[var(--border-main)] bg-[var(--bg-surface)] hover:border-[var(--accent)] disabled:opacity-40 text-xs font-medium text-[var(--text-main)] cursor-pointer disabled:cursor-not-allowed"
              >
                <span>Rose #{String(Math.min(100, selectedGlobal + 2)).padStart(3, '0')}</span>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>

        {/* 4 Garden Beds Switcher (4 x 25 = 100 Real Rose Photos) */}
        <div className="mt-6 flex flex-wrap items-center gap-2 p-1.5 bg-[var(--bg-pill)] rounded-xl border border-[var(--border-main)]">
          {Array.from({length: 4}, (_, i) => {
            const isSelected = bedIndex === i;
            const start = i * 25 + 1;
            const end = (i + 1) * 25;
            return (
              <button
                key={i}
                type="button"
                onClick={() => setBedIndex(i)}
                className={`px-4 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer tabular-nums whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-[var(--bg-surface)] text-[var(--accent)] shadow-xs'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                {t.chapterPrefix} {String(i + 1).padStart(2, '0')} ({start}–{end})
              </button>
            );
          })}
        </div>

        {/* 25 Real Rose Photography Thumbnails per Bed = 100 Total Unique Roses */}
        <div
          className="mt-5 grid grid-cols-3 sm:grid-cols-5 gap-4"
          aria-label="100 interactive rose photographs"
        >
          {visibleBed.map((node) => {
            const isSelected = selectedGlobal === node.globalIndex;
            const isOpened = openedIds.includes(node.globalIndex);
            const isGoldenSecret = node.globalIndex === SECRET_ROSE_INDEX;
            return (
              <button
                key={node.globalIndex}
                type="button"
                onClick={() => handleSelect(node.globalIndex)}
                aria-label={`Rose #${String(node.globalIndex + 1).padStart(3, '0')} — ${node.plate.variety[lang]}`}
                className={`group text-start rounded-xl overflow-hidden border bg-[var(--bg-surface)] transition-transform duration-150 hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  isSelected
                    ? 'border-[var(--accent)] ring-2 ring-[var(--accent)]'
                    : isGoldenSecret
                      ? 'border-[var(--gold)] ring-1 ring-[var(--gold)]'
                      : 'border-[var(--border-main)] hover:border-[var(--accent)]'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--bg-muted)]">
                  <ResilientImage
                    src={node.plate.src}
                    alt={node.plate.alt}
                    fallbackTitle={`#${node.globalIndex + 1}`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="px-3 py-2 flex items-center justify-between gap-2 text-xs tabular-nums">
                  <span
                    className={`font-medium ${
                      isSelected
                        ? 'text-[var(--accent)]'
                        : isOpened
                          ? 'text-[var(--text-main)]'
                          : 'text-[var(--text-subtle)]'
                    }`}
                  >
                    Rose #{String(node.globalIndex + 1).padStart(3, '0')}
                  </span>
                  {isGoldenSecret && (
                    <Sparkles className="w-3.5 h-3.5 text-[var(--gold)]" aria-hidden="true" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
