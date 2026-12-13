import {Music, Play} from 'lucide-react';
import {YOUTUBE_PRESETS} from '../data/defaultKeepsake';
import {AppLang, TRANSLATIONS} from '../data/translations';

interface MusicPlayerSectionProps {
  lang: AppLang;
  activeTrackIndex: number;
  onSelectTrack: (index: number) => void;
}

export function MusicPlayerSection({
  lang,
  activeTrackIndex,
  onSelectTrack,
}: MusicPlayerSectionProps) {
  const t = TRANSLATIONS[lang].music;
  const safeIndex =
    activeTrackIndex >= 0 && activeTrackIndex < YOUTUBE_PRESETS.length
      ? activeTrackIndex
      : 0;
  const activeEmbedUrl = YOUTUBE_PRESETS[safeIndex].embedUrl;

  return (
    <section
      id="music"
      className="border-b border-[var(--border-main)] bg-[var(--bg-muted)] py-12 lg:py-20"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="pb-6 border-b border-[var(--border-main)]">
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[var(--accent)]">
            {t.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-main)] mt-1.5 text-balance">
            {t.title}
          </h2>
          <p className="font-prose text-sm text-[var(--text-muted)] mt-2 max-w-2xl">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-2.5">
            {YOUTUBE_PRESETS.map((track, idx) => {
              const label = t.tracks[idx] || `Song ${idx + 1}`;
              const isSelected = safeIndex === idx;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => onSelectTrack(idx)}
                  className={`w-full p-4 rounded-xl border text-start flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--bg-surface)] border-[var(--accent)] text-[var(--accent)]'
                      : 'bg-[var(--bg-surface)]/80 border-[var(--border-main)] text-[var(--text-main)] hover:border-[var(--accent)]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                          : 'bg-[var(--bg-pill)] text-[var(--accent)]'
                      }`}
                    >
                      <Music className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">{label}</p>
                      <p className="text-xs text-[var(--text-subtle)] truncate">
                        YouTube · {track.videoId}
                      </p>
                    </div>
                  </div>

                  <Play
                    className={`w-4 h-4 shrink-0 ${
                      isSelected ? 'text-[var(--accent)]' : 'text-[var(--text-subtle)]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-video w-full rounded-xl overflow-hidden border border-[var(--border-main)] bg-black">
              <iframe
                title="Champ and Canim Romantic Songs Player"
                src={activeEmbedUrl}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
