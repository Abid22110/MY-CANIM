export type AppLang = 'roman' | 'en' | 'ur';
export type ThemeMood = 'romantic' | 'sad' | 'love' | 'pyaar' | 'aap_aur_main';
export type PageId =
  | 'home'
  | 'music'
  | 'kahani'
  | 'nakhre'
  | 'gifts'
  | 'open_when'
  | 'dreams'
  | 'birthday'
  | 'jan8_meri_jaan';

export const THEME_LABELS: Record<ThemeMood, Record<AppLang, string>> = {
  romantic: {roman: 'Romantic', en: 'Romantic', ur: 'رومانوی'},
  sad: {roman: 'Sad', en: 'Sad', ur: 'اداس'},
  love: {roman: 'Love', en: 'Love', ur: 'محبت'},
  pyaar: {roman: 'Pyaar', en: 'Pyaar', ur: 'پیار'},
  aap_aur_main: {
    roman: 'Aap & Main',
    en: 'You & Me',
    ur: 'آپ اور میں',
  },
};

export interface UIStrings {
  nav: {
    home: string;
    kahani: string;
    gifts: string;
    openWhen: string;
    dreams: string;
    musicCta: string;
    backHome: string;
    nextChapter: string;
  };
  lock: {
    kicker: string;
    title: string;
    subtitle: string;
    placeholder: string;
    unlockBtn: string;
    wrongError: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    sendHugBtn: string;
    hugToast: string;
    hugsSentLabel: string;
    musicOn: string;
    musicOff: string;
    sinceLabel: string;
    years: string;
    days: string;
    hours: string;
    minSec: string;
    totalDaysSuffix: string;
    themeLabel: string;
    chaptersHeading: string;
    chaptersSubtitle: string;
    openPageBtn: string;
  };
  dec31Global: {
    kicker: string;
    title: string;
    subtitle: string;
    unlockNote: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
  };
  countdowns: {
    dec31Kicker: string;
    dec31Title: string;
    dec31LockedDesc: string;
    dec31UnlockedDesc: string;
    jan8Kicker: string;
    jan8Title: string;
    jan8Desc: string;
    cluesProgress: string;
    jan8UnlockedTitle: string;
    jan8UnlockedMsg: string;
  };
  music: {
    kicker: string;
    title: string;
    subtitle: string;
    tracks: string[];
  };
  kahani: {
    kicker: string;
    title: string;
    subtitle: string;
    tapToFlip: string;
    tapToReturn: string;
  };
  nakhre: {
    kicker: string;
    title: string;
    subtitle: string;
    translatorTitle: string;
    translatorHint: string;
    theekHaiBtn: string;
    contractTitle: string;
    contractSubtitle: string;
    agreeBtn: string;
    agreedText: string;
    awardsTitle: string;
  };
  gifts: {
    kicker: string;
    title: string;
    subtitle: string;
    unwrapBtn: string;
    unwrappedBadge: string;
    squeezeTeddy: string;
    teddySqueezed: string;
    roseFirstKicker: string;
    roseFirstTitle: string;
    roseFirstSubtitle: string;
    acceptRoseBtn: string;
  };
  garden: {
    kicker: string;
    title: string;
    subtitle: string;
    pickedLabel: string;
    promptHint: string;
    chapterPrefix: string;
    clueFoundBadge: string;
  };
  openWhen: {
    kicker: string;
    title: string;
    subtitle: string;
    openEnvelopeBtn: string;
    openedLabel: string;
    wheelKicker: string;
    wheelTitle: string;
    wheelSubtitle: string;
    spinBtn: string;
    spinningText: string;
    spunTodayBtn: string;
    alreadySpunMsg: string;
    comeTomorrowMsg: string;
    exploreDreamsBtn: string;
    blessingsKicker: string;
    blessingsTitle: string;
    blessingsSubtitle: string;
  };
  fights: {
    kicker: string;
    title: string;
    subtitle: string;
    revealBtn: string;
    hideBtn: string;
    fightLabel: string;
    makeupLabel: string;
  };
  secret: {
    kicker: string;
    title: string;
    subtitle: string;
    placeholder: string;
    unlockBtn: string;
    hint: string;
    wrongCode: string;
    unlockedLabel: string;
  };
  khwab: {
    kicker: string;
    title: string;
    subtitle: string;
    homeTitle: string;
    homeDesc: string;
    daughterTitle: string;
    daughterName: string;
    daughterDesc: string;
    bucketTitle: string;
    bucketProgress: string;
    signsTitle: string;
    signsSubtitle: string;
  };
  jan8Vault: {
    kicker: string;
    title: string;
    subtitle: string;
    letterHeading: string;
    giftsTitle: string;
    hugCta: string;
  };
  birthday: {
    kicker: string;
    title: string;
    subtitle: string;
    lockedBannerTitle: string;
    lockedBannerDesc: string;
    blowBtn: string;
    relightBtn: string;
    candlesLit: string;
    candlesBlown: string;
    wishGrantedTitle: string;
    letterHeading: string;
  };
  footer: {
    madeFor: string;
  };
}

export const TRANSLATIONS: Record<AppLang, UIStrings> = {
  roman: {
    nav: {
      home: 'Home',
      kahani: 'Kahani',
      gifts: '100 Roses & Gifts',
      openWhen: 'Envelopes & Wheel',
      dreams: 'Khwab & 8 Jan',
      musicCta: '5 Songs',
      backHome: 'Home Par Wapas Jayein',
      nextChapter: 'Agla Safha Kholein',
    },
    lock: {
      kicker: 'Canim (C-A-N-I-M) · 8 January Birthday',
      title: 'Meri Pyaari Canim Ki Duniya Kholein',
      subtitle: 'Andar aane ke liye hamara secret password likhen, jahan ek pyari jhappi, 100 asli gulab, aap ke sab tohfe aur 8 January ka chhupa gift intezaar kar raha hai.',
      placeholder: 'Secret password likhen...',
      unlockBtn: 'Kholain Aur Jhappi Lein',
      wrongError: 'Password ghalat hai, dobara koshish karein.',
    },
    hero: {
      kicker: 'Sirf Canim (C-A-N-I-M) Ke Liye — 8 January Birthday',
      title: 'Happy Birthday Meri Jaan Canim — 8 January',
      subtitle:
        'Meri Sarkar, Meri Jaan-e-Man, Mera Jaan-e-Jigar, Mera Jahan, Mera Sab Kuch, Meri Bandari, Meri Shararti Gudiya, Mera Chhotu Don—yeh poori duniya, iske 100 gulab aur hamare woh ek din-ek raat ki har yaad sirf aap ke naam hai.',
      sendHugBtn: 'Ek Pyari Jhappi Lein',
      hugToast: 'Sukoon bhari jhappi mil gayi!',
      hugsSentLabel: 'Ab tak di gayi jhappiyan',
      musicOn: 'Instrumental Band Karein',
      musicOff: 'Romantic Tune Chalayein',
      sinceLabel: 'Har Pal Saath Guzara Hua Waqt',
      years: 'Saal',
      days: 'Din',
      hours: 'Ghante',
      minSec: 'Minute aur Second',
      totalDaysSuffix: 'din ek saath',
      themeLabel: 'Mood Theme',
      chaptersHeading: 'Meri Jaan Canim Ke Liye Har Khushi',
      chaptersSubtitle: 'Har safha sirf aap ki 8 January salgirah aur hamari yaadon ke liye sajaya gaya hai!',
      openPageBtn: 'Safha Kholein',
    },
    dec31Global: {
      kicker: 'Canim (C-A-N-I-M) · 8 January Birthday Lock',
      title: 'Happy Birthday Meri Jaan Canim — 8 January',
      subtitle:
        'Phoolon se mehakati yeh poori romantic website sirf 8 January ko aap ki salgirah par khulegi! Abhi intezaar ke har pal ke saath gulaabon ki khushboo mehsoos karein.',
      unlockNote: 'Yeh website 8 January 00:00 par khud ba khud khulegi (Neeche Creator Key sirf preview ke liye hai)',
      days: 'Din',
      hours: 'Ghante',
      minutes: 'Minutes',
      seconds: 'Seconds',
    },
    countdowns: {
      dec31Kicker: '8 January · Salgirah Ka Intezaar',
      dec31Title: '8 January — Canim Birthday Countdown',
      dec31LockedDesc:
        'Aap ki 8 January salgirah aur iska khaas Birthday Cake hamesha aap ke liye khula hai—jab chahein candles blow karein!',
      dec31UnlockedDesc: '8 January AA GAYA — Happy Birthday Meri Jaan Canim!',
      jan8Kicker: '8 January Meri Jaan Birthday Quest',
      jan8Title: '8 January Ka Chhupa Hua Gift Dhoondhein',
      jan8Desc:
        'Is poori website (100 gulaabon, Polaroids, Envelopes, Spin Wheel aur Secret Code) mein 5 chhupe hue clues dhoondh kar apna special gift paayein.',
      cluesProgress: 'Chhupe Clues Mile',
      jan8UnlockedTitle: 'Mubarak Meri Jaan! 8 January Ka Chhupa Tohfa Khul Gaya',
      jan8UnlockedMsg:
        'Meri pyaari Canim (C-A-N-I-M), Mera Chhotu Don aur Meri Sarkar—aap ne sab 5 clues dhoond liye! Aap meri zindagi ki sab se khoobsurat rehmat, hamesha ki muskurahat aur har dua ka hissa hain. Happy Birthday Meri Jaan!',
    },
    music: {
      kicker: 'Background Sangeet · 5 Special Songs',
      title: 'Satinder Sartaaj Aur Hamare 5 Pasandida Gaane',
      subtitle: 'Kisi bhi gaane par click karein aur yahin page par sunein.',
      tracks: [
        'Gaana 01: Satinder Sartaaj Special',
        'Gaana 02: Romantic Playlist Mix',
        'Gaana 03: Dil Ki Awaaz Special',
        'Gaana 04: Mohabbat Bhara Sangeet',
        'Gaana 05: Sham Ka Sukoon Special',
      ],
    },
    kahani: {
      kicker: 'Baab 01 · Interactive Polaroid Gallery',
      title: 'Hamari Kahani aur Khaas Lamhe',
      subtitle: 'Har Polaroid par click karein—card palat kar us lamhe ki likhi hui yaad aur chhupa clue dikhayega.',
      tapToFlip: 'Yaad padhne ke liye click karein',
      tapToReturn: 'Tasveer dekhne ke liye paltein',
    },
    nakhre: {
      kicker: 'Baab 02 · Nakhron Ki Subscription & Pyaara Muaahida',
      title: 'Nakhra Translator, Mazahiya Muaahida & Khas Awards',
      subtitle: 'Aap ke pyaare nakhre aur unhe manane ka hamara hamesha wala digital waada.',
      translatorTitle: 'Nakhra Translator',
      translatorHint: 'Button par click karein aur dekhein "Theek hai" ka asal matlab kya hota hai:',
      theekHaiBtn: 'Theek hai',
      contractTitle: 'Hamara Pyaara Digital Muaahida',
      contractSubtitle: 'Is muaahide ki har shart hamesha ke liye qubool hai:',
      agreeBtn: 'I Agree Forever ❤️',
      agreedText: 'Qubool Hai — Mohtaram × Canim Sealed Forever',
      awardsTitle: 'Khaas Digital Awards',
    },
    gifts: {
      kicker: 'Baab 03 · Phoolon Ke Saath Khulne Wale Tohfe',
      title: 'Pehle Ek Phool Aap Ke Liye — Phir Aap Ke Pyare Tohfe',
      subtitle: 'Jab bhi koi tohfa kholain, pehle aap ko pyaar se ek taaza gulaab pesh hoga aur phir woh tohfa samne khulega.',
      unwrapBtn: 'Tohfa Kholein',
      unwrappedBadge: 'Pyar Se Khola Gaya',
      squeezeTeddy: 'Teddy Ko Hug Karein',
      teddySqueezed: 'Teddy ne aap ko wapas jhappi di!',
      roseFirstKicker: 'Pehle Phool, Phir Tohfa',
      roseFirstTitle: 'Yeh Taaza Gulaab Aap Ke Liye Hai',
      roseFirstSubtitle: 'Jaise koi pyaar se aap ko phool pesh kare aur phir muskurate hue tohfa thamaaye...',
      acceptRoseBtn: 'Phool Qubool Karein Aur Tohfa Kholein',
    },
    garden: {
      kicker: 'Baab 04 · Poore 100 Asli Gulaab Photos Aur 100 Naye Messages',
      title: '100 Khoobsurat Gulaab — Har Phool Ke Saath Ek Naya Paigham',
      subtitle: 'Har ek gulaab ki photo par click karein aur uska bilkul alag message padhein! Bed 02 ke Rose #031 mein 8 January ka ek clue chhupa hai.',
      pickedLabel: 'Aap ne khole',
      promptHint: 'Kisi bhi rose photo par click karke uska naya message padhein',
      chapterPrefix: 'Gulistan',
      clueFoundBadge: '8 January Clue Mil Gaya!',
    },
    openWhen: {
      kicker: 'Baab 05 · Open When Lifafe, Daily Spin Wheel & 21 Duaein',
      title: 'Jab Dil Chahe Kholein — Lifafe, Rozana 1 Spin & 21 Khushiyan',
      subtitle: 'Sab 6 lifafe kholein aur din mein 1 baar apna Spin Wheel ghumayein—jo tohfa nikle woh aaj aap ka!',
      openEnvelopeBtn: 'Lifafa Kholein',
      openedLabel: 'Khola Gaya',
      wheelKicker: 'Chai & Nakhra Rozana Faisla Wheel',
      wheelTitle: 'Din Mein Sirf Ek Baar Wheel Ghumayein',
      wheelSubtitle: 'Aaj ka special gift jeetne ke liye Spin dabayein—agla spin kal khulega!',
      spinBtn: 'Aaj Ka Wheel Ghumayein',
      spinningText: 'Ghoom raha hai...',
      spunTodayBtn: 'Aaj Ka Spin Ho Gaya',
      alreadySpunMsg: 'Aaj ka yeh pyara surprise aap ke naam ho gaya!',
      comeTomorrowMsg: 'Roz sirf 1 baar wheel ghoomta hai—agla surprise lene kal wapas aaiyega.',
      exploreDreamsBtn: 'Ab Khwab & 8 January Kholein',
      blessingsKicker: '21 Phool & Pyaar Bhare Lifafe · Canim Special',
      blessingsTitle: '21 Pyaari Baatein Aur Chhote Chhote Tohfe',
      blessingsSubtitle: 'Har ek card khol kar padhein—har baat ke saath aap ke liye ek pyaara phool aur tohfa.',
    },
    fights: {
      kicker: 'Baab 06 · Chhoti Nok-Jhok Aur Pyaar',
      title: 'Hamari Ladaiyan Jin Ke Baad Pyaar Aur Gehra Hota Hai',
      subtitle: 'Har chhoti narazgi ke peeche ek muskurahat aur ek tight jhappi chhupi hoti hai.',
      revealBtn: 'Sulha Aur Pyaar Dekhein',
      hideBtn: 'Wapas Paltein',
      fightLabel: 'Chhoti Ladai',
      makeupLabel: 'Baad Wala Pyaar',
    },
    secret: {
      kicker: 'Baab 07 · Secret Code & Mohtaram Ka Khat',
      title: 'Unlock My Heart — Enter Secret Code',
      subtitle: 'Paheli bujhein aur 13-21-8-20-1-18-1-13 ya MUHTARAM likh kar Mohtaram wala khas khat aur clue kholein.',
      placeholder: 'Secret code likhen...',
      unlockBtn: 'Dil Ka Khat Kholein',
      hint: 'Paheli: A=1, B=2 ... 13-21-8-20-1-18-1-13 (ya MUHTARAM)',
      wrongCode: 'Code sahi nahi hai, paheli dobara dekhein!',
      unlockedLabel: 'Raaz Khul Gaya — Mohtaram Ka Khat',
    },
    khwab: {
      kicker: 'Baab 08 · Hamare 25 Khwab & Canim Ki 25 Nishaniyan',
      title: 'Hamare Khwab, Nishaniyan aur 8 January Safar',
      subtitle: 'Woh chhota sa ghar, kitchen ki shelf par ghadi, Mehroon Nisa, aur aap ki sab pyari nishaniyan aur khwab.',
      homeTitle: 'Apna Chhota Sa Ghar',
      homeDesc: 'Deewar par "Together Forever" ke sketches aur kitchen ki shelf par apni ghadi rakhna—har subah ek saath shuru ho.',
      daughterTitle: 'Hamari Pyaari Si Beti Ka Khwab',
      daughterName: 'Mehroon Nisa',
      daughterDesc: 'Hamari duaaon ka sab se pyara hissa—hamare ghar ki roshni aur hamari mohabbat ki sab se khoobsurat nishani.',
      bucketTitle: '25 Khwab Aur Zindagi Ke Safar',
      bucketProgress: 'khwab muntakhib kiye gaye',
      signsTitle: 'Canim Ki 25 Pyaari Nishaniyan Aur Aadatien',
      signsSubtitle: 'Aap ki har chhoti aadat, pasandida cheez aur pyaari nishani jo hamesha dil mein basi hai:',
    },
    jan8Vault: {
      kicker: '8 January Special · Sirf Meri Jaan Ke Liye',
      title: 'Happy Birthday Meri Jaan — 8 January Special Page',
      subtitle: 'Yeh safha khaas tor par sirf aap ki 8 January wali salgirah ke liye sajaya gaya hai—taaza phoolon, imli chocolate, pink rang aur dil se nikli duaaon ke saath.',
      letterHeading: 'Mohtaram Ki Taraf Se Meri Jaan Ke Liye Khaas Khat',
      giftsTitle: 'Meri Jaan Ki Sab Pasandida Cheezein',
      hugCta: 'Salgirah Ki Pyaari Jhappi Lein',
    },
    birthday: {
      kicker: 'Grand Finale · 8 January Birthday Cake',
      title: 'Happy Birthday Canim — 8 January Wishes & Duaein',
      subtitle: 'Apni 8 January salgirah ki mombattiyan bujhayein aur confetti aur phoolon ke saath dil ki duaein padhein.',
      lockedBannerTitle: '8 January — Happy Birthday Canim',
      lockedBannerDesc: 'Yeh khaas 8 January Birthday Cake sirf Meri Jaan Canim ke liye hai.',
      blowBtn: 'Birthday Candles Bujhayein (Tap / Blow)',
      relightBtn: 'Dobara Candles Jalayein',
      candlesLit: 'Candles aap ki pyari wish ka intezaar kar rahi hain',
      candlesBlown: '8 January Mubarak Meri Jaan Canim! Har dua qubool ho!',
      wishGrantedTitle: '8 January Salgirah Ki Duaein — Meri Jaan Ke Naam',
      letterHeading: 'Dil Se Nikli Duaein Aur Love Letter',
    },
    footer: {
      madeFor: 'Sirf Meri Pyaari Canim (C-A-N-I-M) · 8 January Birthday Keepsake',
    },
  },
  en: {
    nav: {
      home: 'Home',
      kahani: 'Story & Fights',
      gifts: '100 Roses & Gifts',
      openWhen: 'Envelopes & Wheel',
      dreams: 'Dreams & 8 Jan',
      musicCta: '5 Songs',
      backHome: 'Back to Home',
      nextChapter: 'Next Chapter',
    },
    lock: {
      kicker: 'Canim (C-A-N-I-M) · 8 January Birthday',
      title: 'Unlock Meri Jaan Canim’s World',
      subtitle: 'Enter our secret passcode to step inside—where a warm hug, 100 real rose photos, all your favorite treats, and your 8 January birthday surprise await.',
      placeholder: 'Enter secret passcode...',
      unlockBtn: 'Unlock & Receive a Hug',
      wrongError: 'That passcode is incorrect. Please try again.',
    },
    hero: {
      kicker: 'Dedicated Solely to Canim (C-A-N-I-M) · 8 January',
      title: 'Happy Birthday Meri Jaan Canim — 8 January',
      subtitle:
        'Meri Sarkar, Meri Jaan-e-Man, Mera Jaan-e-Jigar, Mera Jahan, Mera Sab Kuch, Meri Bandari, Meri Shararti Gudiya, Mera Chhotu Don—every rose, memory, and unforgettable day & night we spent together lives right here for you.',
      sendHugBtn: 'Receive a Warm Hug',
      hugToast: 'Warmest hug delivered!',
      hugsSentLabel: 'Warm hugs shared',
      musicOn: 'Pause Instrumental',
      musicOff: 'Play Soft Tune',
      sinceLabel: 'Every Second Counting Together',
      years: 'Years',
      days: 'Days',
      hours: 'Hours',
      minSec: 'Minutes & Seconds',
      totalDaysSuffix: 'days together',
      themeLabel: 'Mood Theme',
      chaptersHeading: 'Every Chapter Dedicated to Canim',
      chaptersSubtitle: 'Crafted solely for your 8 January birthday—explore every page and find your 5 hidden clues!',
      openPageBtn: 'Open Page',
    },
    dec31Global: {
      kicker: 'Canim (C-A-N-I-M) · 8 January Birthday Gate',
      title: 'Meri Jaan Canim — Opening on 8 January',
      subtitle:
        'This entire flower-filled birthday sanctuary is sealed until 8 January midnight—blooming just for you, Meri Sarkar, Meri Bandari, Mera Chhotu Don.',
      unlockNote: 'Unlocks automatically at 8 January 00:00 (Creator Key below is for preview only)',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
    },
    countdowns: {
      dec31Kicker: '8 January · Birthday Countdown',
      dec31Title: 'Countdown to 8 January — Canim’s Birthday',
      dec31LockedDesc:
        'Your 8 January Birthday Cake and wishes are open anytime—tap to celebrate whenever your heart desires!',
      dec31UnlockedDesc: '8 January Celebration — Happy Birthday Meri Jaan Canim!',
      jan8Kicker: '8 January Hidden Birthday Gift Quest',
      jan8Title: 'Find Your Hidden 8 January Birthday Gift',
      jan8Desc:
        'Discover all 5 hidden clues tucked inside the 100 rose photos, Polaroids, Envelopes, Spin Wheel, and Secret Code!',
      cluesProgress: 'Clues Discovered',
      jan8UnlockedTitle: 'Unlocked! Your Hidden 8 January Birthday Gift',
      jan8UnlockedMsg:
        'My dearest Canim (C-A-N-I-M), Mera Chhotu Don & Meri Sarkar—you found every single clue! You are the greatest blessing of my life, my peace, and every prayer of my heart. Happy Birthday Meri Jaan!',
    },
    music: {
      kicker: 'Background Music · 5 Special Songs',
      title: 'Satinder Sartaaj & Our 5 Favorite Love Songs',
      subtitle: 'Choose any track below to listen right inside this page.',
      tracks: [
        'Track 01: Satinder Sartaaj Special',
        'Track 02: Romantic Playlist Mix',
        'Track 03: Heartfelt Melody',
        'Track 04: Evening Love Song',
        'Track 05: Quiet Dusk Tune',
      ],
    },
    kahani: {
      kicker: 'Chapter 01 · Interactive Polaroid Gallery',
      title: 'Hamari Kahani aur Khaas Lamhe',
      subtitle: 'Click any Polaroid card to flip it over and uncover memories (and a hidden 8 January clue!).',
      tapToFlip: 'Tap to flip & read memory',
      tapToReturn: 'Tap to see photo',
    },
    nakhre: {
      kicker: 'Chapter 02 · Tantrums & Sweet Agreement',
      title: 'Nakhra Translator, Our Agreement & Special Awards',
      subtitle: 'Every cute mood translated with love, plus our official lifetime contract.',
      translatorTitle: 'Nakhra Translator',
      translatorHint: 'Tap "Theek hai" to reveal what it actually means:',
      theekHaiBtn: 'Theek hai',
      contractTitle: 'Our Playful Digital Agreement',
      contractSubtitle: 'Every clause below is willingly accepted forever:',
      agreeBtn: 'I Agree Forever ❤️',
      agreedText: 'Officially Sealed — Mohtaram × Canim Forever',
      awardsTitle: 'Special Awards',
    },
    gifts: {
      kicker: 'Chapter 03 · Rose-Offered Gifts',
      title: 'First a Fresh Rose for You — Then Your Gift Opens',
      subtitle: 'Each gift starts by offering you a blooming rose with grace before unwrapping your favorite surprises.',
      unwrapBtn: 'Unwrap Gift',
      unwrappedBadge: 'Unwrapped with Love',
      squeezeTeddy: 'Hug the Teddy',
      teddySqueezed: 'Teddy hugged you right back!',
      roseFirstKicker: 'First a Rose, Then a Gift',
      roseFirstTitle: 'This Fresh Rose Is Offered to You',
      roseFirstSubtitle: 'Handed gently with love before revealing what is tucked inside...',
      acceptRoseBtn: 'Accept Rose & Open Gift',
    },
    garden: {
      kicker: 'Chapter 04 · 100 Real Rose Photos & 100 Unique Messages',
      title: '100 Roses — Tap Any Photo to Read Its Own Unique Message',
      subtitle: 'Every single one of these 100 rose photographs carries a completely unique message written for you. Check Rose #031 in Bed 02 for an 8 January clue!',
      pickedLabel: 'Roses opened',
      promptHint: 'Tap any rose photograph below to open its unique message',
      chapterPrefix: 'Bed',
      clueFoundBadge: '8 January Clue Found!',
    },
    openWhen: {
      kicker: 'Chapter 05 · Open When Envelopes, Daily Wheel & 21 Blessings',
      title: 'Open When Envelopes, Once-a-Day Wheel & 21 Notes',
      subtitle: 'Unseal all 6 envelopes and spin our decision wheel once each day—whatever gift it lands on is yours today!',
      openEnvelopeBtn: 'Open Envelope',
      openedLabel: 'Opened',
      wheelKicker: 'Chai & Nakhra Daily Wheel',
      wheelTitle: 'Spin Once Per Day for Today’s Gift',
      wheelSubtitle: 'Give the wheel one spin today to claim today’s treat, then come back tomorrow!',
      spinBtn: 'Spin Today’s Wheel',
      spinningText: 'Spinning...',
      spunTodayBtn: 'Claimed Today',
      alreadySpunMsg: 'Today’s treat is officially yours!',
      comeTomorrowMsg: 'One spin per day—return tomorrow to spin for your next surprise.',
      exploreDreamsBtn: 'Explore Dreams & 8 January',
      blessingsKicker: '21 Blossoms & Sealed Notes · Canim Special',
      blessingsTitle: '21 Sweet Notes & Little Surprises',
      blessingsSubtitle: 'Tap each card to reveal a fresh blossom note kept solely for Canim.',
    },
    fights: {
      kicker: 'Chapter 06 · Cute Fights & Sweeter Love',
      title: 'Little Arguments That Always End in Tighter Hugs',
      subtitle: 'Tap any card to flip from playful bickering to the sweet makeup.',
      revealBtn: 'See the Sweet Ending',
      hideBtn: 'Flip Back',
      fightLabel: 'Playful Fight',
      makeupLabel: 'Love Afterwards',
    },
    secret: {
      kicker: 'Chapter 07 · Secret Code & Mohtaram’s Letter',
      title: 'Unlock My Heart — Enter Secret Code',
      subtitle: 'Solve the cipher 13-21-8-20-1-18-1-13 or type MUHTARAM to unlock Mohtaram’s keepsake letter and clue.',
      placeholder: 'Enter secret code...',
      unlockBtn: 'Unlock Hidden Letter',
      hint: 'Hint: 13-21-8-20-1-18-1-13 (or MUHTARAM)',
      wrongCode: 'Not quite right—decode the numbers!',
      unlockedLabel: 'Unlocked — Mohtaram’s Keepsake Letter',
    },
    khwab: {
      kicker: 'Chapter 08 · 25 Dreams & 25 Cherished Signs',
      title: 'Our Dreams, Signs & 8 January Vision Board',
      subtitle: 'Our cozy home, the watch on the kitchen shelf, Mehroon Nisa, and 25 cherished dreams and signs about you.',
      homeTitle: 'Our Cozy Little Home',
      homeDesc: '"Together Forever" sketches on the wall and a watch resting on the kitchen shelf—every morning starting beside you.',
      daughterTitle: 'Dream of Our Sweet Daughter',
      daughterName: 'Mehroon Nisa',
      daughterDesc: 'The dearest prayer of our hearts—the light of our little home and the sweetest chapter waiting ahead.',
      bucketTitle: '25 Shared Dreams & Promises',
      bucketProgress: 'dreams checked',
      signsTitle: '25 Cherished Signs & Little Things About Canim',
      signsSubtitle: 'Every beloved habit, favorite treat, and little sign etched forever in my heart:',
    },
    jan8Vault: {
      kicker: '8 January Special · Exclusively For Meri Jaan',
      title: 'Happy Birthday Meri Jaan — 8 January Celebration',
      subtitle: 'This private sanctuary is crafted solely for your 8 January birthday—overflowing with roses, imli chocolate, blush pink treasures, and heartfelt prayers.',
      letterHeading: 'Mohtaram’s Birthday Letter for Meri Jaan',
      giftsTitle: 'Everything Meri Jaan Loves Most',
      hugCta: 'Receive Your Birthday Hug',
    },
    birthday: {
      kicker: 'Grand Finale · 8 January Birthday Cake',
      title: 'Happy Birthday Canim — 8 January Wishes & Prayers',
      subtitle: 'Tap to blow out all 21 glowing candles for a shower of pink roses and stars.',
      lockedBannerTitle: '8 January — Happy Birthday Canim',
      lockedBannerDesc: 'This special 8 January Birthday Finale belongs solely to Meri Jaan Canim.',
      blowBtn: 'Blow Out the Birthday Candles',
      relightBtn: 'Relight Candles',
      candlesLit: '21 candles glowing softly for Canim',
      candlesBlown: 'Happy 8 January Birthday Meri Jaan Canim! May every prayer bloom.',
      wishGrantedTitle: '8 January Birthday Wishes — For Canim',
      letterHeading: 'Birthday Letter & Heartfelt Prayers',
    },
    footer: {
      madeFor: 'Dedicated Solely to Canim (C-A-N-I-M) · 8 January Birthday Keepsake',
    },
  },
  ur: {
    nav: {
      home: 'مرکزی صفحہ',
      kahani: 'کہانی اور نوک جھونک',
      gifts: '۱۰۰ گلاب اور تحفے',
      openWhen: 'لفافے اور وہیل',
      dreams: 'خواب اور ۸ جنوری',
      musicCta: '۵ گانے',
      backHome: 'مرکزی صفحے پر جائیں',
      nextChapter: 'اگلا صفحہ کھولیں',
    },
    lock: {
      kicker: 'کینم (C-A-N-I-M) · ۸ جنوری سالگرہ',
      title: 'میری پیاری کینم کی دنیا کھولیں',
      subtitle: 'اندر آنے کے لیے خفیہ پاسورڈ لکھیں، جہاں ۱۰۰ گلابوں کی تصاویر، پیاری جھپی اور ۸ جنوری کا خاص تحفہ منتظر ہے۔',
      placeholder: 'خفیہ پاسورڈ لکھیں...',
      unlockBtn: 'کھولیں اور جھپی لیں',
      wrongError: 'پاسورڈ درست نہیں، دوبارہ کوشش کریں۔',
    },
    hero: {
      kicker: 'صرف کینم (C-A-N-I-M) کے لیے · ۸ جنوری سالگرہ',
      title: 'سالگرہ مبارک میری پیاری کینم — ۸ جنوری',
      subtitle:
        'میری جان، میری سرکار، میرا پیار، میری جانِ من، میرا جانِ جگر، میرا جہان، میرا سب کچھ، میری بندری، میری شرارتی گڑیا، میرا چھوٹو ڈون—یہ پوری ویب سائٹ، اس کے ۱۰۰ گلاب اور ہمارے ایک ساتھ گزارے دن رات کی ہر یاد صرف آپ کے نام ہے۔',
      sendHugBtn: 'ایک پیاری جھپی لیں',
      hugToast: 'سکون بھری جھپی مل گئی!',
      hugsSentLabel: 'اب تک کی پیاری جھپیاں',
      musicOn: 'ساز بند کریں',
      musicOff: 'میٹھا ساز چلائیں',
      sinceLabel: 'ساتھ گزارا ہوا ہر لمحہ',
      years: 'سال',
      days: 'دن',
      hours: 'گھنٹے',
      minSec: 'منٹ اور سیکنڈ',
      totalDaysSuffix: 'دن ایک ساتھ',
      themeLabel: 'موڈ تھیم',
      chaptersHeading: 'میری جان کینم کے لیے ہر خوشی',
      chaptersSubtitle: 'ہر باب صرف آپ کی ۸ جنوری کی سالگرہ اور ہماری انمول یادوں کے لیے سجایا گیا ہے!',
      openPageBtn: 'صفحہ کھولیں',
    },
    dec31Global: {
      kicker: 'کینم (C-A-N-I-M) · ۸ جنوری سالگرہ',
      title: 'میری پیاری کینم — ۸ جنوری کو کھلے گی',
      subtitle:
        'گلابوں اور پھولوں سے مہکی ہوئی یہ پوری ویب سائٹ صرف ۸ جنوری کو آپ کی سالگرہ پر کھلے گی۔ ہر لمحہ آپ کے نام اور دعاؤں سے بھرا ہے۔',
      unlockNote: 'یہ ویب سائٹ ۸ جنوری رات ۱۲ بجے خود بخود کھل جائے گی',
      days: 'دن',
      hours: 'گھنٹے',
      minutes: 'منٹ',
      seconds: 'سیکنڈ',
    },
    countdowns: {
      dec31Kicker: '۸ جنوری · سالگرہ کا انتظار',
      dec31Title: '۸ جنوری — کینم کی سالگرہ کا کاؤنٹ ڈاؤن',
      dec31LockedDesc:
        'آپ کی ۸ جنوری سالگرہ کا کیک اور دعائیں اب ہر وقت کھلی ہیں—جب چاہیں موم بتیاں بجھائیں!',
      dec31UnlockedDesc: '۸ جنوری مبارک — میری پیاری کینم کو سالگرہ مبارک!',
      jan8Kicker: '۸ جنوری پوشیدہ سالگرہ تحفہ',
      jan8Title: '۸ جنوری کا پوشیدہ تحفہ تلاش کریں',
      jan8Desc:
        '۱۰۰ گلابوں، پولارائڈز، لفافوں، وہیل اور خفیہ کوڈ میں چھپے ۵ اشارے تلاش کرکے اپنا خاص تحفہ کھولیں۔',
      cluesProgress: 'ملنے والے اشارے',
      jan8UnlockedTitle: 'مبارک میری جان! ۸ جنوری کا پوشیدہ تحفہ کھل گیا',
      jan8UnlockedMsg:
        'میری پیاری کینم (C-A-N-I-M)، میرا چھوٹو ڈون اور میری سرکار—آپ نے تمام ۵ اشارے تلاش کر لیے! آپ میری زندگی کی سب سے خوبصورت نعمت اور ہر دعا کا حصہ ہیں۔ سالگرہ مبارک میری جان!',
    },
    music: {
      kicker: 'پس منظر موسیقی · ۵ خاص گانے',
      title: 'ستندر سرتاج اور ہمارے ۵ پسندیدہ گانے',
      subtitle: 'نیچے کسی بھی گانے پر کلک کرکے یہیں سنیں۔',
      tracks: [
        'گانا ۰۱: ستندر سرتاج خاص',
        'گانا ۰۲: رومانوی پلے لسٹ',
        'گانا ۰۳: دل کی آواز خاص',
        'گانا ۰۴: محبت بھرا گیت',
        'گانا ۰۵: شام کا سکون خاص',
      ],
    },
    kahani: {
      kicker: 'باب ۰۱ · پولارائڈ گیلری',
      title: 'ہماری کہانی اور خاص لمحے',
      subtitle: 'ہر تصویر پر کلک کریں—کارڈ پلٹ کر اس لمحے کی یاد اور ۸ جنوری کا ایک اشارہ دکھائے گا۔',
      tapToFlip: 'یاد پڑھنے کے لیے کلک کریں',
      tapToReturn: 'تصویر دیکھنے کے لیے پلٹیں',
    },
    nakhre: {
      kicker: 'باب ۰۲ · نخرے اور پیارا معاہدہ',
      title: 'نخرہ مترجم، ہمارا معاہدہ اور خاص ایوارڈز',
      subtitle: 'آپ کے پیارے نخرے اور انہیں منانے کا ہمارا ہمیشہ والا وعدہ۔',
      translatorTitle: 'نخرہ مترجم',
      translatorHint: 'بٹن دبائیں اور دیکھیں ’’ٹھیک ہے‘‘ کا اصل مطلب کیا ہوتا ہے:',
      theekHaiBtn: 'ٹھیک ہے',
      contractTitle: 'ہمارا پیارا ڈیجیٹل معاہدہ',
      contractSubtitle: 'اس معاہدے کی ہر شرط دل سے قبول ہے:',
      agreeBtn: 'I Agree Forever ❤️',
      agreedText: 'قبول ہے — محترم × جانم ہمیشہ کے لیے',
      awardsTitle: 'خاص ایوارڈز',
    },
    gifts: {
      kicker: 'باب ۰۳ · پھول کے ساتھ کھلنے والے تحفے',
      title: 'پہلے ایک تازہ گلاب آپ کے لیے — پھر آپ کا تحفہ',
      subtitle: 'جب بھی تحفہ کھولیں، پہلے پیار سے ایک تازہ گلاب پیش ہوگا اور پھر تحفہ کھلے گا۔',
      unwrapBtn: 'تحفہ کھولیں',
      unwrappedBadge: 'پیار سے کھولا گیا',
      squeezeTeddy: 'ٹیڈی کو گلے لگائیں',
      teddySqueezed: 'ٹیڈی نے آپ کو واپس جھپی دی!',
      roseFirstKicker: 'پہلے پھول، پھر تحفہ',
      roseFirstTitle: 'یہ تازہ گلاب آپ کے لیے پیش ہے',
      roseFirstSubtitle: 'جیسے کوئی پیار سے آپ کو پھول دے کر مسکراتے ہوئے تحفہ پیش کرے...',
      acceptRoseBtn: 'پھول قبول کریں اور تحفہ کھولیں',
    },
    garden: {
      kicker: 'باب ۰۴ · ۱۰۰ اصلی گلابوں کی تصاویر اور ۱۰۰ نئے پیغامات',
      title: '۱۰۰ خوبصورت گلاب — ہر تصویر کے ساتھ ایک نیا پیغام',
      subtitle: 'ہر گلاب کی تصویر کھول کر اس کا بالکل الگ پیغام پڑھیں! باغیچہ ۰۲ کے گلاب #۰۳۱ میں ۸ جنوری کا اشارہ چھپا ہے۔',
      pickedLabel: 'آپ نے کھولے',
      promptHint: 'کسی بھی گلاب کی تصویر پر کلک کرکے نیا پیغام پڑھیں',
      chapterPrefix: 'باغیچہ',
      clueFoundBadge: '۸ جنوری کا اشارہ مل گیا!',
    },
    openWhen: {
      kicker: 'باب ۰۵ · اوپن وین لفافے، روزانہ وہیل اور ۲۱ باتیں',
      title: 'جب دل چاہے کھولیں — لفافے، روز کا ۱ اسپن اور ۲۱ دعائیں',
      subtitle: 'تمام ۶ لفافے کھولیں اور دن میں صرف ۱ بار فیصلہ وہیل گھمائیں—جو نکلے وہ آج آپ کا انعام!',
      openEnvelopeBtn: 'لفافہ کھولیں',
      openedLabel: 'کھول لیا گیا',
      wheelKicker: 'چائے اور نخرہ روزانہ فیصلہ وہیل',
      wheelTitle: 'دن میں صرف ایک بار وہیل گھمائیں',
      wheelSubtitle: 'آج کا خاص تحفہ جیتنے کے لیے گھمائیں—اگلا اسپن کل کھلے گا!',
      spinBtn: 'آج کا وہیل گھمائیں',
      spinningText: 'گھوم رہا ہے...',
      spunTodayBtn: 'آج کا اسپن مکمل',
      alreadySpunMsg: 'آج کا یہ پیارا تحفہ آپ کے نام ہو گیا!',
      comeTomorrowMsg: 'دن میں ایک بار گھومتا ہے—اگلا تحفہ لینے کل تشریف لائیے گا۔',
      exploreDreamsBtn: 'اب خواب اور ۸ جنوری دیکھیں',
      blessingsKicker: '۲۱ پھول اور خاص تحفے · کینم خاص',
      blessingsTitle: '۲۱ پیاری باتیں اور دل کے تحفے',
      blessingsSubtitle: 'ہر کارڈ کھول کر پڑھیں—ہر کارڈ کے ساتھ آپ کے لیے ایک تازہ پھول اور پیارا تحفہ ہے۔',
    },
    fights: {
      kicker: 'باب ۰۶ · میٹھی نوک جھونک اور پیار',
      title: 'ہماری لڑائیاں جن کے بعد پیار اور گہرا ہوتا ہے',
      subtitle: 'ہر چھوٹی ناراضگی کے پیچھے ایک مسکراہٹ اور ایک پیاری جھپی چھپی ہوتی ہے۔',
      revealBtn: 'صلح اور پیار دیکھیں',
      hideBtn: 'واپس پلٹیں',
      fightLabel: 'میٹھی لڑائی',
      makeupLabel: 'بعد والا پیار',
    },
    secret: {
      kicker: 'باب ۰۷ · خفیہ کوڈ اور محترم کا خط',
      title: 'Unlock My Heart — خفیہ کوڈ لکھیں',
      subtitle: 'پہیلی بوجھیں: 13-21-8-20-1-18-1-13 یا MUHTARAM لکھ کر محترم کا خاص خط اور اشارہ کھولیں۔',
      placeholder: 'خفیہ کوڈ لکھیں...',
      unlockBtn: 'دل کا خط کھولیں',
      hint: 'اشارہ: 13-21-8-20-1-18-1-13 (یا MUHTARAM)',
      wrongCode: 'کوڈ درست نہیں، پہیلی دوبارہ دیکھیں!',
      unlockedLabel: 'راز کھل گیا — محترم کا خاص خط',
    },
    khwab: {
      kicker: 'باب ۰۸ · ۲۵ خواب اور جانم کی ۲۵ پیاری نشانیاں',
      title: 'ہمارے خواب، نشانیاں اور ۸ جنوری کا سفر',
      subtitle: 'ہمارا چھوٹا سا گھر، کچن کی شیلف پر گھڑی، مہرون نساء، اور آپ کی ۲۵ پیاری نشانیاں اور خواب۔',
      homeTitle: 'اپنا چھوٹا سا گھر',
      homeDesc: 'دیوار پر ’’Together Forever‘‘ کے اسکیچ اور کچن کی شیلف پر گھڑی—ہر صبح ایک ساتھ شروع ہو۔',
      daughterTitle: 'ہماری پیاری سی بیٹی کا خواب',
      daughterName: 'مہرون نساء',
      daughterDesc: 'ہماری دعاؤں کا سب سے پیارا حصہ—ہمارے گھر کی روشنی اور ہماری محبت کی خوبصورت نشانی۔',
      bucketTitle: '۲۵ خواب اور زندگی کے سفر',
      bucketProgress: 'خواب منتخب کیے گئے',
      signsTitle: 'جانم کی ۲۵ پیاری نشانیاں اور عادتیں',
      signsSubtitle: 'آپ کی ہر چھوٹی عادت، پسندیدہ چیز اور پیاری نشانی جو ہمیشہ دل میں بسی ہے:',
    },
    jan8Vault: {
      kicker: '۸ جنوری خاص · صرف میری جان کے لیے',
      title: 'سالگرہ مبارک میری جان — ۸ جنوری خاص صفحہ',
      subtitle: 'یہ خفیہ اور پیارا صفحہ صرف آپ کی ۸ جنوری کی سالگرہ کے لیے سجایا گیا ہے—تازہ پھولوں، املی چاکلیٹ، گلابی رنگ اور دل سے نکلی دعاؤں کے ساتھ۔',
      letterHeading: 'محترم کی طرف سے میری جان کے لیے خاص خط',
      giftsTitle: 'میری جان کی تمام پسندیدہ چیزیں',
      hugCta: 'سالگرہ کی پیاری جھپی لیں',
    },
    birthday: {
      kicker: 'اختتامی تحفہ · ۸ جنوری سالگرہ کیک',
      title: 'سالگرہ مبارک کینم — ۸ جنوری دعائیں اور محبت نامہ',
      subtitle: 'اپنی ۸ جنوری کی سالگرہ کی موم بتیاں بجھائیں اور پھولوں کی بارش کے ساتھ دل سے نکلی دعائیں پڑھیں۔',
      lockedBannerTitle: '۸ جنوری — سالگرہ مبارک کینم',
      lockedBannerDesc: 'یہ خاص سالگرہ تحفہ صرف میری جان کینم کے لیے ہے۔',
      blowBtn: 'سالگرہ کی موم بتیاں بجھائیں',
      relightBtn: 'موم بتیاں دوبارہ جلائیں',
      candlesLit: '۲۱ موم بتیاں کینم کی دعا کی منتظر ہیں',
      candlesBlown: '۸ جنوری مبارک میری جان کینم! ہر دعا قبول ہو!',
      wishGrantedTitle: '۸ جنوری سالگرہ کی دعائیں — کینم کے نام',
      letterHeading: 'دل سے نکلی دعائیں اور محبت نامہ',
    },
    footer: {
      madeFor: 'صرف میری پیاری کینم (C-A-N-I-M) · ۸ جنوری سالگرہ کی یادگار',
    },
  },
};
