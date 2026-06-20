export const moods = [
  { key: 'love', label: 'লাভ', color: 'pink', icon: 'Heart' },
  { key: 'wow', label: 'বাহ', color: 'amber', icon: 'Sparkles' },
  { key: 'laugh', label: 'হাহা', color: 'coral', icon: 'Laugh' },
  { key: 'sad', label: 'দুঃখ', color: 'blue', icon: 'CloudRain' },
  { key: 'fire', label: 'আগুন', color: 'coral', icon: 'Flame' },
];

export const premiumMoods = [
  { key: 'star', label: 'অসাধারণ', color: 'amber', icon: 'Star' },
  { key: 'mind', label: 'মাথা নষ্ট', color: 'purple', icon: 'Zap' },
  { key: 'clap', label: 'কুর্নিশ', color: 'teal', icon: 'PartyPopper' },
];

export const initialPosts = [
  {
    id: 'p1',
    userId: 'u1',
    type: 'image',
    content: 'আজকের সূর্যাস্ত, কক্সবাজার সমুদ্র সৈকত থেকে। প্রকৃতি সত্যিই অসাধারণ',
    media: { kind: 'image', color: 'blue', icon: 'Image' },
    timestamp: Date.now() - 1000 * 60 * 60 * 2,
    reactions: { love: 64, wow: 38, laugh: 2, sad: 0, fire: 20, star: 0, mind: 0, clap: 0 },
    comments: [
      { id: 'c1', userId: 'u4', text: 'অসাধারণ একটা শট! কোন ক্যামেরায় তোলা?', timestamp: Date.now() - 1000 * 60 * 90 },
      { id: 'c2', userId: 'u2', text: 'রঙগুলো একদম জীবন্ত লাগছে', timestamp: Date.now() - 1000 * 60 * 60 },
    ],
    shares: 12,
  },
  {
    id: 'p2',
    userId: 'u2',
    type: 'text',
    content: 'নতুন প্রজেক্ট লঞ্চ করলাম আজ! ৬ মাসের পরিশ্রম শেষে এটা লাইভ হলো। সবার সাপোর্ট দরকার। কমেন্টে জানাও কী মনে হচ্ছে।',
    timestamp: Date.now() - 1000 * 60 * 60 * 5,
    reactions: { love: 41, wow: 55, laugh: 0, sad: 0, fire: 67, star: 0, mind: 0, clap: 0 },
    comments: [
      { id: 'c3', userId: 'u7', text: 'অভিনন্দন! ইউআই টা খুব ক্লিন লাগছে।', timestamp: Date.now() - 1000 * 60 * 60 * 3 },
    ],
    shares: 23,
  },
  {
    id: 'p3',
    userId: 'u3',
    type: 'image',
    content: 'নতুন ইলাস্ট্রেশন সিরিজ — "শহরের রাত"। পুরো সিরিজটা প্রোফাইলে দেখা যাবে।',
    media: { kind: 'image', color: 'purple', icon: 'Palette' },
    timestamp: Date.now() - 1000 * 60 * 60 * 8,
    reactions: { love: 210, wow: 88, laugh: 0, sad: 0, fire: 95, star: 0, mind: 0, clap: 0 },
    comments: [
      { id: 'c4', userId: 'u5', text: 'রঙের কম্বিনেশন একদম পারফেক্ট!', timestamp: Date.now() - 1000 * 60 * 60 * 6 },
      { id: 'c5', userId: 'u1', text: 'তুমি প্রতিবারই অবাক করো', timestamp: Date.now() - 1000 * 60 * 60 * 5 },
      { id: 'c6', userId: 'u8', text: 'প্রিন্ট পাওয়া যাবে?', timestamp: Date.now() - 1000 * 60 * 60 * 4 },
    ],
    shares: 56,
  },
  {
    id: 'p4',
    userId: 'u6',
    type: 'text',
    content: 'সিলেটের চা বাগানে আজকের সকালটা স্বপ্নের মতো ছিল। পাহাড়ি কুয়াশা আর চায়ের গন্ধ — এই অনুভূতি ভোলার নয়।',
    timestamp: Date.now() - 1000 * 60 * 60 * 12,
    reactions: { love: 89, wow: 12, laugh: 0, sad: 3, fire: 8, star: 0, mind: 0, clap: 0 },
    comments: [],
    shares: 7,
  },
  {
    id: 'p5',
    userId: 'u4',
    type: 'image',
    content: 'স্টুডিওতে নতুন ট্র্যাক নিয়ে কাজ করছি। প্রিভিউ শুনতে চাও?',
    media: { kind: 'image', color: 'pink', icon: 'Music' },
    timestamp: Date.now() - 1000 * 60 * 60 * 18,
    reactions: { love: 34, wow: 19, laugh: 0, sad: 0, fire: 41, star: 0, mind: 0, clap: 0 },
    comments: [
      { id: 'c7', userId: 'u8', text: 'হ্যাঁ ভাই, ড্রপ করো!', timestamp: Date.now() - 1000 * 60 * 60 * 15 },
    ],
    shares: 9,
  },
  {
    id: 'p6',
    userId: 'u5',
    type: 'text',
    content: 'এই মাসে পড়া সবচেয়ে ভালো বই: "অন্ধকারের একশ বছর"। যারা ম্যাজিক রিয়ালিজম পছন্দ করো, মিস করো না।',
    timestamp: Date.now() - 1000 * 60 * 60 * 26,
    reactions: { love: 56, wow: 8, laugh: 0, sad: 0, fire: 4, star: 0, mind: 0, clap: 0 },
    comments: [
      { id: 'c8', userId: 'u3', text: 'আমার ফেভারিট বইয়ের একটা!', timestamp: Date.now() - 1000 * 60 * 60 * 20 },
    ],
    shares: 18,
  },
];

export const stories = [
  { id: 's1', userId: 'u1', color: 'blue', viewed: false },
  { id: 's2', userId: 'u3', color: 'purple', viewed: false },
  { id: 's3', userId: 'u4', color: 'pink', viewed: true },
  { id: 's4', userId: 'u6', color: 'coral', viewed: false },
  { id: 's5', userId: 'u8', color: 'amber', viewed: true },
  { id: 's6', userId: 'u2', color: 'teal', viewed: false },
];

export const reels = [
  { id: 'r1', userId: 'u8', color: 'coral', caption: 'নতুন গেম রিলিজের আগে শেষ মুহূর্তের প্রস্তুতি', likes: 1240 },
  { id: 'r2', userId: 'u3', color: 'purple', caption: 'স্পিড পেইন্টিং — ৬০ সেকেন্ডে একটা পোর্ট্রেট', likes: 3402 },
  { id: 'r3', userId: 'u6', color: 'blue', caption: 'পাহাড়ের চূড়া থেকে সূর্যোদয় দেখার অনুভূতি', likes: 2891 },
  { id: 'r4', userId: 'u4', color: 'pink', caption: 'নতুন বিট তৈরির বিহাইন্ড দ্য সিন', likes: 980 },
  { id: 'r5', userId: 'u1', color: 'teal', caption: 'স্ট্রিট ফটোগ্রাফি টিপস — পার্ট ২', likes: 1567 },
  { id: 'r6', userId: 'u2', color: 'amber', caption: 'কোডিং করতে করতে রাত ৩টা', likes: 745 },
];

export const communities = [
  { id: 'g1', name: 'ফটোগ্রাফি প্রেমীরা', color: 'blue', members: 12400, icon: 'Camera', description: 'ছবি তোলা, এডিটিং টিপস আর গিয়ার নিয়ে আলোচনা' },
  { id: 'g2', name: 'ডেভেলপারদের আড্ডা', color: 'teal', members: 8900, icon: 'Code', description: 'কোডিং, ক্যারিয়ার আর প্রজেক্ট শেয়ারিং' },
  { id: 'g3', name: 'বই পড়ুয়া ক্লাব', color: 'amber', members: 5600, icon: 'BookOpen', description: 'মাস শেষে একটা বই, একসাথে আলোচনা' },
  { id: 'g4', name: 'মিউজিক মেকার্স', color: 'pink', members: 4300, icon: 'Music', description: 'প্রডাকশন, মিক্সিং, কোলাবরেশন' },
  { id: 'g5', name: 'ভ্রমণ গল্প', color: 'coral', members: 15200, icon: 'Compass', description: 'দেশ-বিদেশের ভ্রমণ অভিজ্ঞতা শেয়ার' },
  { id: 'g6', name: 'গেমিং জোন', color: 'purple', members: 21000, icon: 'Gamepad2', description: 'গেম রিভিউ, টুর্নামেন্ট, স্কোয়াড খোঁজা' },
];

export const conversations = [
  {
    id: 'm1',
    userId: 'u1',
    messages: [
      { id: 1, fromMe: false, text: 'হেই! তোমার নতুন পোস্ট দেখলাম, খুব সুন্দর হয়েছে', timestamp: Date.now() - 1000 * 60 * 60 * 3 },
      { id: 2, fromMe: true, text: 'ধন্যবাদ নাবিলা! তুমি কেমন আছো?', timestamp: Date.now() - 1000 * 60 * 60 * 2.5 },
      { id: 3, fromMe: false, text: 'ভালো আছি। আগামী সপ্তাহে একটা ফটো ওয়াক প্ল্যান করছি, আসবে?', timestamp: Date.now() - 1000 * 60 * 60 * 2 },
    ],
  },
  {
    id: 'm2',
    userId: 'u2',
    messages: [
      { id: 1, fromMe: false, text: 'ভাই তোমার প্রজেক্টের কোড রিপো শেয়ার করতে পারবে?', timestamp: Date.now() - 1000 * 60 * 60 * 20 },
      { id: 2, fromMe: true, text: 'হ্যাঁ অবশ্যই, কালকে পাঠাচ্ছি', timestamp: Date.now() - 1000 * 60 * 60 * 19 },
    ],
  },
  {
    id: 'm3',
    userId: 'u3',
    messages: [
      { id: 1, fromMe: true, text: 'তোমার ইলাস্ট্রেশন সিরিজ অসাধারণ! কমিশন নিচ্ছ?', timestamp: Date.now() - 1000 * 60 * 60 * 30 },
      { id: 2, fromMe: false, text: 'হ্যাঁ নিচ্ছি, ডিটেইলস পাঠাচ্ছি ইনবক্সে', timestamp: Date.now() - 1000 * 60 * 60 * 28 },
      { id: 3, fromMe: false, text: 'এই মাসে স্লট প্রায় শেষ, তাড়াতাড়ি জানিয়ো', timestamp: Date.now() - 1000 * 60 * 60 * 27 },
    ],
  },
  {
    id: 'm4',
    userId: 'u6',
    messages: [
      { id: 1, fromMe: false, text: 'সিলেট ট্রিপের প্ল্যান চূড়ান্ত হয়ে গেছে, তুমি কি আসছ?', timestamp: Date.now() - 1000 * 60 * 60 * 50 },
    ],
  },
];

export const initialPolls = [
  {
    id: 'poll1',
    userId: 'u8',
    question: 'এই সপ্তাহান্তে কোন গেম খেলা উচিত?',
    options: [
      { id: 'o1', text: 'Valorant', votes: 42 },
      { id: 'o2', text: 'FIFA 26', votes: 28 },
      { id: 'o3', text: 'Elden Ring DLC', votes: 65 },
    ],
    timestamp: Date.now() - 1000 * 60 * 60 * 6,
    votedBy: {},
  },
];

export const initialReports = [
  {
    id: 'rep1',
    postId: 'p2',
    reportedBy: 'u5',
    reason: 'স্প্যাম কনটেন্ট',
    timestamp: Date.now() - 1000 * 60 * 60 * 4,
    status: 'pending',
  },
  {
    id: 'rep2',
    postId: 'p4',
    reportedBy: 'u7',
    reason: 'অপ্রাসঙ্গিক / ভুয়া তথ্য',
    timestamp: Date.now() - 1000 * 60 * 60 * 10,
    status: 'pending',
  },
];
