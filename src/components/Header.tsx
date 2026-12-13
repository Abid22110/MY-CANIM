import {AppLang, PageId, TRANSLATIONS} from '../data/translations';

interface HeaderProps {
  wordmark: string;
  lang: AppLang;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Header({
  wordmark,
  lang,
  activePage,
  onNavigate,
}: HeaderProps) {
  const t = TRANSLATIONS[lang].nav;

  const navItems: {page: PageId; label: string}[] = [
    {page: 'home', label: t.home},
    {page: 'kahani', label: t.kahani},
    {page: 'gifts', label: t.gifts},
    {page: 'open_when', label: t.openWhen},
    {page: 'dreams', label: t.dreams},
  ];

  return (
    <header className="sticky top-0 z-30 bg-[var(--bg-canvas)]/95 backdrop-blur-sm border-b border-[var(--border-main)]">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-2xl font-semibold tracking-tight text-[var(--text-main)] whitespace-nowrap shrink-0 truncate max-w-[200px] sm:max-w-[240px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          {wordmark}
        </button>

        <nav
          aria-label="Pages"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--text-muted)]"
        >
          {navItems.map((item) => {
            const isCurrent = activePage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => onNavigate(item.page)}
                className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 ${
                  isCurrent
                    ? 'text-[var(--accent)] underline decoration-[var(--accent)]'
                    : 'hover:text-[var(--accent)] hover:underline decoration-[var(--accent)]/50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('music')}
            className="inline-flex items-center px-5 py-2.5 min-h-[40px] text-xs font-medium tracking-wide text-[var(--on-accent)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {t.musicCta}
          </button>
        </div>
      </div>
    </header>
  );
}
