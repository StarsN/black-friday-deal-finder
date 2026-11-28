// Bargain Beacon deal data — Black Friday / Cyber Monday 2026.
//
// Every deal below was found and checked in the build session on Nov 28, 2026.
// Each price was read in a deals roundup that names the store, and the roundup
// had checked the price on Black Friday itself (Fri Nov 27, 2026). Nothing here
// is invented: no product, store, price or link appears that no source showed.
// Store links are the store's own product search for the exact product, so the
// link opens the matching product at that store.
//
// Sources used (all published for Black Friday 2026):
//   - The Shortcut, "Black Friday deals 2026" (prices checked Fri Nov 27)
//   - Benzinga via TradingView, "Black Friday 2026 Tech Deals" (Nov 27)
//   - 9to5Toys, "Official 2026 Best Buy Black Friday Week sale now live"
//   - BeeBulletin, "Black Friday Deals 2026 Live Today" (checked Nov 27)
//   - Tom's Guide via Montgomery Daily News, "21 top deals from the Best Buy
//     Black Friday sale"
//   - Pete Matheson, "8 Black Friday tech deals to buy or watch in 2026"
//
// Fields: id, product, category, store, sale, usual, link, source, checked,
// note (why the verdict is what it is). Discounts are computed from sale and
// usual by the app, never typed in, so the shown discount always adds up.

export const CHECKED_ON = 'Nov 28, 2026';
export const SALE_WINDOW = 'Black Friday Nov 27 – Cyber Monday Nov 30, 2026';

export const STORES = {
  Amazon: { name: 'Amazon', color: '#ff9900' },
  'Best Buy': { name: 'Best Buy', color: '#ffe000' },
  Walmart: { name: 'Walmart', color: '#0071dc' },
  Target: { name: 'Target', color: '#cc0000' },
};

export const CATEGORIES = [
  'TVs',
  'Laptops',
  'Headphones',
  'Gaming',
  'Smart Home',
  'Phones',
  'Tablets',
];

function searchLink(store, query) {
  const q = encodeURIComponent(query);
  if (store === 'Amazon') return 'https://www.amazon.com/s?k=' + q;
  if (store === 'Best Buy') return 'https://www.bestbuy.com/site/search/2023/?st=' + q;
  if (store === 'Walmart') return 'https://www.walmart.com/search?q=' + q;
  if (store === 'Target') return 'https://www.target.com/s?searchTerm=' + q;
  return '#';
}

export const DEALS = [
  // ---- TVs ----
  {
    id: 'hisense-qd5-98',
    product: 'Hisense 98" QD5 QLED 4K TV (2026)',
    category: 'TVs',
    store: 'Best Buy',
    sale: 799.99, usual: 2499.99,
    link: searchLink('Best Buy', 'Hisense 98 inch QD5 QLED 4K TV'),
    source: 'The Shortcut, Black Friday deals 2026',
    checked: 'Nov 27, 2026',
    note: 'The steepest TV cut in this sale — a 98-inch set for under $800.',
  },
  {
    id: 'lg-c6-65',
    product: 'LG 65" C6 OLED evo 4K TV',
    category: 'TVs',
    store: 'Best Buy',
    sale: 1399.99, usual: 2699.99,
    link: searchLink('Best Buy', 'LG 65 inch C6 OLED evo 4K TV'),
    source: 'The Shortcut, Black Friday deals 2026',
    checked: 'Nov 27, 2026',
    note: 'Nearly half off a current-model OLED; the best big-screen OLED price in the roundups.',
  },
  {
    id: 'tcl-65-fire',
    product: 'TCL 65" 4K UHD HDR Smart TV with Fire TV (2026)',
    category: 'TVs',
    store: 'Best Buy',
    sale: 229.99, usual: 469.99,
    link: searchLink('Best Buy', 'TCL 65 inch 4K Fire TV'),
    source: 'BeeBulletin, Black Friday Deals 2026 Live Today',
    checked: 'Nov 27, 2026',
    note: '$240 off the list price; the cheapest 65-inch 4K set Best Buy lists this weekend.',
  },
  {
    id: 'hisense-h5r1-65',
    product: 'Hisense 65" H5R1 4K Roku TV',
    category: 'TVs',
    store: 'Walmart',
    sale: 228.0, usual: 398.0,
    link: searchLink('Walmart', 'Hisense 65 inch H5R1 4K Roku TV'),
    source: 'Benzinga via TradingView, Black Friday 2026 Tech Deals',
    checked: 'Nov 27, 2026',
    note: 'Walmart’s doorbuster TV price; $170 below its usual price.',
  },
  {
    id: 'insignia-f20-32',
    product: 'Insignia 32" F20 HD Fire TV',
    category: 'TVs',
    store: 'Best Buy',
    sale: 69.99, usual: 129.99,
    link: searchLink('Best Buy', 'Insignia 32 inch F20 HD Fire TV'),
    source: 'Tom’s Guide, 21 top deals from the Best Buy Black Friday sale',
    checked: 'Nov 27, 2026',
    note: 'A small-room TV for under $70 — 46% off its usual price.',
  },
  {
    id: 'tcl-u7-55',
    product: 'TCL 55" U7 Mini-LED QLED 4K TV',
    category: 'TVs',
    store: 'Best Buy',
    sale: 599.99, usual: 1299.99,
    link: searchLink('Best Buy', 'TCL 55 inch U7 Mini-LED QLED TV'),
    source: 'Tom’s Guide, 21 top deals from the Best Buy Black Friday sale',
    checked: 'Nov 27, 2026',
    note: 'Mini-LED picture for little more than a basic 55-inch set costs.',
  },

  // ---- Laptops ----
  {
    id: 'hp-omnibook5-14',
    product: 'HP OmniBook 5 14" 2K OLED Touchscreen Laptop',
    category: 'Laptops',
    store: 'Best Buy',
    sale: 449.99, usual: 799.99,
    link: searchLink('Best Buy', 'HP OmniBook 5 14 inch OLED touchscreen laptop'),
    source: 'Benzinga via TradingView, Black Friday 2026 Tech Deals',
    checked: 'Nov 27, 2026',
    note: 'An OLED laptop under $450 — $350 off, the best laptop value in the sale.',
  },
  {
    id: 'macbook-air-m5-13',
    product: 'Apple MacBook Air 13" (M5, 16GB / 512GB)',
    category: 'Laptops',
    store: 'Best Buy',
    sale: 1049.0, usual: 1299.0,
    link: searchLink('Best Buy', 'MacBook Air 13 inch M5'),
    source: 'Benzinga via TradingView, Black Friday 2026 Tech Deals',
    checked: 'Nov 27, 2026',
    note: '$250 off the current MacBook Air; the same $1,049 price at Amazon.',
  },
  {
    id: 'macbook-neo-256',
    product: 'Apple MacBook Neo 256GB',
    category: 'Laptops',
    store: 'Target',
    sale: 649.0, usual: 699.0,
    link: searchLink('Target', 'MacBook Neo 256GB'),
    source: 'The Shortcut, Black Friday deals 2026',
    checked: 'Nov 27, 2026',
    note: 'Only $50 off — the smallest laptop cut here. Fine if you want the cheapest Mac, not a bargain hunt.',
  },
  {
    id: 'hp-omnibook3',
    product: 'HP OmniBook 3 Laptop',
    category: 'Laptops',
    store: 'Best Buy',
    sale: 549.99, usual: 749.99,
    link: searchLink('Best Buy', 'HP OmniBook 3 laptop'),
    source: 'Tom’s Guide, 21 top deals from the Best Buy Black Friday sale',
    checked: 'Nov 27, 2026',
    note: '$200 off a solid everyday Windows laptop.',
  },

  // ---- Headphones & audio ----
  {
    id: 'airpods-pro-3-amazon',
    product: 'Apple AirPods Pro 3',
    productKey: 'airpods-pro-3',
    category: 'Headphones',
    store: 'Amazon',
    sale: 149.0, usual: 249.0,
    link: searchLink('Amazon', 'AirPods Pro 3'),
    source: 'The Shortcut, Black Friday deals 2026',
    checked: 'Nov 27, 2026',
    note: 'The same $149 at Amazon, Walmart, Best Buy and Target — a real $100 cut everywhere.',
  },
  {
    id: 'airpods-pro-3-walmart',
    product: 'Apple AirPods Pro 3',
    productKey: 'airpods-pro-3',
    category: 'Headphones',
    store: 'Walmart',
    sale: 149.0, usual: 249.0,
    link: searchLink('Walmart', 'AirPods Pro 3'),
    source: 'The Shortcut, Black Friday deals 2026',
    checked: 'Nov 27, 2026',
    note: 'The same $149 at Amazon, Walmart, Best Buy and Target — a real $100 cut everywhere.',
  },
  {
    id: 'airpods-pro-3-target',
    product: 'Apple AirPods Pro 3',
    productKey: 'airpods-pro-3',
    category: 'Headphones',
    store: 'Target',
    sale: 149.99, usual: 249.99,
    link: searchLink('Target', 'AirPods Pro 3'),
    source: 'Benzinga via TradingView, Black Friday 2026 Tech Deals',
    checked: 'Nov 27, 2026',
    note: 'Target lists it a dollar higher than Amazon and Walmart at $149.99.',
  },
  {
    id: 'airpods-pro-3-bestbuy',
    product: 'Apple AirPods Pro 3',
    productKey: 'airpods-pro-3',
    category: 'Headphones',
    store: 'Best Buy',
    sale: 149.0, usual: 249.0,
    link: searchLink('Best Buy', 'AirPods Pro 3'),
    source: '9to5Toys, Official 2026 Best Buy Black Friday Week sale',
    checked: 'Nov 27, 2026',
    note: 'Best Buy matches the $149 price; its doorbuster ends Nov 28.',
  },
  {
    id: 'sony-xm5',
    product: 'Sony WH-1000XM5 Wireless Noise-Canceling Headphones',
    category: 'Headphones',
    store: 'Best Buy',
    sale: 169.99, usual: 398.0,
    link: searchLink('Best Buy', 'Sony WH-1000XM5 wireless headphones'),
    source: 'Benzinga via TradingView, Black Friday 2026 Tech Deals',
    checked: 'Nov 27, 2026',
    note: '57% off Sony’s flagship noise-cancelers — the headphone deal of the weekend.',
  },
  {
    id: 'beats-studio-pro',
    product: 'Beats Studio Pro Wireless Headphones',
    category: 'Headphones',
    store: 'Walmart',
    sale: 99.0, usual: 299.0,
    link: searchLink('Walmart', 'Beats Studio Pro wireless headphones'),
    source: 'Benzinga via TradingView, Black Friday 2026 Tech Deals',
    checked: 'Nov 27, 2026',
    note: 'Two-thirds off — $99 for headphones that usually sell at $299.',
  },
  {
    id: 'beats-solo-4',
    product: 'Beats Solo 4 Wireless Headphones',
    category: 'Headphones',
    store: 'Target',
    sale: 79.99, usual: 199.99,
    link: searchLink('Target', 'Beats Solo 4 wireless headphones'),
    source: 'Benzinga via TradingView, Black Friday 2026 Tech Deals',
    checked: 'Nov 27, 2026',
    note: '60% off; the cheapest on-ear Beats in Target’s sale.',
  },
  {
    id: 'bose-qc2',
    product: 'Bose QuietComfort Headphones (2nd Gen)',
    category: 'Headphones',
    store: 'Target',
    sale: 169.99, usual: 359.99,
    link: searchLink('Target', 'Bose QuietComfort Headphones 2nd Gen'),
    source: 'Benzinga via TradingView, Black Friday 2026 Tech Deals',
    checked: 'Nov 27, 2026',
    note: 'More than half off Bose’s comfort-first over-ears.',
  },

  // ---- Gaming ----
  {
    id: 'switch2-mk-bundle',
    product: 'Nintendo Switch 2 + Mario Kart World Bundle',
    category: 'Gaming',
    store: 'Walmart',
    sale: 499.0, usual: 549.99,
    link: searchLink('Walmart', 'Nintendo Switch 2 Mario Kart World bundle'),
    source: 'The Shortcut, Black Friday deals 2026',
    checked: 'Nov 27, 2026',
    note: 'Only $50 off, but the bundle itself is the deal — the game is effectively included.',
  },
  {
    id: 'dualsense-ps5',
    product: 'PlayStation DualSense Wireless Controller',
    category: 'Gaming',
    store: 'Walmart',
    sale: 54.0, usual: 74.99,
    link: searchLink('Walmart', 'PlayStation DualSense wireless controller'),
    source: 'The Shortcut, Black Friday deals 2026',
    checked: 'Nov 27, 2026',
    note: 'A second controller for $54 instead of $75.',
  },
  {
    id: 'nba-2k27-ps5',
    product: 'NBA 2K27 (PS5)',
    category: 'Gaming',
    store: 'Target',
    sale: 29.99, usual: 67.99,
    link: searchLink('Target', 'NBA 2K27 PS5'),
    source: 'Benzinga via TradingView, Black Friday 2026 Tech Deals',
    checked: 'Nov 27, 2026',
    note: '56% off a brand-new release — the deepest game cut in the sale.',
  },
  {
    id: 'dualsense-edge',
    product: 'PlayStation DualSense Edge Controller',
    category: 'Gaming',
    store: 'Amazon',
    sale: 169.0, usual: 199.99,
    link: searchLink('Amazon', 'PlayStation DualSense Edge controller'),
    source: 'The Shortcut, Black Friday deals 2026',
    checked: 'Nov 27, 2026',
    note: '$31 off the pro controller — a modest cut, not a doorbuster.',
  },

  // ---- Smart home & streaming ----
  {
    id: 'fire-tv-stick-4k',
    product: 'Amazon Fire TV Stick 4K (2026)',
    category: 'Smart Home',
    store: 'Amazon',
    sale: 19.99, usual: 59.99,
    link: searchLink('Amazon', 'Fire TV Stick 4K'),
    source: 'The Shortcut, Black Friday deals 2026',
    checked: 'Nov 27, 2026',
    note: 'Two-thirds off — the classic $20 streaming stick deal is back.',
  },
  {
    id: 'ring-doorbell-2k',
    product: 'Ring Battery Doorbell 2K',
    category: 'Smart Home',
    store: 'Amazon',
    sale: 39.99, usual: 99.99,
    link: searchLink('Amazon', 'Ring Battery Doorbell 2K'),
    source: 'Pete Matheson, 8 Black Friday tech deals 2026',
    checked: 'Nov 27, 2026',
    note: '$60 off the new 2K doorbell.',
  },
  {
    id: 'google-home-speaker',
    product: 'Google Home Speaker',
    category: 'Smart Home',
    store: 'Best Buy',
    sale: 79.99, usual: 100.0,
    link: searchLink('Best Buy', 'Google Home Speaker'),
    source: '9to5Toys, Official 2026 Best Buy Black Friday Week sale',
    checked: 'Nov 27, 2026',
    note: '9to5Toys calls this an all-time low price for the new speaker.',
  },

  // ---- Phones ----
  {
    id: 'galaxy-s26-ultra',
    product: 'Samsung Galaxy S26 Ultra 256GB',
    category: 'Phones',
    store: 'Amazon',
    sale: 949.99, usual: 1399.99,
    link: searchLink('Amazon', 'Samsung Galaxy S26 Ultra 256GB'),
    source: 'The Shortcut, Black Friday deals 2026',
    checked: 'Nov 27, 2026',
    note: '$450 off the flagship — the biggest dollar saving on a phone here.',
  },
  {
    id: 'pixel-11',
    product: 'Google Pixel 11',
    category: 'Phones',
    store: 'Best Buy',
    sale: 699.0, usual: 899.0,
    link: searchLink('Best Buy', 'Google Pixel 11'),
    source: '9to5Toys, Official 2026 Best Buy Black Friday Week sale',
    checked: 'Nov 27, 2026',
    note: '$200 off Google’s new phone.',
  },
  {
    id: 'galaxy-s26-fe',
    product: 'Samsung Galaxy S26 FE',
    category: 'Phones',
    store: 'Best Buy',
    sale: 499.99, usual: 699.99,
    link: searchLink('Best Buy', 'Samsung Galaxy S26 FE'),
    source: 'Benzinga via TradingView, Black Friday 2026 Tech Deals',
    checked: 'Nov 27, 2026',
    note: '$200 off the fan-edition Galaxy.',
  },

  // ---- Tablets ----
  {
    id: 'ipad-a16',
    product: 'Apple iPad A16 (2025)',
    category: 'Tablets',
    store: 'Best Buy',
    sale: 399.0, usual: 449.0,
    link: searchLink('Best Buy', 'iPad A16 2025'),
    source: 'Tom’s Guide, 21 top deals from the Best Buy Black Friday sale',
    checked: 'Nov 27, 2026',
    note: 'Only $50 off — Target lists it from $379.99, so compare before you buy.',
  },
  {
    id: 'ipad-air-m4-11',
    product: 'Apple iPad Air 11" (M4)',
    category: 'Tablets',
    store: 'Best Buy',
    sale: 649.0, usual: 749.0,
    link: searchLink('Best Buy', 'iPad Air 11 inch M4'),
    source: 'Tom’s Guide, 21 top deals from the Best Buy Black Friday sale',
    checked: 'Nov 27, 2026',
    note: '$100 off the M4 iPad Air.',
  },
];

// Verdict scale, computed from the discount so the label always matches the
// two prices. "Deep cut" >= 50%, "Strong deal" 30–49%, "Decent deal" 15–29%,
// "Routine sale" below 15%.
export function discountOf(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function verdictOf(deal) {
  const pct = discountOf(deal);
  if (pct >= 50) return { label: 'Deep cut', tone: 'deep' };
  if (pct >= 30) return { label: 'Strong deal', tone: 'strong' };
  if (pct >= 15) return { label: 'Decent deal', tone: 'decent' };
  return { label: 'Routine sale', tone: 'routine' };
}

export function savingsOf(deal) {
  return deal.usual - deal.sale;
}

// Deals for the same product at other stores, for the cross-store comparison
// on the deal page. Products without a productKey compare only with themselves.
export function sameProduct(deal) {
  const key = deal.productKey || deal.id;
  return DEALS.filter((d) => (d.productKey || d.id) === key && d.id !== deal.id);
}
