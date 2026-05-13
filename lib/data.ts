import type {
  DayPhase,
  MenuCategory,
  MenuItem,
  Metric,
  NavItem,
  PopularTime,
  Review,
} from './types';

export const SODA_INFO = {
  name: 'SODA',
  tagline: 'Stay Fizzy',
  address:
    'Jimbaran — Uluwatu, Pecatu, Kec. Kuta Sel., Kabupaten Badung, Bali 80362',
  phone: '+62 813-3080-0114',
  hours: 'Daily 7AM — 10PM',
  hoursNote: 'Wednesday until 8PM',
  rating: 4.8,
  reviewCount: 2890,
  followers: '34K',
  photos: 3080,
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'The Space', href: '#sec-space' },
  { label: 'Menu', href: '#sec-menu' },
  { label: 'Hours', href: '#sec-day' },
  { label: 'Franchise', href: '#sec-franchise' },
  { label: 'Find Us', href: '#sec-find' },
];

export const FOOTER_NAV: NavItem[] = [
  { label: 'The Space', href: '#sec-space' },
  { label: 'Menu', href: '#sec-menu' },
  { label: 'Hours', href: '#sec-day' },
  { label: 'Franchise', href: '#sec-franchise' },
  { label: 'Find Us', href: '#sec-find' },
];

export const ROTATING_WORDS: string[] = ['COFFEE', 'BRUNCH', 'DINNER', 'BAR'];

export const MARQUEE_ITEMS: string[] = [
  'BRUNCH',
  'COFFEE',
  'DINNER',
  'COCKTAILS',
  'SODA HOUSE',
  'SODA KIOSK',
  'STAY FIZZY',
  'ULUWATU',
];

export const AMENITIES: string[] = [
  'Free Wi-Fi',
  'Pet Friendly',
  'Outdoor Seating',
  'Reservations',
  'Bar Onsite',
  'Kids Welcome',
];

export const MENU: Record<MenuCategory, MenuItem[]> = {
  Brunch: [
    { n: 'Hashbrown Benedict', d: 'Crispy hashbrowns, poached eggs, hollandaise', p: '85K', t: ['Popular', 'Signature'] },
    { n: 'Shakshuka', d: 'Spiced tomato, baked eggs, sourdough', p: '78K', t: ['Popular'] },
    { n: 'Smoothie Bowl', d: 'Açaí, granola, tropical fruits, coconut', p: '65K', t: ['Vegan'] },
    { n: 'Syrniki', d: 'Russian cottage cheese pancakes, berry compote, sour cream', p: '72K', t: ['Signature'] },
    { n: 'Tuna Toast', d: 'Seared tuna, avocado, sesame, crispy toast', p: '88K', t: [] },
    { n: 'Salmon Breakfast', d: 'Smoked salmon, scrambled eggs, capers, sourdough', p: '92K', t: [] },
    { n: 'Granola Bowl', d: 'House granola, coconut yogurt, honey, seasonal fruit', p: '58K', t: ['Vegan'] },
  ],
  Dinner: [
    { n: 'Grilled Sea Bass', d: 'Pan-seared, lemon butter, roasted vegetables', p: '145K', t: [] },
    { n: 'Pasta Pomodoro', d: 'San Marzano tomatoes, fresh basil, parmesan', p: '88K', t: [] },
    { n: 'Wagyu Burger', d: 'Wagyu patty, brioche bun, truffle mayo, hand-cut fries', p: '125K', t: ['Popular'] },
    { n: 'Coconut Curry', d: 'Slow-cooked vegetables, jasmine rice, fresh herbs', p: '82K', t: ['Vegan'] },
    { n: 'Grilled Chicken', d: 'Herb-marinated, sweet potato mash, chimichurri', p: '95K', t: [] },
  ],
  Drinks: [
    { n: 'Signature Lemonade', d: 'House-made, citrus blend, sparkling', p: '45K', t: ['Signature'] },
    { n: 'Espresso', d: 'Double shot, Bali single origin', p: '32K', t: [] },
    { n: 'Matcha Latte', d: 'Ceremonial grade, oat milk', p: '48K', t: [] },
    { n: 'Coconut Cheesecake Smoothie', d: 'Cheesecake blend, coconut, vanilla', p: '55K', t: ['Popular'] },
    { n: 'Aperol Spritz', d: 'Aperol, prosecco, soda, orange', p: '95K', t: [] },
    { n: 'Espresso Martini', d: 'Vodka, espresso, coffee liqueur', p: '110K', t: [] },
    { n: 'Bali Sunset', d: 'Tropical house cocktail, mango, passion fruit', p: '105K', t: ['Signature'] },
  ],
};

export const POPULAR_TIMES: PopularTime[] = [
  { h: 7, p: 28 }, { h: 8, p: 37 }, { h: 9, p: 43 }, { h: 10, p: 54 },
  { h: 11, p: 65 }, { h: 12, p: 75 }, { h: 13, p: 89 }, { h: 14, p: 94 },
  { h: 15, p: 100 }, { h: 16, p: 98 }, { h: 17, p: 98 }, { h: 18, p: 95 },
  { h: 19, p: 87 }, { h: 20, p: 73 }, { h: 21, p: 53 },
];

export const DAY_PHASES: DayPhase[] = [
  { time: '07:00', mood: 'Sunrise', desc: 'The kiosk opens. First espresso of the day.', bg: '#F5F7F2', fg: '#1A3A2A', accent: '#B8D8C8' },
  { time: '10:00', mood: 'Brunch', desc: 'Shakshuka, smoothie bowls, and the slow click of cutlery.', bg: '#E8F0E5', fg: '#1A3A2A', accent: '#C4E052' },
  { time: '14:00', mood: 'Afternoon', desc: 'Quiet hours. Laptops, iced lattes, a fan turning slowly.', bg: '#D6E7CC', fg: '#1A3A2A', accent: '#C4E052' },
  { time: '17:00', mood: 'Golden Hour', desc: 'The terrace glows. First Aperol of the evening.', bg: '#9CBE9A', fg: '#0D1F17', accent: '#FF8A7A' },
  { time: '19:00', mood: 'Dinner', desc: 'The menu changes. Wagyu, sea bass, candle light.', bg: '#2D4A3A', fg: '#F5F7F2', accent: '#C4E052' },
  { time: '21:00', mood: 'Cocktails', desc: 'Espresso martinis. Bali Sunsets. Cocktails under the stars.', bg: '#1A3A2A', fg: '#F5F7F2', accent: '#FF6B5A' },
  { time: '22:00', mood: 'Last Call', desc: 'The bar slows. The bubbles settle.', bg: '#0D1F17', fg: '#F5F7F2', accent: '#C4E052' },
];

export const REVIEWS: Review[] = [
  { size: 'lg', text: 'Absolutely loved this café restaurant! The menu offers a great variety of dishes, so everyone can find something they like. The food was absolutely delicious — fresh, flavorful, and beautifully presented.', author: 'Alex Paskalov', stars: 5 },
  { size: 'md', text: 'Such a beautiful and trendy cafe with super delicious drinks and food. I will come here again!', author: 'Liza Kuchina', stars: 5, translated: true },
  { size: 'sm', text: 'Great atmosphere, food is great, and service was excellent.', author: 'Ilshat Saetgariev', stars: 5, owner: "Thank you for your review! We're glad you enjoyed it." },
  { size: 'md', text: "I've been here many times and am always pleased. The presentation and quality of the food are superb.", author: 'Алина Туманова', stars: 5, translated: true },
  { size: 'sm', text: 'Very tasty smoothies and juicy chicken sandwich.', author: 'Hey there!', stars: 5, owner: 'Thank you for your review! Looking forward to seeing you again.' },
  { size: 'md', text: 'A wonderful place not only for breakfast but also for dinner. Everything is always top-notch. I have breakfast here every day.', author: 'Валентина Заря', stars: 5, translated: true },
];

export const METRICS: Metric[] = [
  { value: 2890, suffix: '+', label: 'Verified reviews' },
  { value: 34, suffix: 'K', label: 'Instagram community' },
  { value: 4.8, suffix: '★', label: 'Average rating', decimal: 1 },
];

export interface SpacePhoto {
  src: string;
  caption: string;
}

export const SPACE_PHOTOS: SpacePhoto[] = [
  { src: '/images/space/01.jpg', caption: 'The main hall — concrete, mint, and a single sun stripe.' },
  { src: '/images/space/02.jpg', caption: 'Bar at the back — brass rail, lime stools, slow ice.' },
  { src: '/images/space/03.jpg', caption: 'Terrace — open to the breeze, closed to the world.' },
  { src: '/images/space/04.jpg', caption: 'Counter — first stop, last temptation.' },
  { src: '/images/space/05.jpg', caption: 'Garden booth — green on green on green.' },
  { src: '/images/space/06.jpg', caption: 'Window seat — for one, for the morning.' },
];

export interface IgPost {
  src: string;
  caption: string;
}

export const IG_POSTS: IgPost[] = [
  { src: '/images/instagram/01.jpg', caption: 'Wagyu burger / 04 May' },
  { src: '/images/instagram/02.jpg', caption: 'Brunch table 06 / 03 May' },
  { src: '/images/instagram/03.jpg', caption: 'Sunday set 02 May' },
  { src: '/images/instagram/04.jpg', caption: 'Terrace · 18:42 / 01 May' },
  { src: '/images/instagram/05.jpg', caption: 'Syrniki, three ways / 28 Apr' },
  { src: '/images/instagram/06.jpg', caption: 'New cocktails / 24 Apr' },
];

export const FRANCHISE_FACTS: Array<[string, string]> = [
  ['Brand', 'Built in 2022. Independently owned. Critically reviewed.'],
  ['Footprint', 'Two venues in Uluwatu. Capacity for 14 markets by 2028.'],
  ['Returns', 'Avg. table turn 1.8×. Avg. cover IDR 142K. Daily covers 320+.'],
  ['Support', 'Design, training, sourcing, opening. End to end.'],
];

export const HERO_META: Array<{ label: string; value: string }> = [
  { label: 'Open', value: 'Daily · 07:00 — 22:00' },
  { label: 'Rating', value: '4.8 ★ · 2,890 reviews' },
  { label: 'Forecast', value: '29°C · onshore breeze' },
];
