import {AppLang, ThemeMood} from './translations';

export interface TrilingualText {
  roman: string;
  en: string;
  ur: string;
}

export interface PolaroidMoment {
  id: string;
  title: TrilingualText;
  dateLabel: string;
  memory: TrilingualText;
  imageSrc: string;
  imageAlt: string;
}

export interface GiftItem {
  id: string;
  category: 'flowers' | 'chocolates' | 'teddy' | 'pink_treasures';
  title: TrilingualText;
  subtitle: TrilingualText;
  note: TrilingualText;
  itemsList: string[];
  unwrapped: boolean;
}

export interface FightItem {
  id: string;
  fight: TrilingualText;
  makeup: TrilingualText;
  revealed: boolean;
}

export interface AwardBadge {
  id: string;
  title: string;
  recipient: string;
  citation: TrilingualText;
}

export interface BucketItem {
  id: string;
  label: TrilingualText;
  subtitle: TrilingualText;
  checked: boolean;
}

export interface OpenWhenEnvelope {
  id: string;
  title: TrilingualText;
  message: TrilingualText;
  opened: boolean;
}

export interface KeepsakeData {
  wordmark: string;
  partnerName: string;
  senderName: string;
  passcode: string;
  creatorPasscode: string;
  startDate: string;
  language: AppLang;
  theme: ThemeMood;
  hugCount: number;
  heroImageSrc: string;
  heroCaption: TrilingualText;
  activeTrackIndex: number;
  polaroids: PolaroidMoment[];
  contractClauses: TrilingualText[];
  contractAgreed: boolean;
  awards: AwardBadge[];
  gifts: GiftItem[];
  fights: FightItem[];
  bucketList: BucketItem[];
  canimTreasuredSigns: TrilingualText[];
  openWhenEnvelopes: OpenWhenEnvelope[];
  twentyOneBlessings: TrilingualText[];
  foundClues: string[];
  lastWheelSpinDate: string;
  lastWheelPrizeIndex: number | null;
  jan8VaultLocked: boolean;
  candlesBlown: boolean;
  secretUnlocked: boolean;
  miniGiftsCount: number;
  mohtaramLetterParagraphs: TrilingualText[];
  jan8MeriJaanLetterParagraphs: TrilingualText[];
  birthdayWishesParagraphs: TrilingualText[];
}

export const CANIM_NICKNAMES: TrilingualText[] = [
  {roman: 'Meri Jaan', en: 'Meri Jaan', ur: 'میری جان'},
  {roman: 'Meri Sarkar', en: 'Meri Sarkar', ur: 'میری سرکار'},
  {roman: 'Mera Pyaar', en: 'Mera Pyaar', ur: 'میرا پیار'},
  {roman: 'Meri Jaan-e-Man', en: 'Meri Jaan-e-Man', ur: 'میری جانِ من'},
  {roman: 'Mera Jaan-e-Jigar', en: 'Mera Jaan-e-Jigar', ur: 'میرا جانِ جگر'},
  {roman: 'Mera Jahan', en: 'Mera Jahan', ur: 'میرا جہان'},
  {roman: 'Mera Sab Kuch', en: 'Mera Sab Kuch', ur: 'میرا سب کچھ'},
  {roman: 'Meri Bandari', en: 'Meri Bandari', ur: 'میری بندری'},
  {roman: 'Meri Shararti Gudiya', en: 'Meri Shararti Gudiya', ur: 'میری شرارتی گڑیا'},
  {roman: 'Mera Chhotu Don', en: 'Mera Chhotu Don', ur: 'میرا چھوٹو ڈون'},
];

export const MINI_GIFT_TREATS: TrilingualText[] = [
  {
    roman: 'Tohfa: Ek Taaza Pink Gulaab + Dil Se Jhappi!',
    en: 'Mini Gift: A Fresh Blush Pink Rose + Warm Hug!',
    ur: 'ننھا تحفہ: ایک تازہ گلابی گلاب اور دل سے جھپی!',
  },
  {
    roman: 'Tohfa: Khatti-Meethi Imli Chocolate Bite!',
    en: 'Mini Gift: Khatti-Meethi Imli Chocolate Treat!',
    ur: 'ننھا تحفہ: کھٹی میٹھی املی والی چاکلیٹ!',
  },
  {
    roman: 'Tohfa: Motiyon Wale Pink Jhumke & Choodiyan!',
    en: 'Mini Gift: Pearl Pink Jhumkas & Glass Bangles!',
    ur: 'ننھا تحفہ: موتیوں والے جھمکے اور گلابی چوڑیاں!',
  },
  {
    roman: 'Tohfa: Garam Chai ke Do Cups & Fairy Lights!',
    en: 'Mini Gift: Two Steaming Cups of Chai Under Fairy Lights!',
    ur: 'ننھا تحفہ: فیری لائٹس کے نیچے چائے کے دو کپ!',
  },
  {
    roman: 'Tohfa: Narm Pink Teddy Bear Ki Jhappi!',
    en: 'Mini Gift: Cuddly Pink Teddy Bear Squeeze!',
    ur: 'ننھا تحفہ: نرم و ملائم گلابی ٹیڈی بیئر کی جھپی!',
  },
  {
    roman: 'Tohfa: Ferrero Rocher & Silk Chocolate Surprise!',
    en: 'Mini Gift: Ferrero Rocher & Dairy Milk Silk Box!',
    ur: 'ننھا تحفہ: فیریرو روشر اور سلک چاکلیٹ کا سرپرائز!',
  },
  {
    roman: 'Tohfa: Mogre Aur Gulaab Ki Khushboo Bhara Guldasta!',
    en: 'Mini Gift: Fragrant Jasmine & Pink Rose Bouquet!',
    ur: 'ننھا تحفہ: موتیے اور گلابوں سے مہکتا گلدستہ!',
  },
];

export const ALL_CLUE_IDS = [
  'clue_polaroid',
  'clue_rose',
  'clue_envelopes',
  'clue_wheel',
  'clue_paheli',
];

export const SPIN_WHEEL_OPTIONS: TrilingualText[] = [
  {
    roman: 'Imli Chocolate Treat!',
    en: 'Imli Chocolate Treat!',
    ur: 'املی چاکلیٹ ٹریٹ!',
  },
  {
    roman: 'Chai & 2 Spoons Dessert Date',
    en: 'Chai & 2 Spoons Dessert Date',
    ur: 'چائے اور دو چمچ میٹھا ڈیٹ',
  },
  {
    roman: 'Tight Jhappi & 10 Roses',
    en: 'Tight Hug & 10 Roses',
    ur: 'پیاری جھپی اور ۱۰ گلاب',
  },
  {
    roman: 'Mohtaram Pehle Sorry Bolenge!',
    en: 'Mohtaram Apologizes First!',
    ur: 'محترم پہلے معافی مانگیں گے!',
  },
  {
    roman: 'Fairy Lights Evening Walk',
    en: 'Fairy Lights Evening Walk',
    ur: 'فیری لائٹس میں شام کی چہل قدمی',
  },
  {
    roman: 'Canim Wins Every Argument Today!',
    en: 'Canim Wins Every Argument Today!',
    ur: 'آج ہر بات جانم کی ماننی ہوگی!',
  },
];

export const YOUTUBE_PRESETS = [
  {
    id: 'track1',
    videoId: 'T7txNTZIsjc',
    embedUrl: 'https://www.youtube.com/embed/T7txNTZIsjc?rel=0',
  },
  {
    id: 'track2',
    videoId: 'WCx4ALpR9YY',
    embedUrl: 'https://www.youtube.com/embed/WCx4ALpR9YY?list=RDWCx4ALpR9YY&rel=0',
  },
  {
    id: 'track3',
    videoId: 'mlb5yBGTTRI',
    embedUrl: 'https://www.youtube.com/embed/mlb5yBGTTRI?rel=0',
  },
  {
    id: 'track4',
    videoId: 'SBGHcapv8KE',
    embedUrl: 'https://www.youtube.com/embed/SBGHcapv8KE?rel=0',
  },
  {
    id: 'track5',
    videoId: 'CPid5UhgdC0',
    embedUrl: 'https://www.youtube.com/embed/CPid5UhgdC0?rel=0',
  },
];

export const DEFAULT_KEEPSAKE: KeepsakeData = {
  wordmark: 'Canim × Forever',
  partnerName: 'Canim',
  senderName: 'Mohtaram',
  passcode: 'CANIM&CHAMP',
  creatorPasscode: 'MOHTARAM31',
  startDate: '2024-02-14',
  language: 'roman',
  theme: 'romantic',
  hugCount: 21,
  heroImageSrc: '/src/assets/images/couple_warm_hug_pink_1797143402331.jpg',
  heroCaption: {
    roman: 'Canim (C-A-N-I-M) × Forever — 8 January ke pink phoolon ke darmiyan ek sukoon bhari jhappi.',
    en: 'Canim (C-A-N-I-M) × Forever — A warm 8 January embrace surrounded by blush pink roses.',
    ur: 'کینم (C-A-N-I-M) × ہمیشہ — ۸ جنوری کے گلابی پھولوں کے درمیان ایک سکون بھری جھپی۔',
  },
  activeTrackIndex: 0,
  polaroids: [
    {
      id: 'pol-1',
      title: {
        roman: 'Fairy Lights & Bench',
        en: 'Fairy Lights & Bench',
        ur: 'فیری لائٹس اور بینچ',
      },
      dateLabel: 'Polaroid 01',
      memory: {
        roman:
          'Sham ki fairy lights ki roshni mein lambi baatein aur tumhare kandhe par sar rakh kar jo sukoon milta hai—woh kisi jannat se kam nahi.',
        en:
          'Long evening conversations beneath glowing fairy lights, resting peacefully against each other until the whole world slows down.',
        ur:
          'شام کی فیری لائٹس کی روشنی میں لمبی باتیں اور کندھے پر سر رکھ کر جو سکون ملتا ہے—وہ کسی نعمت سے کم نہیں۔',
      },
      imageSrc: '/src/assets/images/polaroid_fairy_lights_bench_1797144315443.jpg',
      imageAlt: 'Couple sitting close on a wooden bench beneath warm fairy lights',
    },
    {
      id: 'pol-2',
      title: {
        roman: 'Chai & Dessert Date',
        en: 'Chai & Dessert Date',
        ur: 'چائے اور میٹھی ڈیٹ',
      },
      dateLabel: 'Polaroid 02',
      memory: {
        roman:
          'Chai ke do cups, aik hi dessert do spoons ke saath khana, aur aakhir mein khali plates ka ilzaam hans kar aik doosre par lagana.',
        en:
          'Two warm cups of chai, one dessert shared with two spoons, and playfully blaming each other for the empty plate.',
        ur:
          'چائے کے دو کپ، ایک ہی میٹھا دو چمچوں کے ساتھ کھانا اور آخر میں خالی پلیٹ کا الزام ہنس کر ایک دوسرے پر لگانا۔',
      },
      imageSrc: '/src/assets/images/together_chai_date_memories_1797143403623.jpg',
      imageAlt: 'Two hands reaching across a cafe table with two cups of chai and pastries',
    },
    {
      id: 'pol-3',
      title: {
        roman: 'Haath Thaamna',
        en: 'Holding Hands',
        ur: 'ہاتھ تھامنا',
      },
      dateLabel: 'Polaroid 03',
      memory: {
        roman:
          'Har tasveer mein tumhara haath thaamne ki pyari rasam, aur khamosh nazron se woh sab keh dena jo lafzon mein nahi aata.',
        en:
          'Our ritual of holding hands in every photograph and saying everything silently through a glance.',
        ur:
          'ہر تصویر میں ہاتھ تھامنے کی پیاری رسم اور خاموش نظروں سے وہ سب کہہ دینا جو لفظوں میں نہ آ سکے۔',
      },
      imageSrc: '/src/assets/images/hero_golden_hour_embrace_1797143005257.jpg',
      imageAlt: 'Couple walking hand in hand along a sunlit stone terrace at golden hour',
    },
    {
      id: 'pol-4',
      title: {
        roman: 'Raat ka Intezar',
        en: 'Late Night Wait',
        ur: 'رات کا انتظار',
      },
      dateLabel: 'Polaroid 04',
      memory: {
        roman:
          'Der raat tak messages ka intezar, kal ke din ki pyaari yaadein, aur har subah ki pehli soch sirf tum.',
        en:
          'Waiting up for late-night messages, replaying yesterday’s sweet talks, and waking up with you as my very first thought.',
        ur:
          'دیر رات تک پیغامات کا انتظار، کل کے دن کی پیاری یادیں اور ہر صبح کی پہلی سوچ صرف تم۔',
      },
      imageSrc: '/src/assets/images/moment_stargazing_hilltop_1797143005132.jpg',
      imageAlt: 'Couple sitting under starry twilight beside a warm lantern',
    },
    {
      id: 'pol-5',
      title: {
        roman: 'Barish & Saath Uthna Baithna',
        en: 'Rainy Walks & Daily Mornings',
        ur: 'بارش اور ساتھ اٹھنا بیٹھنا',
      },
      dateLabel: 'Polaroid 05',
      memory: {
        roman:
          'Saath uthna baithna, barish mein bookshop mein chhup kar muskurana, aur har chhoti baat ek saath baantna.',
        en:
          'Everyday togetherness, sheltering from the rain side-by-side, and turning ordinary hours into lifelong memories.',
        ur:
          'ساتھ اٹھنا بیٹھنا، بارش میں ساتھ مسکرانا اور ہر چھوٹی خوشی آپس میں بانٹنا۔',
      },
      imageSrc: '/src/assets/images/moment_rainy_bookstore_1797143005386.jpg',
      imageAlt: 'Smiling couple browsing books together on a rainy afternoon',
    },
    {
      id: 'pol-6',
      title: {
        roman: 'Woh Ek Din Aur Ek Raat Saath',
        en: 'Our One Full Day & Night Together',
        ur: 'وہ ایک دن اور ایک رات ایک ساتھ',
      },
      dateLabel: 'Polaroid 06 · Sab Se Haseen Yaad',
      memory: {
        roman:
          'Woh poora ek din aur ek raat jo hum ne ek saath ek kamre mein guzari—aap ko pyar se jhappi dalna, mathe aur gaalon par pyari kisses dena, aap se chimat kar soye rehna, aap ka narmi se mere baalon mein haath pherna, aur aap ki sharmai hui aadhi khuli aankhon ka mujhe mohabbat se dekh kar sula dena. Meri Sarkar, main un har ek lamhe ko aaj bhi be-inteha miss karta hoon.',
        en:
          'That one unforgettable day and night we spent side by side in one quiet room—holding you in the warmest hug, gentle forehead kisses, drifting asleep curled close together, your fingers softly combing through my hair, and your shy, loving eyes lulling me to sleep. Meri Sarkar, I miss every single heartbeat of those hours.',
        ur:
          'وہ پورا ایک دن اور ایک رات جو ہم نے ایک ساتھ ایک کمرے میں گزاری—آپ کو پیار سے جھپی ڈالنا، ماتھے پر محبت بھرے بوسے، آپ سے لپٹ کر سوئے رہنا، آپ کا نرمی سے میرے بالوں میں ہاتھ پھیرنا، اور آپ کی شرمائی ہوئی نیم وا آنکھوں کا مجھ سے پیار سے دیکھ کر سلا دینا۔ میری سرکار، میں ان لمحوں کو بے حد یاد کرتا ہوں۔',
      },
      imageSrc: '/src/assets/images/canim_day_night_memory_1797148560762.jpg',
      imageAlt: 'Warm sunlit room with soft rose petals, fairy lights, two cups of chai, and tender togetherness',
    },
  ],
  contractClauses: [
    {
      roman: 'Clause 01: Har tasveer mein aur har safar mein haath thaam kar chalna.',
      en: 'Clause 01: Holding hands in every photograph and through every journey.',
      ur: 'شق ۰۱: ہر تصویر اور ہر سفر میں ہاتھ تھام کر چلنا۔',
    },
    {
      roman: 'Clause 02: Kitchen ki shelf wali ghadi ka kiraya pyaar aur muskurahat se ada karna.',
      en: 'Clause 02: Paying the watch rent happily in warm hugs and smiles.',
      ur: 'شق ۰۲: گھڑی کا کرایہ پیار اور مسکراہٹ سے ادا کرنا۔',
    },
    {
      roman: 'Clause 03: Saamne wali passenger seat hamesha ke liye reserve rakhna.',
      en: 'Clause 03: Reserving the front passenger seat permanently without dispute.',
      ur: 'شق ۰۳: سامنے والی سیٹ ہمیشہ کے لیے محفوظ رکھنا۔',
    },
    {
      roman: 'Clause 04: Har chhoti ladai ke baad bina der kiye pehle maafi mangna aur mana lena.',
      en: 'Clause 04: Always apologizing first after any tiny fight and making up with love.',
      ur: 'شق ۰۴: ہر چھوٹی لڑائی کے بعد پہلے معافی مانگنا اور پیار سے منا لینا۔',
    },
  ],
  contractAgreed: false,
  awards: [
    {
      id: 'aw1',
      title: 'Best Chai & Dessert Partner',
      recipient: 'Canim (C-A-N-I-M)',
      citation: {
        roman: 'Do cups chai aur aik plate dessert ko zindagi ki sab se pyari date banane ke liye.',
        en: 'For turning every simple cup of chai and shared dessert into pure magic.',
        ur: 'دو کپ چائے اور ایک میٹھے کو زندگی کی سب سے پیاری ملاقات بنانے کے لیے۔',
      },
    },
    {
      id: 'aw2',
      title: 'Sabr, Wafa & Pyaar Ki Malka',
      recipient: 'Meri Sarkar · Canim',
      citation: {
        roman: 'Mere baalon mein pyaar se haath pherne aur har baat gehrai se samajhne ke liye.',
        en: 'For understanding every unspoken emotion and bringing calm to every quiet moment.',
        ur: 'میرے بالوں میں پیار سے ہاتھ پھیرنے اور ہر احساس کو دل سے سمجھنے کے لیے۔',
      },
    },
    {
      id: 'aw3',
      title: 'Chup-Chaap Charm Award',
      recipient: 'Meri Shararti Gudiya',
      citation: {
        roman: 'Khamosh, sharmai hui nazron se hi dil jeet lene aur muskurahat bikherne ke liye.',
        en: 'For winning hearts effortlessly with shy loving glances and that gentle smile.',
        ur: 'شرمائی ہوئی خاموش نظروں اور معصوم مسکراہٹ سے دل جیت لینے کے لیے۔',
      },
    },
    {
      id: 'aw4',
      title: 'Mera Chhotu Don & Nakhre Queen',
      recipient: 'Meri Bandari · Canim',
      citation: {
        roman: '"Theek hai" ke peeche chhupa "mana lijiye" kehne aur har saamne wali seat jeetne ke liye!',
        en: 'For ruling my heart behind every cute "Theek hai" and claiming the front seat forever!',
        ur: '’’ٹھیک ہے‘‘ کے پیچھے چھپے پیار اور سامنے والی سیٹ پر ہمیشہ راج کرنے کے لیے!',
      },
    },
  ],
  gifts: [
    {
      id: 'g1',
      category: 'flowers',
      title: {
        roman: 'Gulaab Aur Mogre Ke Taaza Phool',
        en: 'Abundant Pink Roses & Fresh Blooms',
        ur: 'گلاب اور موتیے کے تازہ پھول',
      },
      subtitle: {
        roman: 'Sab se zyada phool · Pink Roses, Tulips & Jasmine',
        en: 'Your very favorite · Pink Roses, Peonies & Jasmine',
        ur: 'سب سے زیادہ پسندیدہ · گلابی گلاب اور خوشبودار پھول',
      },
      note: {
        roman:
          'Duniya ke sab se khoobsurat pink gulaab aur taaza phoolon ka guldasta—kyunki phool bhi aap ki muskurahat se zyada khushboo nahi bikher sakte.',
        en:
          'An endless bouquet of blush pink roses, peonies, and jasmine petals—made for your love of flowers.',
        ur:
          'گلابی گلاب اور تازہ پھولوں کا یہ گلدستہ، کیونکہ آپ کی مسکراہٹ ہر پھول سے زیادہ خوبصورت ہے۔',
      },
      itemsList: [
        'Blush Pink Garden Roses',
        'Fragrant White Jasmine (Mogra)',
        'Pastel Pink Tulips & Fairy Petals',
      ],
      unwrapped: true,
    },
    {
      id: 'g2',
      category: 'chocolates',
      title: {
        roman: 'Sab Brands Ki Chocolates + Imli Chocolate',
        en: 'Every Chocolate Brand + Khatti-Meethi Imli',
        ur: 'ہر برانڈ کی چاکلیٹ اور املی والی چاکلیٹ',
      },
      subtitle: {
        roman: 'Dairy Milk Silk, Ferrero Rocher, Lindt & Imli Special',
        en: 'Dairy Milk Silk, Ferrero Rocher, KitKat & Imli Truffles',
        ur: 'ڈیری ملک سلک، فیریرو روشر، کٹ کیٹ اور خاص املی چاکلیٹ',
      },
      note: {
        roman:
          'Sab pasandida chocolates ka khaas box—meethi Dairy Milk aur Ferrero ke saath aap ki sab se favourite khatti-meethi Imli wali chocolate bhi!',
        en:
          'Your dream chocolate hamper—velvety Ferrero Rocher, Dairy Milk Silk, Lindt, KitKat, Toblerone, and your favorite tangy-sweet Imli chocolate!',
        ur:
          'آپ کی تمام پسندیدہ چاکلیٹس کا خاص باکس—فیریرو روشر، ڈیری ملک، کٹ کیٹ اور خاص طور پر کھٹی میٹھی املی والی چاکلیٹ۔',
      },
      itemsList: [
        'Khatti-Meethi Imli Chocolate Special',
        'Cadbury Dairy Milk Silk & Bubbly',
        'Ferrero Rocher Gold Box',
        'KitKat, Lindt & Toblerone',
      ],
      unwrapped: false,
    },
    {
      id: 'g3',
      category: 'teddy',
      title: {
        roman: 'Pyara Sa Narm Teddy Bear',
        en: 'Cuddly Blush-Cream Teddy Bear',
        ur: 'نرم و ملائم پیارا ٹیڈی بیئر',
      },
      subtitle: {
        roman: 'Jab main paas na hoon to isay jhappi kar lena',
        en: 'Made to hold whenever you want an extra hug',
        ur: 'جب دل چاہے اسے پیار سے گلے لگا لینا',
      },
      note: {
        roman:
          'Ye narm sa teddy bear har waqt aap ke paas rahega—jab bhi meri yaad aaye, isay tight si jhappi kar lena.',
        en:
          'Soft as a cloud and always waiting for a squeeze—give Teddy a hug whenever you miss me.',
        ur:
          'روئی جیسا نرم ٹیڈی بیئر جو ہر وقت آپ کے پاس رہے گا—جب بھی میری یاد آئے اسے پیار بھری جھپی کر لینا۔',
      },
      itemsList: [
        'Plush Cream & Pink Ribbon Bow',
        'Pocket Love Note Tucked Inside',
      ],
      unwrapped: false,
    },
    {
      id: 'g4',
      category: 'pink_treasures',
      title: {
        roman: 'Pink Rang Aur Ladki Wali Sab Pyari Cheezein',
        en: 'Pink Treasures & All Your Girly Favorites',
        ur: 'گلابی رنگ اور لڑکیوں کی سب پیاری چیزیں',
      },
      subtitle: {
        roman: 'Jhumke, Choodiyan, Pink Perfume, Scrunchies & Diary',
        en: 'Pearl Jhumkas, Glass Bangles, Rose Mist, Scrunchies & Journal',
        ur: 'جھمکے، گلابی چوڑیاں، روز پرفیوم، اسکرنچیز اور ڈائری',
      },
      note: {
        roman:
          'Pink rang mein saji har pyari cheez: motiyon wale jhumke, khanakti choodiyan, gulab wali khushboo, silk scrunchies, aur pink diary.',
        en:
          'Everything you adore in blush pink—pearl jhumkas, glass bangles, rosewater mist, silk scrunchies, and a ribbon-tied keepsake journal.',
        ur:
          'گلابی رنگ میں سجی ہر پیاری چیز: موتیوں والے جھمکے، کھنکتی چوڑیاں، گلاب کی خوشبو، ریشمی اسکرنچیز اور پیاری ڈائری۔',
      },
      itemsList: [
        'Pink & Pearl Jhumkas',
        'Blush Pink Glass Bangles (Choodiyan)',
        'Rosewater Mist & Silk Scrunchies',
        'Ribbon-Tied Pink Keepsake Diary',
      ],
      unwrapped: false,
    },
  ],
  fights: [
    {
      id: 'f1',
      fight: {
        roman: '“Theek hai, ab main aap se baat nahi kar rahi!”',
        en: '“Fine, I am not talking to you right now!”',
        ur: '’’ٹھیک ہے، اب میں آپ سے بات نہیں کر رہی!‘‘',
      },
      makeup: {
        roman:
          'Asal matlab: Pyaar se mana lijiye! 5 minute mein aik pyari jhappi aur imli wali chocolate se saari narazgi khatam.',
        en:
          'Actual meaning: Come win me back sweetly! Solved in five minutes with one warm hug and imli chocolate.',
        ur:
          'اصل مطلب: پیار سے منا لیجیے! پانچ منٹ میں ایک پیاری جھپی اور املی چاکلیٹ سے ساری ناراضگی ختم۔',
      },
      revealed: false,
    },
    {
      id: 'f2',
      fight: {
        roman: '“Aik plate mein do spoons—aakhri bite kis ne khaya?”',
        en: '“One dessert, two spoons—who ate the last bite?!”',
        ur: '’’ایک پلیٹ اور دو چمچے—آخری نوالہ کس نے کھایا؟‘‘',
      },
      makeup: {
        roman:
          'Khali plate ka ilzaam aik doosre par lagate hue itna hanse ke saari ladai pyar bhari hansi mein badal gayi.',
        en:
          'Laughing so hard while blaming each other over the empty plate that we forgot what we were even debating.',
        ur:
          'خالی پلیٹ کا الزام ایک دوسرے پر لگاتے ہوئے اتنا ہنسے کہ ساری بحث پیار بھری مسکراہٹ میں بدل گئی۔',
      },
      revealed: false,
    },
    {
      id: 'f3',
      fight: {
        roman: '“Saamne wali seat aur ghadi dono par sirf mera haq hai!”',
        en: '“Both the front seat and your wristwatch belong to me!”',
        ur: '’’سامنے والی سیٹ اور گھڑی دونوں پر صرف میرا حق ہے!‘‘',
      },
      makeup: {
        roman:
          'Muaahida manzoor! Saamne wali seat bhi aap ki, ghadi ka kiraya bhi manzoor, aur har baar pehle maafi bhi hamari taraf se.',
        en:
          'Agreement accepted! The front seat is yours forever, the watch rent is happily paid, and I will always apologize first.',
        ur:
          'معاہدہ منظور! سامنے والی سیٹ بھی آپ کی، گھڑی کا کرایہ بھی منظور اور ہر بار پہلے معافی بھی ہماری طرف سے۔',
      },
      revealed: false,
    },
  ],
  bucketList: [
    {
      id: 'b1',
      label: {roman: '01. Pahadon ka Gumnaam Gaon', en: '01. Unmapped Quiet Mountain Village', ur: '۰۱۔ پہاڑوں کا گمنام گاؤں'},
      subtitle: {roman: 'Thandi hawa, kohra aur garam chai ki subah', en: 'Misty peaks, wooden cottages, and warm morning chai', ur: 'ٹھنڈی ہوا، کہرا اور گرم چائے کی صبح'},
      checked: false,
    },
    {
      id: 'b2',
      label: {roman: '02. Samundar Kinare Sitaron Bhari Raat', en: '02. Quiet Night by the Ocean Shore', ur: '۰۲۔ سمندر کنارے ستاروں بھری رات'},
      subtitle: {roman: 'Lehron ki awaaz aur aap ka haath mere haath mein', en: 'Waves under the stars with your hand in mine', ur: 'لہروں کی آواز اور آپ کا ہاتھ میرے ہاتھ میں'},
      checked: false,
    },
    {
      id: 'b3',
      label: {roman: '03. Fairy Lights Wala Cafe Date', en: '03. Cozy Fairy-Lights Cafe Date', ur: '۰۳۔ فیری لائٹس والا کیفے'},
      subtitle: {roman: 'Chai ke do cups aur aik hi dessert do spoons ke saath', en: 'Two cups of chai, warm lights, one shared dessert', ur: 'چائے کے دو کپ اور ایک ہی میٹھا دو چمچوں کے ساتھ'},
      checked: true,
    },
    {
      id: 'b4',
      label: {roman: '04. Makkah o Madina Ki Ziyarat (InshaAllah)', en: '04. Makkah & Madinah Together (InshaAllah)', ur: '۰۴۔ مکہ و مدینہ کی زیارت (ان شاء اللہ)'},
      subtitle: {roman: 'Hamari zindagi ka sab se paak aur haseen safar', en: 'Our most sacred journey side by side', ur: 'ہماری زندگی کا سب سے پاک اور حسین سفر'},
      checked: false,
    },
    {
      id: 'b5',
      label: {roman: '05. Apna Chhota Sa Ghar Basana', en: '05. Building Our Cozy Little Home', ur: '۰۵۔ اپنا چھوٹا سا گھر بسانا'},
      subtitle: {roman: 'Deewar par sketches aur har kone mein pyar', en: 'Together Forever sketches & peaceful mornings', ur: 'دیوار پر اسکیچ اور ہر کونے میں پیار'},
      checked: false,
    },
    {
      id: 'b6',
      label: {roman: '06. Kitchen Ki Shelf Par Apni Ghadi', en: '06. My Watch on Our Kitchen Shelf', ur: '۰۶۔ کچن کی شیلف پر اپنی گھڑی'},
      subtitle: {roman: 'Subah chai banate waqt woh pyara manzar', en: 'A quiet symbol of everyday life together', ur: 'صبح چائے بناتے وقت وہ پیارا منظر'},
      checked: false,
    },
    {
      id: 'b7',
      label: {roman: '07. Hamari Beti Mehroon Nisa Ka Khwab', en: '07. Dream of Our Daughter Mehroon Nisa', ur: '۰۷۔ ہماری بیٹی مہرون نساء کا خواب'},
      subtitle: {roman: 'Hamare ghar ki roshni aur sab se pyari dua', en: 'The sweetest blessing we pray for together', ur: 'ہمارے گھر کی روشنی اور سب سے پیاری دعا'},
      checked: false,
    },
    {
      id: 'b8',
      label: {roman: '08. Saamne Wali Seat Par Canim Ka Haq', en: '08. Front Seat Reserved Forever for Canim', ur: '۰۸۔ سامنے والی سیٹ پر جانم کا حق'},
      subtitle: {roman: 'Har long drive mein aap mere bilkul barabar', en: 'Always right beside me on every drive', ur: 'ہر لانگ ڈرائیو میں آپ میرے بالکل برابر'},
      checked: true,
    },
    {
      id: 'b9',
      label: {roman: '09. Barish Mein Garam Chai & Pakode', en: '09. Rainy Evening Chai Together', ur: '۰۹۔ بارش میں گرم چائے اور پکوڑے'},
      subtitle: {roman: 'Tez barish aur lambi khushgawar baatein', en: 'Pouring rain and uninterrupted laughter', ur: 'تیز بارش اور لمبی خوشگوار باتیں'},
      checked: false,
    },
    {
      id: 'b10',
      label: {roman: '10. Har Tasveer Mein Haath Thaamna', en: '10. Holding Hands in Every Photograph', ur: '۱۰۔ ہر تصویر میں ہاتھ تھامنا'},
      subtitle: {roman: 'Hamari mohabbat ki hamesha rehne wali nishani', en: 'Our signature pose across the years', ur: 'ہماری محبت کی ہمیشہ رہنے والی نشانی'},
      checked: true,
    },
    {
      id: 'b11',
      label: {roman: '11. 100 Taaza Gulaabon Ka Guldasta', en: '11. Bouquet of 100 Fresh Pink Roses', ur: '۱۱۔ ۱۰۰ تازہ گلابوں کا گلدستہ'},
      subtitle: {roman: 'Asli gulaabon se aap ka kamra mehkana', en: 'Filling your day with blush pink petals', ur: 'اصلی گلابوں سے آپ کا کمرہ مہکانا'},
      checked: false,
    },
    {
      id: 'b12',
      label: {roman: '12. Sab Brands Ki Chocolates & Imli Surprise', en: '12. All Brands of Chocolates & Imli', ur: '۱۲۔ تمام برانڈز کی چاکلیٹس اور املی'},
      subtitle: {roman: 'Aap ki pasand ka meetha aur khatta tohfa', en: 'A basket packed with every favorite treat', ur: 'آپ کی پسند کا میٹھا اور کھٹا تحفہ'},
      checked: false,
    },
    {
      id: 'b13',
      label: {roman: '13. Giant Pink Teddy Bear Gift', en: '13. Giant Blush-Pink Teddy Bear', ur: '۱۳۔ بڑا گلابی ٹیڈی بیئر تحفہ'},
      subtitle: {roman: 'Jab main door hoon to meri yaad dilaye', en: 'Soft comfort whenever I miss hugging you', ur: 'جب میں دور ہوں تو میری یاد دلائے'},
      checked: false,
    },
    {
      id: 'b14',
      label: {roman: '14. Satinder Sartaaj Live Concert / Drive', en: '14. Listening to Satinder Sartaaj on Open Roads', ur: '۱۴۔ ستندر سرتاج کے گانوں کے ساتھ لانگ ڈرائیو'},
      subtitle: {roman: 'Raat ki road aur dil ko chhoo lene wale geet', en: 'Midnight highway singing our favorite songs', ur: 'رات کی سڑک اور دل کو چھو لینے والے گیت'},
      checked: false,
    },
    {
      id: 'b15',
      label: {roman: '15. Har Nakhre Par Pyaar Se Manana', en: '15. Turning Every Pout into a Smile', ur: '۱۵۔ ہر نخرے پر پیار سے منانا'},
      subtitle: {roman: '"Theek hai" sun kar foran phool pesh karna', en: 'Hearing "Theek hai" and winning you over', ur: '’’ٹھیک ہے‘‘ سن کر فوراً پھول پیش کرنا'},
      checked: true,
    },
    {
      id: 'b16',
      label: {roman: '16. Har Chhoti Ladai Ke Baad Pehle Maafi', en: '16. Apologizing First After Every Tiff', ur: '۱۶۔ ہر چھوٹی لڑائی کے بعد پہلے معافی'},
      subtitle: {roman: 'Anaa se zyada aap ka sukoon zaroori hai', en: 'Choosing your smile over every argument', ur: 'انا سے زیادہ آپ کا سکون ضروری ہے'},
      checked: true,
    },
    {
      id: 'b17',
      label: {roman: '17. Subah Saath Uthna Aur Nashta Banana', en: '17. Waking Up & Making Breakfast Together', ur: '۱۷۔ صبح ساتھ اٹھنا اور ناشتہ بنانا'},
      subtitle: {roman: 'Chai ke saath pyari shararatein aur baatein', en: 'Gentle morning laughter in our kitchen', ur: 'چائے کے ساتھ پیاری شرارتیں اور باتیں'},
      checked: false,
    },
    {
      id: 'b18',
      label: {roman: '18. Pehli Eid Ek Saath Manana', en: '18. Celebrating Eid Side by Side', ur: '۱۸۔ پہلی عید ایک ساتھ منانا'},
      subtitle: {roman: 'Mehndi, choodiyan aur pink kapde', en: 'Henna, bangles, and matching festive warmth', ur: 'مہندی، چوڑیاں اور گلابی جوڑا'},
      checked: false,
    },
    {
      id: 'b19',
      label: {roman: '19. Aap Ke Liye Guldasta & Pink Jewellery Box', en: '19. Blush Pink Keepsake & Bangles Box', ur: '۱۹۔ گلابی زیورات اور چوڑیوں کا تحفہ'},
      subtitle: {roman: 'Ladkiyon ki har pyari aur nazuk pasand', en: 'Every delicate pink treasure you adore', ur: 'لڑکیوں کی ہر پیاری اور نازک پسند'},
      checked: false,
    },
    {
      id: 'b20',
      label: {roman: '20. Har Saal 8 January Phoolon Se Ghar Sajana', en: '20. Filling Every 8 January Home With Roses', ur: '۲۰۔ ہر سال ۸ جنوری کو پھولوں سے گھر سجانا'},
      subtitle: {roman: 'Meri Jaan Canim ke liye guldaston aur chocolates ki barish', en: 'Showering Meri Jaan Canim with roses and her favorite treats', ur: 'میری جان کینم کے لیے گلدستوں اور چاکلیٹس کی بارش'},
      checked: true,
    },
    {
      id: 'b21',
      label: {roman: '21. Har Saal 8 January Grand Birthday Surprise', en: '21. Celebrating Every 8 January for You', ur: '۲۱۔ ہر سال ۸ جنوری جانم کا خاص جشن'},
      subtitle: {roman: 'Meri Jaan ki salgirah dhoom dham se manana', en: 'Making every birthday of yours unforgettable', ur: 'میری جان کی سالگرہ دھوم دھام سے منانا'},
      checked: false,
    },
    {
      id: 'b22',
      label: {roman: '22. Pahadon Par Barafbari Dekhna', en: '22. Watching First Snowfall Together', ur: '۲۲۔ پہاڑوں پر برفباری ساتھ دیکھنا'},
      subtitle: {roman: 'Garam shawl mein ek dusre ka haath thaame', en: 'Wrapped in warm shawls sipping hot chai', ur: 'گرم شال میں ایک دوسرے کا ہاتھ تھامے'},
      checked: false,
    },
    {
      id: 'b23',
      label: {roman: '23. Ghadi Ka Kiraya Har Hafte Ada Karna', en: '23. Paying Watch Rent with Kisses & Roses', ur: '۲۳۔ گھڑی کا کرایہ پھولوں سے ادا کرنا'},
      subtitle: {roman: 'Muaahide ki sab se mazahiya aur pyari shart', en: 'Honoring the sweetest clause of our contract', ur: 'معاہدے کی سب سے پیاری شرط نبھانا'},
      checked: true,
    },
    {
      id: 'b24',
      label: {roman: '24. Ek Dusre Ke Maa Baap Ki Izzat & Duaein', en: '24. Serving & Honoring Both Families', ur: '۲۴۔ دونوں خاندانوں کی عزت اور دعائیں'},
      subtitle: {roman: 'Badoon ki duaon ke saath naya aashiyana', en: 'Starting our journey beneath elders’ blessings', ur: 'بڑوں کی دعاؤں کے ساتھ نیا آشیانہ'},
      checked: false,
    },
    {
      id: 'b25',
      label: {roman: '25. Budhape Tak Haath Na Chhodna', en: '25. Holding Hands Until Our Hair Turns Silver', ur: '۲۵۔ بڑھاپے تک ایک دوسرے کا ہاتھ نہ چھوڑنا'},
      subtitle: {roman: 'InshaAllah jannat tak ka hamesha saath', en: 'Forever together in this life and beyond', ur: 'ان شاء اللہ جنت تک کا ہمیشہ کا ساتھ'},
      checked: false,
    },
  ],
  canimTreasuredSigns: [
    {roman: '01. Taaza Phoolon Ka Junoon — har rang ke gulaab dekh kar khush ho jana.', en: '01. Deep love for fresh roses and blooming pink petals.', ur: '۰۱۔ تازہ پھولوں اور گلابی گلابوں سے بے حد محبت۔'},
    {roman: '02. Pink Rang Ki Diwangi — har cheez mein pink ki nafasat pasand karna.', en: '02. Signature love for soft blush pink in everything.', ur: '۰۲۔ ہر چیز میں گلابی رنگ کی نفاست پسند کرنا۔'},
    {roman: '03. Imli Wali Chocolate — khatti-meethi imli chocolate aap ki kamzori.', en: '03. Adoring tangy imli chocolate alongside classic brands.', ur: '۰۳۔ املی والی کھٹی میٹھی چاکلیٹ سے خاص لگاؤ۔'},
    {roman: '04. Saari Brands Ki Chocolates — meethi khushi baantne ki aadat.', en: '04. Loving every sweet chocolate brand shared together.', ur: '۰۴۔ ہر برانڈ کی چاکلیٹ پیار سے بانٹ کر کھانا۔'},
    {roman: '05. Soft Teddy Bears — teddy ko pyar se gale laga kar rakhna.', en: '05. Keeping plush teddy bears close with warm hugs.', ur: '۰۵۔ نرم ٹیڈی بیئر کو پیار سے گلے لگا کر رکھنا۔'},
    {roman: '06. "Theek hai" Ke Peeche Chhupa "Mana Lijiye" — sab se pyara nakhra.', en: '06. Saying "Theek hai" when secretly waiting to be pampered.', ur: '۰۶۔ ’’ٹھیک ہے‘‘ کے پیچھے چھپا ’’منا لیجیے‘‘ والا پیارا انداز۔'},
    {roman: '07. Saamne Wali Seat Par Haq — gaadi mein hamesha barabar baithna.', en: '07. Claiming the front passenger seat every single trip.', ur: '۰۷۔ گاڑی میں ہمیشہ سامنے والی سیٹ پر اپنا حق جتانا۔'},
    {roman: '08. Mohtaram Ki Ghadi Pe Haq — ghadi pehenna aur kiraya lena.', en: '08. Claiming Mohtaram’s wristwatch and playful watch rent.', ur: '۰۸۔ محترم کی گھڑی پر حق جتانا اور پیارا کرایہ مانگنا۔'},
    {roman: '09. Chai Ke Do Cups — har mulaqat ki pehli zaroorat.', en: '09. Two steaming cups of chai as the start of every talk.', ur: '۰۹۔ چائے کے دو کپ—ہر ملاقات کا سب سے خوبصورت آغاز۔'},
    {roman: '10. Ek Hi Dessert, Do Spoons — ek dusre ke saath meetha baantna.', en: '10. Sharing one dessert plate with two spoons together.', ur: '۱۰۔ ایک ہی میٹھا اور دو چمچ—ساتھ کھانے کی پیاری عادت۔'},
    {roman: '11. Fairy Lights Ki Deewangi — halki roshni mein lambi baatein karna.', en: '11. Finding peace beneath warm golden fairy lights.', ur: '۱۱۔ فیری لائٹس کی مدھم روشنی میں لمبی باتیں کرنا۔'},
    {roman: '12. Har Tasveer Mein Haath Thaamna — hamesha kareeb rehne ki aadat.', en: '12. Reaching for Mohtaram’s hand in every single photo.', ur: '۱۲۔ ہر تصویر میں پیار سے ہاتھ تھام کر کھڑے ہونا۔'},
    {roman: '13. Mehndi Aur Kaanch Ki Choodiyan — ladkiyon ki sab nazuk sajawat.', en: '13. Delicate bangles, henna, jhumkas, and feminine grace.', ur: '۱۳۔ مہندی، چوڑیاں، جھمکے اور نازک نسوانی سجاوٹ۔'},
    {roman: '14. Chhoti Ladaiyon Ke Baad Pyaar — narazgi mein bhi fikar chhupi hona.', en: '14. Caring deeply even right in the middle of cute arguments.', ur: '۱۴۔ چھوٹی لڑائیوں کے درمیان بھی خیال اور فکر باقی رہنا۔'},
    {roman: '15. Chup-Chaap Charm — khamoshi se dil jeet lene ka hunar.', en: '15. Winning hearts effortlessly with quiet grace.', ur: '۱۵۔ خاموشی اور مسکراہٹ سے دل جیت لینے کا خوبصورت ہنر۔'},
    {roman: '16. Sabr Aur Gehri Samajh — har chhoti baat ko dil se yaad rakhna.', en: '16. Remembering every small detail and blessing deeply.', ur: '۱۶۔ ہر چھوٹی بات اور احساس کو دل سے یاد رکھنا۔'},
    {roman: '17. Satinder Sartaaj Ke Gaane — sukoon bhari shayari sunna pasand karna.', en: '17. Adoring poetic Satinder Sartaaj melodies on quiet evenings.', ur: '۱۷۔ ستندر سرتاج کی شاعری اور پرسکون گیت سننا پسند کرنا۔'},
    {roman: '18. Mehroon Nisa Ka Khwab — apni nanhi pari ke liye duaein karna.', en: '18. Praying warmly for a sweet daughter named Mehroon Nisa.', ur: '۱۸۔ ہماری پیاری بیٹی مہرون نساء کے لیے دل سے دعائیں کرنا۔'},
    {roman: '19. Chhota Sa Ghar Aur Kitchen — apna pyara ghar sajane ka shauk.', en: '19. Dreaming of decorating a cozy little home together.', ur: '۱۹۔ اپنا چھوٹا سا گھر پیار سے سجانے کا خوبصورت شوق۔'},
    {roman: '20. Makkah o Madina Ki Tadap — paak safar ki dua hamesha maangna.', en: '20. Keeping Makkah & Madinah at the top of lifelong prayers.', ur: '۲۰۔ مکہ و مدینہ کے مقدس سفر کی دعا ہمیشہ لبوں پر رکھنا۔'},
    {roman: '21. Kal Ke Din Ki Pyari Baatein — har mulaqat ko yaadgar bana dena.', en: '21. Turning ordinary yesterdays into cherished keepsakes.', ur: '۲۱۔ کل کے دن کی ہر بات کو زندگی بھر کی یاد بنا دینا۔'},
    {roman: '22. Pyari Jhappi Ki Aadat — har gham ek gale lagne se bhula dena.', en: '22. Healing every worry instantly with one heartfelt hug.', ur: '۲۲۔ ایک پیاری جھپی سے ساری تھکن اور اداسی مٹا دینا۔'},
    {roman: '23. Woh Ek Din Aur Ek Raat Saath — aap ka baalon mein haath pherna aur chimat kar sona.', en: '23. That unforgettable day & night together — brushing my hair and sleeping curled close.', ur: '۲۳۔ وہ ایک دن اور ایک رات کا ساتھ — بالوں میں ہاتھ پھیرنا اور لپٹ کر سونا۔'},
    {roman: '24. 8 January Ki Roshan Shaksiyat — sab ke liye dua aur khushi chahna.', en: '24. Shining kindly as the brightest soul born on 8 January.', ur: '۲۴۔ ۸ جنوری کی سب سے روشن، شفیق اور دلکش شخصیت ہونا۔'},
    {roman: '25. Mera Sab Kuch — Canim (C-A-N-I-M) ke saath har haal mein wafa nibhana.', en: '25. My everything — standing beside Canim (C-A-N-I-M) with endless respect and loyalty.', ur: '۲۵۔ میرا سب کچھ — کینم (C-A-N-I-M) کے ساتھ ہر حال میں وفا اور عزت نبھانا۔'},
  ],
  openWhenEnvelopes: [
    {
      id: 'ow1',
      title: {
        roman: 'Jab meri yaad aaye...',
        en: 'Open when you miss me...',
        ur: 'جب میری یاد آئے...',
      },
      message: {
        roman:
          'Aankhein band karein aur ek gehri saans lein—main hamesha aap ki har dua, har muskurahat aur dil ki har dhadkan mein aap ke saath hoon. Home page par jakar ek pyari jhappi zaroor lein!',
        en:
          'Close your eyes and breathe gently—I am right there inside your prayers, your smiles, and every beat of your heart. Go tap the warm hug button on the Home page!',
        ur:
          'آنکھیں بند کریں اور گہرا سانس لیں—میں ہمیشہ آپ کی دعاؤں، مسکراہٹ اور دل کی ہر دھڑکن میں آپ کے ساتھ ہوں۔',
      },
      opened: false,
    },
    {
      id: 'ow2',
      title: {
        roman: 'Jab hamari chhoti ladai ho...',
        en: 'Open when we have a little fight...',
        ur: 'جب ہماری چھوٹی لڑائی ہو...',
      },
      message: {
        roman:
          'Chaahe kitni bhi chhoti nok-jhok ho jaye, pehle maafi bhi main mangoonga aur saamne wali seat par chai bhi main hi pilaoonga. Narazgi chaar pal ki hai, pyaar hamesha ka!',
        en:
          'No matter how silly our little argument gets, I will always apologize first and hand you warm chai in the front seat. Anger lasts minutes; love lasts forever.',
        ur:
          'چاہے کتنی ہی چھوٹی نوک جھونک ہو جائے، پہلے معافی بھی میں مانگوں گا اور سامنے والی سیٹ پر چائے بھی میں ہی پلاؤں گا۔',
      },
      opened: false,
    },
    {
      id: 'ow3',
      title: {
        roman: 'Jab raat ko neend na aaye...',
        en: 'Open when you cannot sleep at night...',
        ur: 'جب رات کو نیند نہ آئے...',
      },
      message: {
        roman:
          '5 Songs wale safhe par Satinder Sartaaj ka gaana chalayein, aur sochein ke kal ki tarah phir fairy lights ke neeche chai ke do cups liye lambi baatein hongi.',
        en:
          'Play Satinder Sartaaj in the 5 Songs chapter and picture us sitting beneath warm fairy lights with two cups of chai and endless gentle conversation.',
        ur:
          '۵ گانے والے صفحے پر ستندر سرتاج کا گانا چلائیں اور فیری لائٹس کے نیچے چائے کے دو کپوں والی شام یاد کریں۔',
      },
      opened: false,
    },
    {
      id: 'ow4',
      title: {
        roman: 'Jab imli chocolate khane ka dil kare...',
        en: 'Open when you crave imli chocolate...',
        ur: 'جب املی والی چاکلیٹ کھانے کا دل کرے...',
      },
      message: {
        roman:
          'Hamari baatein bhi bilkul imli wali chocolate jaisi hain—thodi si khatti, thodi meethi, aur hamesha dil ko bhaane wali! Agli mulaqat mein aap ki sab pasandida chocolates hazir hongi.',
        en:
          'Just like imli chocolate, our bond is wonderfully tangy, playful, and irresistibly sweet. Next time we meet, all your favorite brands will be waiting!',
        ur:
          'ہماری باتیں بھی بالکل املی والی چاکلیٹ جیسی ہیں—کبھی کھٹی، کبھی میٹھی اور ہمیشہ دل کو بھانے والی!',
      },
      opened: false,
    },
    {
      id: 'ow5',
      title: {
        roman: 'Jab subah utho aur din shuru ho...',
        en: 'Open when you wake up in the morning...',
        ur: 'جب صبح اٹھیں اور دن کا آغاز ہو...',
      },
      message: {
        roman:
          'Subah bakhair Meri Jaan! Aaj ka din aap ki muskurahat jaisa roshan ho. Kitchen ki shelf par apni ghadi aur hamara chhota sa ghar inshaAllah jald hamari haqeeqat hoga.',
        en:
          'Good morning, Meri Jaan! May your whole day shine as brightly as your smile. Soon our cozy home and that wristwatch on the kitchen shelf will be our everyday reality.',
        ur:
          'صبح بخیر میری جان! دعا ہے آپ کا آج کا دن آپ کی مسکراہٹ جیسا روشن ہو۔ ان شاء اللہ جلد ہمارا چھوٹا سا گھر ہماری حقیقت ہوگا۔',
      },
      opened: false,
    },
    {
      id: 'ow6',
      title: {
        roman: 'Jab 8 January kareeb ho...',
        en: 'Open when 8 January is getting close...',
        ur: 'جب ۸ جنوری قریب ہو...',
      },
      message: {
        roman:
          'Aap ne yeh lifafa khol kar 8 January ke hidden birthday gift ka ek bada clue paa liya hai! Baaqi clues 1,000 gulabon (Rose #0312), Polaroid, Spin Wheel aur Secret Code mein hain.',
        en:
          'Opening all these envelopes unlocks a major clue for your 8 January birthday gift! Check Polaroids, Rose #0312, the Spin Wheel, and the Secret Code to complete the quest.',
        ur:
          'یہ لفافے کھول کر آپ نے ۸ جنوری کے پوشیدہ تحفے کا اہم اشارہ پا لیا ہے! باقی اشارے گلاب نمبر ۰۳۱۲، پولارائڈز، وہیل اور خفیہ کوڈ میں ہیں۔',
      },
      opened: false,
    },
  ],
  twentyOneBlessings: [
    {roman: '01. Aap ki muskurahat har andhera door kar deti hai.', en: '01. Your smile brightens every quiet room.', ur: '۰۱۔ آپ کی مسکراہٹ ہر اندھیرا دور کر دیتی ہے۔'},
    {roman: '02. Chai ka har cup aap ke saath khaas lagta hai.', en: '02. Every cup of chai feels sweeter beside you.', ur: '۰۲۔ چائے کا ہر کپ آپ کے ساتھ خاص لگتا ہے۔'},
    {roman: '03. Pink rang jaise sirf aap ke liye bana ho.', en: '03. Blush pink looks made exclusively for you.', ur: '۰۳۔ گلابی رنگ جیسے صرف آپ کے لیے بنا ہو۔'},
    {roman: '04. Aap ke pyaare nakhre mere dil ka sukoon hain.', en: '04. Your playful tantrums are my favorite puzzle.', ur: '۰۴۔ آپ کے پیارے نخرے میرے دل کا سکون ہیں۔'},
    {roman: '05. Har baar aap ka haath thaamna ek nayi shuruat hai.', en: '05. Holding your hand always feels like coming home.', ur: '۰۵۔ ہر بار آپ کا ہاتھ تھامنا دل کو راحت دیتا ہے۔'},
    {roman: '06. Ek hi dessert aur do spoons—sab se pyari aadat.', en: '06. One shared dessert with two spoons is pure magic.', ur: '۰۶۔ ایک ہی میٹھا اور دو چمچ—سب سے پیاری عادت۔'},
    {roman: '07. Fairy lights mein aap ki aankhein sitaron si chamakti hain.', en: '07. Under fairy lights, your eyes shine brightest.', ur: '۰۷۔ فیری لائٹس میں آپ کی آنکھیں ستاروں سی چمکتی ہیں۔'},
    {roman: '08. Sabr Ka Sitara hamesha aap ke saath khada rahega.', en: '08. Sabr Ka Sitara will always stand calmly beside you.', ur: '۰۸۔ صبر کا ستارہ ہمیشہ آپ کے ساتھ کھڑا رہے گا۔'},
    {roman: '09. Aap ki awaaz sun kar saari thakan utar jaati hai.', en: '09. Hearing your voice melts away every weary hour.', ur: '۰۹۔ آپ کی آواز سن کر ساری تھکن اتر جاتی ہے۔'},
    {roman: '10. Chhoti chhoti ladaiyan hamein aur kareeb laati hain.', en: '10. Even our tiny arguments bring us closer.', ur: '۱۰۔ چھوٹی چھوٹی لڑائیاں ہمیں اور قریب لاتی ہیں۔'},
    {roman: '11. Imli wali chocolate aur aap ki hansi—behtareen jodi.', en: '11. Imli chocolate and your laughter are an unbeatable pair.', ur: '۱۱۔ املی والی چاکلیٹ اور آپ کی ہنسی لاجواب جوڑی ہے۔'},
    {roman: '12. Aap ki har dua mere liye duniya ka sab se bada tohfa hai.', en: '12. Your prayers are the greatest blessing in my life.', ur: '۱۲۔ آپ کی ہر دعا میرے لیے سب سے بڑا تحفہ ہے۔'},
    {roman: '13. Kitchen ki shelf par ghadi—hamare ghar ki nishani.', en: '13. A wristwatch on the kitchen shelf—our future home.', ur: '۱۳۔ کچن کی شیلف پر گھڑی—ہمارے گھر کی نشانی۔'},
    {roman: '14. Pahadon ke gumnaam gaon ki thandi subah aap ke naam.', en: '14. Quiet mountain mornings are waiting for us both.', ur: '۱۴۔ پہاڑوں کے گمنام گاؤں کی ٹھنڈی صبح آپ کے نام۔'},
    {roman: '15. Samundar kinare lehron mein haath thaame baithna.', en: '15. Watching ocean waves hand-in-hand under stars.', ur: '۱۵۔ سمندر کنارے لہروں کے ساتھ ہاتھ تھامے بیٹھنا۔'},
    {roman: '16. Hamari pyaari beti Mehroon Nisa ke liye hamesha duaein.', en: '16. Prayers blooming for our sweet dream, Mehroon Nisa.', ur: '۱۶۔ ہماری پیاری بیٹی مہرون نساء کے لیے ہمیشہ دعائیں۔'},
    {roman: '17. Makkah o Madina ka muqaddas safar saath tay karna hai.', en: '17. Walking the sacred path of Makkah & Madinah together.', ur: '۱۷۔ مکہ و مدینہ کا مقدس سفر ساتھ طے کرنا ہے۔'},
    {roman: '18. 1,000 gulab bhi aap ke dil ki khoobsurti se kam hain.', en: '18. Even 1,000 roses cannot outshine your gentle heart.', ur: '۱۸۔ ایک ہزار گلاب بھی آپ کے دل کی خوبصورتی سے کم ہیں۔'},
    {roman: '19. Har mausam mein aap ki izzat aur khushi sab se pehle.', en: '19. In every season, your respect and joy come first.', ur: '۱۹۔ ہر موسم میں آپ کی عزت اور خوشی سب سے پہلے۔'},
    {roman: '20. 8 January hamari mohabbat aur duaaon ka sab se roshan din hai.', en: '20. 8 January is the brightest day of our love and prayers.', ur: '۲۰۔ ۸ جنوری ہماری محبت اور دعاؤں کا سب سے روشن دن ہے۔'},
    {roman: '21. Hamesha aap ka, sirf aap ka — Mera Sab Kuch Canim.', en: '21. Forever and always yours — My Everything, Canim.', ur: '۲۱۔ ہمیشہ آپ کا، صرف آپ کا — میرا سب کچھ کینم۔'},
  ],
  foundClues: [],
  lastWheelSpinDate: '',
  lastWheelPrizeIndex: null,
  jan8VaultLocked: false,
  candlesBlown: false,
  secretUnlocked: false,
  miniGiftsCount: 1,
  mohtaramLetterParagraphs: [
    {
      roman:
        'Meri Pyaari Jaan Canim (C-A-N-I-M), Meri Sarkar, Mera Pyaar, Meri Jaan-e-Man, Mera Jaan-e-Jigar, Mera Jahan, Mera Sab Kuch, Meri Bandari, Meri Shararti Gudiya, Mera Chhotu Don—8 January ki is roshan subah par yeh poori phoolon se mehakati duniya sirf aur sirf aap ke naam hai.',
      en:
        'My Dearest Canim (C-A-N-I-M), Meri Sarkar, Mera Pyaar, Meri Jaan-e-Man, Mera Jaan-e-Jigar, Mera Jahan, Mera Sab Kuch, Meri Bandari, Meri Shararti Gudiya, Mera Chhotu Don—on this radiant 8 January morning, this entire rose-blooming sanctuary belongs solely to you.',
      ur:
        'میری پیاری جان کینم (C-A-N-I-M)، میری سرکار، میرا پیار، میری جانِ من، میرا جانِ جگر، میرا جہان، میرا سب کچھ، میری بندری، میری شرارتی گڑیا، میرا چھوٹو ڈون—۸ جنوری کی اس روشن صبح پر پھولوں سے مہکی یہ پوری دنیا صرف آپ کے نام ہے۔',
    },
    {
      roman:
        'Sab Se Haseen Lamha — Woh Ek Din Aur Ek Raat Saath: Meri Jaan, mujhe aaj bhi woh poora ek din aur ek raat bilkul taaza yaad hai jab hum ek kamre mein ek saath thay. Woh aap se milna, aap ko pyaar bhari jhappi dalna, mathe aur gaalon par narm bose lena, aap se chimat kar soye rehna, aap ka pyaar se mere baalon mein haath pherna, aur aap ki woh sharmai hui aadhi khuli aankhon ka mujhe dekhte hue narmi se sula dena... main un lamhon ko har pal be-inteha miss karta hoon.',
      en:
        'Our Most Treasured Memory — That Full Day & Night Together: Meri Jaan, I still remember every heartbeat of that one full day and night we spent side by side in one room—our long warm hugs, gentle affectionate kisses, falling asleep curled tight in each other’s arms, your fingers softly running through my hair, and your shy, half-closed eyes looking at me with so much love while lulling me gently to sleep. I miss every second of it.',
      ur:
        'سب سے حسین لمحہ — وہ ایک دن اور ایک رات ایک ساتھ: میری جان، مجھے آج بھی وہ پورا ایک دن اور ایک رات بالکل تازہ یاد ہے جب ہم ایک کمرے میں ایک ساتھ تھے۔ وہ آپ کو پیار بھری جھپی ڈالنا، محبت بھرے بوسے، آپ سے لپٹ کر سوئے رہنا، آپ کا نرمی سے میرے بالوں میں ہاتھ پھیرنا، اور آپ کی شرمائی ہوئی نیم وا آنکھوں کا مجھ سے پیار سے دیکھ کر سلا دینا... میں ان لمحوں کو ہر پل بے حد یاد کرتا ہوں۔',
    },
    {
      roman:
        'Hamare Khaas Lamhe & Aap Ke Pyaare Nakhre: Chai ke do cups, aik hi dessert do spoons ke saath khana, fairy lights ki roshni mein lambi baatein, aur har tasveer mein aap ka haath thaamna—yeh meri zindagi ke sab se keemti lamhe hain. Aap ka "Theek hai" sun kar pyaar se manana, saamne wali seat par aap ka haq, aur kitchen ki shelf par ghadi rakhne ka wada sab dil se qubool hai.',
      en:
        'Our Moments & Cute Tantrums: Two cups of chai, one dessert shared with two spoons, endless talks beneath fairy lights, and holding your hand in every photograph—these are my life’s sweetest treasures. Turning your cute "Theek hai" into a smile, reserving the front seat forever, and apologizing first after every silly fight is my joyful promise.',
      ur:
        'ہمارے خاص لمحے اور آپ کے پیارے نخرے: چائے کے دو کپ، ایک ہی میٹھا دو چمچوں کے ساتھ کھانا، فیری لائٹس کی روشنی میں لمبی باتیں اور ہر تصویر میں ہاتھ تھامنا میری زندگی کا قیمتی سرمایہ ہیں۔ آپ کے ’’ٹھیک ہے‘‘ کے پیچھے چھپا پیار سمجھنا اور سامنے والی سیٹ ہمیشہ آپ کے نام رکھنا مجھے دل سے قبول ہے۔',
    },
    {
      roman:
        'Hamara Mustaqbil & Duaein: Aap ke saath apna chhota sa ghar basana, kitchen ki shelf par apni ghadi rakhna, hamari pyaari si beti Mehroon Nisa ka khwab, aur pahadon ke gumnaam gaon se samundar kinare aur Makkah o Madina tak ka safar—yeh sab meri har namaz ki dua hai. 8 January Salgirah Mubarak Meri Jaan Canim. Hamesha aap ka, sirf aap ka — Mohtaram.',
      en:
        'Our Future & Prayers: Building our cozy little home together, keeping my watch on our kitchen shelf, praying for our sweet daughter Mehroon Nisa, and walking together from misty mountain villages to ocean shores and Makkah & Madinah—every single dream lives in my daily prayers. Happy 8 January Birthday, Meri Jaan Canim. Forever yours — Mohtaram.',
      ur:
        'ہمارا مستقبل اور دعائیں: آپ کے ساتھ اپنا چھوٹا سا گھر بسانا، کچن کی شیلف پر گھڑی رکھنا، ہماری پیاری بیٹی مہرون نساء کا خواب، اور پہاڑوں سے سمندر کنارے اور مکہ و مدینہ تک کا سفر—یہ سب میری ہر دعا کا حصہ ہیں۔ ۸ جنوری سالگرہ مبارک میری جان کینم۔ ہمیشہ آپ کا، صرف آپ کا — محترم۔',
    },
  ],
  jan8MeriJaanLetterParagraphs: [
    {
      roman:
        'Meri Pyaari Canim (C-A-N-I-M) — 8 January Salgirah Mubarak! Aap Meri Jaan, Meri Sarkar, Mera Pyaar, Meri Jaan-e-Man, Mera Jaan-e-Jigar, Mera Jahan, Mera Sab Kuch, Meri Bandari, Meri Shararti Gudiya aur Mera Chhotu Don hain. Aaj ka din woh roshan din hai jab Allah Pak ne meri duniya ki sab se khoobsurat rehmat ko bheja.',
      en:
        'My Dearest Canim (C-A-N-I-M) — Happy 8 January Birthday! You are my Meri Jaan, Meri Sarkar, Mera Pyaar, Meri Jaan-e-Man, Mera Jaan-e-Jigar, Mera Jahan, Mera Sab Kuch, Meri Bandari, Meri Shararti Gudiya, and Mera Chhotu Don. Today marks the radiant day the brightest blessing of my life was born.',
      ur:
        'میری پیاری کینم (C-A-N-I-M) — ۸ جنوری سالگرہ مبارک! آپ میری جان، میری سرکار، میرا پیار، میری جانِ من، میرا جانِ جگر، میرا جہان، میرا سب کچھ، میری بندری، میری شرارتی گڑیا اور میرا چھوٹو ڈون ہیں۔ آج کا دن میری زندگی کی سب سے خوبصورت نعمت کا دن ہے۔',
    },
    {
      roman:
        'Woh Ek Din Aur Ek Raat Jo Hum Ne Saath Guzari: Aaj bhi jab aankhein band karta hoon toh woh poora din aur raat yaad aati hai—aap ka pyaar se gale lagna, mere baalon mein ungliyan pherna, aap se chimat kar sukoon se sona, aur aap ki woh sharmai hui aadhi khuli aankhein jo mohabbat se mujhe dekhti rehti thein. Aap ki har pasandida cheez—gulabi phool, imli aur sab brands ki chocolates, narm teddy bear, jhumke aur choodiyan—aaj sab aap ke kadmon mein haazir hain.',
      en:
        'That Unforgettable Day & Night Together: Whenever I close my eyes, I relive that whole day and night spent curled peacefully in your arms—warm hugs, tender forehead kisses, your fingers gently brushing my hair, and your shy, half-closed eyes watching over me with love as I fell asleep. Everything you adore—bouquets of pink roses, imli & all chocolates, soft teddies, pearl jhumkas, and bangles—blooms here for you.',
      ur:
        'وہ ایک دن اور ایک رات کا حسین ساتھ: آج بھی آنکھیں بند کروں تو وہ پورا دن اور رات یاد آتی ہے—آپ کا پیار سے گلے لگنا، میرے بالوں میں ہاتھ پھیرنا، آپ سے لپٹ کر سکون سے سونا، اور آپ کی شرمائی ہوئی نیم وا آنکھیں جو محبت سے مجھے دیکھتی رہتی تھیں۔ آج گلابی پھول، املی اور تمام چاکلیٹس، نرم ٹیڈی بیئر، جھمکے اور چوڑیاں سب آپ کے لیے حاضر ہیں۔',
    },
    {
      roman:
        'Dil ki gehraiyon se dua hai ke Allah Pak aap ka naya saal sukoon, sehat, hamesha ki muskurahat aur kamyabiyon se bhar de. InshaAllah hamara chhota sa ghar, kitchen ki shelf par ghadi, hamari beti Mehroon Nisa, aur Makkah o Madina ka muqaddas safar hum ek saath tay karenge. Hamesha aap ka — Mohtaram.',
      en:
        'From the depths of my heart, I pray your new year sparkles with serenity, health, constant smiles, and answered prayers. InshaAllah we will walk hand in hand into our cozy little home, raise our dream daughter Mehroon Nisa, and journey together to Makkah & Madinah. Forever yours — Mohtaram.',
      ur:
        'دل کی گہرائیوں سے دعا ہے کہ اللہ پاک آپ کا نیا سال سکون، صحت، دائمی مسکراہٹ اور کامیابیوں سے بھر دے۔ ان شاء اللہ ہم اپنا چھوٹا سا گھر، کچن کی شیلف پر گھڑی، اپنی بیٹی مہرون نساء اور مکہ و مدینہ کا مقدس سفر ساتھ طے کریں گے۔ ہمیشہ آپ کا — محترم۔',
    },
  ],
  birthdayWishesParagraphs: [
    {
      roman:
        'Happy 8 January Birthday Meri Pyaari Canim (C-A-N-I-M)! Mera Chhotu Don, Meri Sarkar aur Meri Shararti Gudiya—aap ki muskurahat mere liye poore jahan ki sab se badi khushi hai.',
      en:
        'Happy 8 January Birthday, My Dearest Canim (C-A-N-I-M)! Mera Chhotu Don, Meri Sarkar & Meri Shararti Gudiya—your smile is the brightest joy in my entire world.',
      ur:
        'سالگرہ مبارک میری پیاری کینم (C-A-N-I-M)! میرا چھوٹو ڈون، میری سرکار اور میری شرارتی گڑیا—آپ کی مسکراہٹ میرے پورے جہان کی سب سے بڑی خوشی ہے۔',
    },
    {
      roman:
        'Dil ki gehraiyon se yehi dua hai ke Allah Pak aap ki zindagi ko 100 taaza gulabon jaisi khushboo, hamesha ki hansi, sehat, izzat, aur hamari pyaari beti Mehroon Nisa aur Makkah o Madina ke muqaddas safar jaisi har khushi ata farmaye. Ameen!',
      en:
        'I pray every day of your life blooms with the fragrance of 100 fresh roses, endless laughter, good health, respect, and every sacred dream we cherish—from our cozy home to Mehroon Nisa and Makkah & Madinah. Ameen!',
      ur:
        'دل کی گہرائیوں سے دعا ہے کہ اللہ پاک آپ کی زندگی کو ۱۰۰ تازہ گلابوں جیسی خوشبو، دائمی مسکراہٹ، صحت، عزت اور ہمارے ہر خوبصورت خواب—اپنے گھر، مہرون نساء اور مکہ و مدینہ کے مقدس سفر—سے بھر دے۔ آمین!',
    },
  ],
};

const STORAGE_KEY = 'canim_8jan_birthday_v5';

export function loadKeepsake(): KeepsakeData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<KeepsakeData>;
      return {
        ...DEFAULT_KEEPSAKE,
        language: parsed.language || DEFAULT_KEEPSAKE.language,
        theme: parsed.theme || DEFAULT_KEEPSAKE.theme,
        hugCount:
          typeof parsed.hugCount === 'number'
            ? parsed.hugCount
            : DEFAULT_KEEPSAKE.hugCount,
        miniGiftsCount:
          typeof parsed.miniGiftsCount === 'number'
            ? parsed.miniGiftsCount
            : DEFAULT_KEEPSAKE.miniGiftsCount,
        contractAgreed: Boolean(parsed.contractAgreed),
        candlesBlown: Boolean(parsed.candlesBlown),
        secretUnlocked: Boolean(parsed.secretUnlocked),
        jan8VaultLocked: false,
        lastWheelSpinDate:
          typeof parsed.lastWheelSpinDate === 'string'
            ? parsed.lastWheelSpinDate
            : '',
        lastWheelPrizeIndex:
          typeof parsed.lastWheelPrizeIndex === 'number'
            ? parsed.lastWheelPrizeIndex
            : null,
        activeTrackIndex:
          typeof parsed.activeTrackIndex === 'number'
            ? parsed.activeTrackIndex
            : 0,
        foundClues: Array.isArray(parsed.foundClues)
          ? parsed.foundClues.filter((c): c is string => typeof c === 'string')
          : [],
        gifts: DEFAULT_KEEPSAKE.gifts.map((g) => {
          const saved = parsed.gifts?.find((x) => x.id === g.id);
          return saved ? {...g, unwrapped: saved.unwrapped} : g;
        }),
        fights: DEFAULT_KEEPSAKE.fights.map((f) => {
          const saved = parsed.fights?.find((x) => x.id === f.id);
          return saved ? {...f, revealed: saved.revealed} : f;
        }),
        bucketList: DEFAULT_KEEPSAKE.bucketList.map((b) => {
          const saved = parsed.bucketList?.find((x) => x.id === b.id);
          return saved ? {...b, checked: saved.checked} : b;
        }),
        openWhenEnvelopes: DEFAULT_KEEPSAKE.openWhenEnvelopes.map((ow) => {
          const saved = parsed.openWhenEnvelopes?.find((x) => x.id === ow.id);
          return saved ? {...ow, opened: saved.opened} : ow;
        }),
      };
    }
  } catch {
    // Fallback cleanly
  }
  return DEFAULT_KEEPSAKE;
}

export function saveKeepsake(data: KeepsakeData): void {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        language: data.language,
        theme: data.theme,
        hugCount: data.hugCount,
        miniGiftsCount: data.miniGiftsCount,
        contractAgreed: data.contractAgreed,
        candlesBlown: data.candlesBlown,
        secretUnlocked: data.secretUnlocked,
        jan8VaultLocked: false,
        lastWheelSpinDate: data.lastWheelSpinDate,
        lastWheelPrizeIndex: data.lastWheelPrizeIndex,
        activeTrackIndex: data.activeTrackIndex,
        foundClues: data.foundClues,
        gifts: data.gifts.map((g) => ({id: g.id, unwrapped: g.unwrapped})),
        fights: data.fights.map((f) => ({id: f.id, revealed: f.revealed})),
        bucketList: data.bucketList.map((b) => ({
          id: b.id,
          checked: b.checked,
        })),
        openWhenEnvelopes: data.openWhenEnvelopes.map((ow) => ({
          id: ow.id,
          opened: ow.opened,
        })),
      })
    );
  } catch {
    // Ignore storage quota errors
  }
}
