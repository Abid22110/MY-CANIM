import {useState} from 'react';
import {Flower2, Heart, Moon, Sparkles} from 'lucide-react';
import {CANIM_NICKNAMES, TrilingualText} from '../data/defaultKeepsake';
import {AppLang, TRANSLATIONS} from '../data/translations';
import {ResilientImage} from './ResilientImage';

interface Jan8MeriJaanPageProps {
  lang: AppLang;
  letterParagraphs: TrilingualText[];
  onSendHug: () => void;
}

export function Jan8MeriJaanPage({
  lang,
  letterParagraphs,
  onSendHug,
}: Jan8MeriJaanPageProps) {
  const t = TRANSLATIONS[lang].jan8Vault;
  const [hugSent, setHugSent] = useState(false);

  const dayNightTitle =
    lang === 'ur'
      ? 'وہ ایک دن اور ایک رات ایک ساتھ'
      : lang === 'en'
        ? 'That One Unforgettable Day & Night Together'
        : 'Woh Ek Din Aur Ek Raat Jo Hum Ne Saath Guzari';

  const dayNightBody =
    lang === 'ur'
      ? 'جب ہم ایک پورے دن اور ایک رات کے لیے ایک کمرے میں ایک ساتھ تھے—آپ سے ملنا، آپ کو پیار بھری جھپی ڈالنا، ماتھے اور گالوں پر نرمی سے بوسہ دینا، آپ سے لپٹ کر سوئے رہنا، آپ کا پیار سے میرے بالوں میں ہاتھ پھیرنا، اور آپ کی شرمائی ہوئی نیم وا آنکھوں کا مجھ سے محبت سے دیکھ کر مجھے سلا دینا... میری سرکار، میں ہر پل ان حسین لمحوں کو بے حد یاد کرتا ہوں۔'
      : lang === 'en'
        ? 'When we spent a full day and night together in one quiet room—holding you in the warmest hug, tender kisses on your forehead and cheeks, drifting off to sleep curled close together, your fingers softly running through my hair, and your shy, half-closed eyes looking at me with so much love while lulling me gently to sleep... Meri Sarkar, I miss every single heartbeat of those moments.'
        : 'Jab hum ek poore din aur ek raat ke liye ek kamre mein ek saath thay—aap se milna, aap ko pyaar bhari jhappi dalna, mathe aur gaalon par narm bose dena, aap se chimat kar soye rehna, aap ka pyaar se mere baalon mein haath pherna, aur aap ki sharmai hui aadhi khuli aankhon ka mujhe mohabbat se dekh kar narmi se sula dena... Meri Sarkar, main un lamhon ko har roz be-inteha miss karta hoon.';

  const favorites = [
    {
      title:
        lang === 'ur'
          ? 'تازہ گلابی پھول'
          : lang === 'en'
            ? 'Abundant Fresh Pink Roses'
            : 'Taaza Gulabi Phool',
      desc:
        lang === 'ur'
          ? 'آپ کی مسکراہٹ سے کھلنے والے تمام رنگین گلاب۔'
          : lang === 'en'
            ? 'Bouquets of blush pink & damask roses blooming for you.'
            : 'Aap ki pasand ke sab se khoobsurat taaza pink gulaab.',
    },
    {
      title:
        lang === 'ur'
          ? 'املی اور تمام برانڈز کی چاکلیٹس'
          : lang === 'en'
            ? 'Imli & All Chocolate Brands'
            : 'Imli Chocolate & Sab Brands',
      desc:
        lang === 'ur'
          ? 'کھٹی میٹھی املی چاکلیٹ اور آپ کی پسندیدہ ہر چاکلیٹ۔'
          : lang === 'en'
            ? 'Every sweet and tangy chocolate treat gathered together.'
            : 'Khatti-meethi imli chocolate aur aap ki sab fav chocolates.',
    },
    {
      title:
        lang === 'ur'
          ? 'نرم گلابی ٹیڈی بیئر'
          : lang === 'en'
            ? 'Plush Pink Teddy Bear'
            : 'Pyara Pink Teddy Bear',
      desc:
        lang === 'ur'
          ? 'ہمیشہ کی گرماہٹ اور پیاری جھپی کی نشانی۔'
          : lang === 'en'
            ? 'Soft blush comfort carrying my warmest hug for you.'
            : 'Naram gulabi teddy bear jo hamesha hamari jhappi yaad dilaye.',
    },
    {
      title:
        lang === 'ur'
          ? 'چائے کے دو کپ اور فیری لائٹس'
          : lang === 'en'
            ? 'Two Cups of Chai & Fairy Lights'
            : 'Chai Date & Fairy Lights',
      desc:
        lang === 'ur'
          ? 'ایک ہی میٹھا، دو چمچ، اور ختم نہ ہونے والی باتیں۔'
          : lang === 'en'
            ? 'Two cups of chai, one shared dessert, and quiet evening peace.'
            : 'Aik hi dessert do spoons aur fairy lights ke neeche baatein.',
    },
  ];

  return (
    <section
      id="jan8-meri-jaan"
      className="border-b border-[var(--border-main)] bg-[var(--bg-canvas)] py-16 lg:py-24"
    >
      <div className="max-w-[1000px] mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-[var(--gold)]">
            <Flower2 className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
            <span>{t.kicker}</span>
            <Flower2 className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--text-main)] mt-3 text-balance">
            {t.title}
          </h1>
          <p className="font-prose text-sm sm:text-base text-[var(--text-muted)] mt-3 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Canim (C-A-N-I-M) All Nicknames Tribute Hairline Grid */}
        <div className="mt-10 rounded-2xl border border-[var(--border-main)] bg-[var(--bg-surface)] overflow-hidden">
          <div className="px-6 py-4 border-b border-[var(--border-main)] bg-[var(--bg-muted)] flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--gold)]">
              Canim (C-A-N-I-M) ·{' '}
              {lang === 'ur'
                ? 'میرے دل کے تمام پیارے نام'
                : lang === 'en'
                  ? 'Every Name My Heart Calls You'
                  : 'Aap Ke Sab Pyaare Naam'}
            </p>
            <Flower2 className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-main)]">
            {CANIM_NICKNAMES.slice(0, 5).map((name, i) => (
              <div key={i} className="p-4 text-center">
                <p className="font-display italic text-lg font-semibold text-[var(--accent)]">
                  {name[lang]}
                </p>
              </div>
            ))}
          </div>
          <div className="border-t border-[var(--border-main)] grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-main)]">
            {CANIM_NICKNAMES.slice(5, 10).map((name, i) => (
              <div key={i} className="p-4 text-center">
                <p className="font-display italic text-lg font-semibold text-[var(--text-main)]">
                  {name[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Dedicated "One Full Day & Night Together" Cherished Memory Feature */}
        <article className="mt-8 rounded-2xl border border-[var(--border-main)] bg-[var(--bg-surface)] overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-5 bg-[var(--bg-muted)] min-h-[260px]">
            <ResilientImage
              src="/src/assets/images/canim_day_night_memory_1797148560762.jpg"
              alt="Our one quiet day and night together with rose petals and fairy lights"
              fallbackTitle={dayNightTitle}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:col-span-7 p-6 sm:p-9 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[var(--gold)]">
              <Moon className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
              <span>
                {lang === 'ur'
                  ? 'سب سے حسین یاد · ہماری ملاقات'
                  : lang === 'en'
                    ? 'Cherished Memory · One Day & Night'
                    : 'Sab Se Haseen Yaad · Ek Din Aur Ek Raat'}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-main)] mt-2">
              {dayNightTitle}
            </h2>
            <p className="font-prose text-sm sm:text-base leading-[1.85] text-[var(--text-muted)] mt-3">
              {dayNightBody}
            </p>
          </div>
        </article>

        {/* Visual Bouquet Showcase */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[var(--border-main)] bg-[var(--bg-muted)]">
            <ResilientImage
              src="/src/assets/images/pink_gifts_chocolate_teddy_1797143402511.jpg"
              alt="Blush pink roses, plush teddy bear, and chocolate gifts"
              fallbackTitle="Canim's Birthday Treats"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[var(--border-main)] bg-[var(--bg-muted)]">
            <ResilientImage
              src="/src/assets/images/couple_warm_hug_pink_1797143402331.jpg"
              alt="Warm romantic hug surrounded by pink rose petals"
              fallbackTitle="Warmest Hug"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Favorites Grid */}
        <div className="mt-10">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-main)]">
            {t.giftsTitle}
          </h2>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {favorites.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] p-6"
              >
                <div className="flex items-center gap-2 text-xs font-medium text-[var(--accent)]">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>#{String(idx + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[var(--text-main)] mt-2">
                  {item.title}
                </h3>
                <p className="font-prose text-sm text-[var(--text-muted)] mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Dedicated 8 January Letter to Canim */}
        <article className="mt-10 rounded-2xl border border-[var(--border-main)] bg-[var(--bg-surface)] p-8 sm:p-12">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent)]">
            {t.letterHeading}
          </p>
          <div className="mt-6 space-y-5 font-prose text-base sm:text-[17px] leading-[1.85] text-[var(--text-main)]">
            {letterParagraphs.map((para, idx) => (
              <p key={idx}>{para[lang]}</p>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-[var(--border-soft)]">
            <button
              type="button"
              onClick={() => {
                onSendHug();
                setHugSent(true);
              }}
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-sm font-medium cursor-pointer transition-colors"
            >
              <Heart className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>{hugSent ? 'Meri Jaan Canim — Salgirah Mubarak!' : t.hugCta}</span>
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
