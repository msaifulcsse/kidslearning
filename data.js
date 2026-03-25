/**
 * Kids Learning — Data File
 * ─────────────────────────
 * এই ফাইলে শুধু ডেটা থাকবে।
 * নতুন video বা channel যোগ করতে শুধু এই ফাইল edit করুন।
 *
 * @author  msaifulcsse (https://github.com/msaifulcsse)
 * @repo    https://github.com/msaifulcsse/kidslearning
 */

// ─────────────────────────────────────────────────────────────
// VIDEO IDs  (YouTube watch?v=...)
// নতুন video যোগ করতে এই array-তে ID টি add করুন
// ─────────────────────────────────────────────────────────────
const VIDEO_IDS = [
  "SaBQIU0T_xg","QFdLgfy63cc","TxoqJ0Pmux0","5_NGM7OUcsk","Q-4XZzyUe_g",
  "7APNVVdrx5M","ZJEIKkPXirg","Hw9f2dARxus","x6D51-pz2A4","K_Aq4H03Nm4",
  "JT0MmZcJ2Vw","teif6M9FjHE","jlzX8jt0Now","PUzl6d7x7k4","VdzzE20zQC8",
  "b25g4nZTHvM","6SzjlsuyTdk","oHUVxkx8QRo","owppK-GHPTU","yzUYYmIVANQ",
  "YgG2PY72uwI","lSx2TGR5hsY","j1qC6HQf7Yc","sbTcwlAGTgg","IP67-0cL_Ag",
  "yQn0z6xa8II","5Vs0eToRFUI","wxMrtK-kYnE","sKJoXdrOT70","KQF9WdZrH_c",
  "p15IrEuhYmo","v6ubvEJ3KGM","rBCiByfiIZ0","77O_UC2YV3w","HC8TyL3x9LI",
  "4VpiuY_C5Ok","8YQF3S_xxhQ","Ah9aK8dusdI","rN_xKe8Z2yw","SwFk4GbFa9I",
  "zN69blA-X1s","UoEQrhVLRnc","mbjwFB3fy3k","zJWJ65HmZUw","vwCro8ziHX0",
  "WZk197Rf5LQ","4qS5bKCkHos","i0eSf7oYsXE","cHqfk5lMw-E","25lhpOtTmyg",
  "AwW8s_r4g4w","53dQ5gI9qyE","AdnlazzkWgU","-Q484NUdC9o","9YRhdaINl70",
  "la-XRTjEzs4","SsyAcuIndQE","BpbpmopTc44","G70OrEOj_nc","L8A4XbM5sXA",
  "NZ7F3ns8jqA","gGslvfeQocU","21D7QP9cN9s","nVTuiSo0mAE","0T8eKTurrKo",
  "qOi3dvKZOK0","mMM55nvIHSs","ZHytx5n5KF8","IJfWQ9jtg1k","-VaoMnJRPVo",
  "23wAuWI1Hko","D-UrY8P_dQM"
];

// ─────────────────────────────────────────────────────────────
// VIDEO CATEGORIES  (auto-detect pattern for categorization)
// ─────────────────────────────────────────────────────────────
const VIDEO_CATS = [
  {
    id: 'islamic', icon: '☪️', label: 'Islamic / Quran / Nasheed',
    pattern: /islam|quran|nasheed|deen|omar.*hana|hana.*omar|zaky|iqra.*cartoon|muslim|arabic|pray|salah|bismillah|allah|prophet|hadith|hamd|naat|gojol|namaz|seerah|wudu|nabi/i
  },
  {
    id: 'bangla',  icon: '🇧🇩', label: 'Bangla Learning',
    pattern: /bangla|বাংলা|bengali|sisimpur|chuchu.*bangla|chander|বর্ণ|ছড়া|rhyme.*bangla|bangla.*rhyme|bengali.*rhyme|baby.*bangla/i
  },
  {
    id: 'english', icon: '🇬🇧', label: 'English Learning',
    pattern: /english|alphabet|abc|phonics|letter|vocabulary|learn.*english|british|peppa|bluey|sesame|blippi|emma.*english/i
  },
  {
    id: 'math',    icon: '🔢', label: 'Mathematics',
    pattern: /math|number|count|addition|subtract|shape|geometry|measure|calcul|fraction|multiply/i
  },
  {
    id: 'science', icon: '🔬', label: 'Science & Technology',
    pattern: /science|scishowkid|crash course|biology|chemistry|physics|nature|animal|planet|space|earth|ecosystem|weather|volcano|dino|experiment|technology|robot/i
  },
  {
    id: 'health',  icon: '🏥', label: 'Health & Life Skills',
    pattern: /health|doctor|hospital|medicine|wash.*hand|hygiene|food|nutrition|exercise|yoga|body|sick|clean|brush|tooth|sleep|safe|germs/i
  },
  {
    id: 'world',   icon: '🌍', label: 'World & General Knowledge',
    pattern: /history|world|country|geography|map|war|culture|flag|continent|current|news|global|dora|discovery/i
  },
  {
    id: 'cartoon', icon: '🎭', label: 'Entertainment Cartoon',
    pattern: /masha|sheriff|maya.*bee|talking.*tom|wildbrain|cartoon|nick.*jr|disney|babybus|baby.*shark|vlad|niki/i
  },
  {
    id: 'general', icon: '📚', label: 'General Educational',
    pattern: null  // fallback — কোনো category না মিললে এখানে যাবে
  },
];

// ─────────────────────────────────────────────────────────────
// CHANNEL DATA  (55টি YouTube channel, category অনুযায়ী)
// নতুন channel যোগ করতে সংশ্লিষ্ট category-র channels array-তে add করুন
// প্রতিটি channel object: { name, handle, url, emoji }
// ─────────────────────────────────────────────────────────────
const CHANNEL_CATS = [
  {
    id: 'english', icon: '🇬🇧', label: 'English Learning',
    color: '#E6F1FB', textColor: '#0C447C',
    channels: [
      { name: 'Peppa Pig Official',   handle: '@PeppaPigOfficial',   url: 'https://www.youtube.com/@PeppaPigOfficial',   emoji: '🐷' },
      { name: 'Bluey Official',        handle: '@BlueyOfficialChannel', url: 'https://www.youtube.com/@BlueyOfficialChannel', emoji: '🐕' },
      { name: 'Emma Daily English',    handle: '@EmmaDailyEnglish',   url: 'https://www.youtube.com/@EmmaDailyEnglish',   emoji: '🗣️' },
      { name: 'Sesame Street',         handle: '@SesameStreet',        url: 'https://www.youtube.com/@SesameStreet',        emoji: '🎪' },
    ]
  },
  {
    id: 'math', icon: '🔢', label: 'Mathematics',
    color: '#EEEDFE', textColor: '#3C3489',
    channels: [
      { name: 'Numberblocks Band',    handle: '@numberblocksband',    url: 'https://www.youtube.com/@numberblocksband',    emoji: '🔢' },
      { name: 'Khan Academy Kids',    handle: '@KhanAcademyKids',     url: 'https://www.youtube.com/@KhanAcademyKids',     emoji: '📐' },
    ]
  },
  {
    id: 'science', icon: '🔬', label: 'Science & Technology',
    color: '#E1F5EE', textColor: '#085041',
    channels: [
      { name: 'SciShow Kids',         handle: '@SciShowKids',         url: 'https://www.youtube.com/@SciShowKids',         emoji: '🔬' },
      { name: 'Crash Course Kids',    handle: '@crashcoursekids',     url: 'https://www.youtube.com/@crashcoursekids',     emoji: '🚀' },
      { name: 'Blippi',               handle: '@Blippi',              url: 'https://www.youtube.com/@Blippi',              emoji: '🎓' },
      { name: 'Blippi Toys',          handle: '@BlippiToys',          url: 'https://www.youtube.com/@BlippiToys',          emoji: '🧸' },
    ]
  },
  {
    id: 'health', icon: '🏥', label: 'Health & Life Skills',
    color: '#FAEEDA', textColor: '#633806',
    channels: [
      { name: 'BabyBus',              handle: '@babybus',             url: 'https://www.youtube.com/@babybus',             emoji: '🐼' },
      { name: 'Art For Kids Hub',     handle: '@artforkidshub',       url: 'https://www.youtube.com/@artforkidshub',       emoji: '🎨' },
    ]
  },
  {
    id: 'islamic', icon: '☪️', label: 'Islamic / Quran / Nasheed / Arabic',
    color: '#EAF3DE', textColor: '#27500A',
    channels: [
      { name: 'Deen Kids TV',           handle: '@DeenKidsTV00',               url: 'https://www.youtube.com/@DeenKidsTV00',               emoji: '☪️' },
      { name: 'Omar & Hana',            handle: '@OmarHanaIslamicSongsforKids', url: 'https://www.youtube.com/@OmarHanaIslamicSongsforKids', emoji: '🌙' },
      { name: 'One4Kids — Zaky',        handle: '@One4kids-Zaky',              url: 'https://www.youtube.com/@One4kids-Zaky',              emoji: '⭐' },
      { name: 'IQRA Cartoon',           handle: '@IQRACARTOON',                url: 'https://www.youtube.com/@IQRACARTOON',                emoji: '📖' },
      { name: 'IQRA Cartoon Bangla',    handle: '@IQRACARTOONBANGLA',          url: 'https://www.youtube.com/@IQRACARTOONBANGLA',          emoji: '📖' },
      { name: 'The Mini Muslims',       handle: '@TheMiniMuslims',             url: 'https://www.youtube.com/@TheMiniMuslims',             emoji: '🕌' },
      { name: 'Muslim Kids TV',         handle: '@muslimkidstvofficial',       url: 'https://www.youtube.com/@muslimkidstvofficial',       emoji: '📿' },
      { name: 'Muslim Reminder Kids',   handle: '@MuslimreminderKids',         url: 'https://www.youtube.com/@MuslimreminderKids',         emoji: '🤲' },
      { name: 'Adam Wa Mishmish',       handle: '@AdamWaMishmish',             url: 'https://www.youtube.com/@AdamWaMishmish',             emoji: '🌴' },
      { name: 'Abibi Islamic Show',     handle: '@AbibiIslamicShowforMuslimKids', url: 'https://www.youtube.com/@AbibiIslamicShowforMuslimKids', emoji: '🌟' },
      { name: 'Smile To Jannah',        handle: '@smiletojannah',              url: 'https://www.youtube.com/@smiletojannah',              emoji: '😊' },
      { name: 'iLovUAllah',             handle: '@iLovUAllah',                 url: 'https://www.youtube.com/@iLovUAllah',                 emoji: '💚' },
    ]
  },
  {
    id: 'bangla', icon: '🇧🇩', label: 'Bangla Learning',
    color: '#FCEBEB', textColor: '#791F1F',
    channels: [
      { name: 'Sisimpur',             handle: 'Sisimpur',              url: 'https://www.youtube.com/Sisimpur',              emoji: '🎭' },
      { name: 'Sonic Gang Bangla',    handle: '@SonicGangBangla',      url: 'https://www.youtube.com/@SonicGangBangla',      emoji: '🎮' },
      { name: 'ChuChu TV Bangla',     handle: '@chuchutvbangla',       url: 'https://www.youtube.com/@chuchutvbangla',       emoji: '🎵' },
      { name: 'Infobells Bengali',    handle: '@Infobellsbengalirhymes', url: 'https://www.youtube.com/@Infobellsbengalirhymes', emoji: '🔔' },
      { name: 'Chander Buri',         handle: '@ChanderBuri',          url: 'https://www.youtube.com/@ChanderBuri',          emoji: '🌙' },
      { name: 'Bengali Fairy Tales',  handle: '@BengaliFairyTales',    url: 'https://www.youtube.com/@BengaliFairyTales',    emoji: '🧚' },
      { name: 'Inreco Children',      handle: '@InrecoChildren',       url: 'https://www.youtube.com/@InrecoChildren',       emoji: '🎼' },
      { name: 'Bangla Rhymes',        handle: '@BanglaRhymes-up9dd',   url: 'https://www.youtube.com/@BanglaRhymes-up9dd',   emoji: '📝' },
      { name: 'Kindajoy Tune',        handle: '@KindajoyTune',         url: 'https://www.youtube.com/@KindajoyTune',         emoji: '🎶' },
      { name: 'Duronto TV Bangla',    handle: '@DurontoTVBangla',      url: 'https://www.youtube.com/@DurontoTVBangla',      emoji: '📺' },
      { name: 'AMP Young Stars',      handle: '@ampyoungstars',        url: 'https://www.youtube.com/@ampyoungstars',        emoji: '⭐' },
      { name: 'Maasranga Kids',       handle: '@MaasrangaKids',        url: 'https://www.youtube.com/@MaasrangaKids',        emoji: '🎬' },
    ]
  },
  {
    id: 'cartoon', icon: '🎭', label: 'Entertainment Cartoon',
    color: '#FBEAF0', textColor: '#72243E',
    channels: [
      { name: 'Dora The Explorer',    handle: '@DoraOfficial',         url: 'https://www.youtube.com/@DoraOfficial',         emoji: '🗺️' },
      { name: 'Sheriff Labrador',     handle: '@SheriffLabrador',      url: 'https://www.youtube.com/@SheriffLabrador',      emoji: '🐕' },
      { name: 'Nick Jr',              handle: '@nickjr',               url: 'https://www.youtube.com/@nickjr',               emoji: '🎪' },
      { name: 'WildBrain Kids',       handle: '@WildBrainKids',        url: 'https://www.youtube.com/@WildBrainKids',        emoji: '🦁' },
      { name: 'Maya The Bee',         handle: '@MayaTheBee',           url: 'https://www.youtube.com/@MayaTheBee',           emoji: '🐝' },
      { name: 'Disney Jr',            handle: '@disneyjr',             url: 'https://www.youtube.com/@disneyjr',             emoji: '✨' },
      { name: 'Vlad and Niki',        handle: '@VladandNiki',          url: 'https://www.youtube.com/@VladandNiki',          emoji: '👦' },
      { name: 'Masha and The Bear',   handle: '@MashaBearEN',          url: 'https://www.youtube.com/@MashaBearEN',          emoji: '🐻' },
      { name: 'WB Kids',              handle: '@wbkids',               url: 'https://www.youtube.com/@wbkids',               emoji: '🎬' },
      { name: 'WB Kids Latino',       handle: '@WBKidsLatino',         url: 'https://www.youtube.com/@WBKidsLatino',         emoji: '🎬' },
      { name: 'WB Kids Français',     handle: 'WBKidsFrançais',        url: 'https://www.youtube.com/c/WBKidsFran%C3%A7ais', emoji: '🎬' },
      { name: 'Cartoonito NL',        handle: '@CartoonitoNL',         url: 'https://www.youtube.com/@CartoonitoNL',         emoji: '🎠' },
      { name: 'Talking Tom',          handle: '@TalkingTom',           url: 'https://www.youtube.com/@TalkingTom',           emoji: '🐱' },
      { name: 'JoBlo Animated',       handle: '@JoBloAnimatedVideos',  url: 'https://www.youtube.com/@JoBloAnimatedVideos',  emoji: '🎞️' },
      { name: 'ChuChu TV',            handle: '@ChuChuTV',             url: 'https://www.youtube.com/@ChuChuTV',             emoji: '🎵' },
    ]
  },
];

// index.html uses CATS as alias for VIDEO_CATS
const CATS = VIDEO_CATS;
