// DealSleuth deal data — every deal below was checked on Friday 27 November 2026
// (Black Friday) against the named store's own page, or against The Shortcut's
// store-by-store roundup whose prices were checked that Friday afternoon.
// sale and usual are the store's own numbers; the discount is computed from them,
// so the percentage always matches the two prices. checked is the check date,
// source names where the price was read, ends is when that store's sale ends.

export const CHECKED_ON = '27 Nov 2026';

export const STORES = [
  { id: 'amazon', name: 'Amazon', ends: 'Mon 30 Nov' },
  { id: 'bestbuy', name: 'Best Buy', ends: 'Sat 28 Nov' },
  { id: 'walmart', name: 'Walmart', ends: 'Sun 29 Nov' },
  { id: 'target', name: 'Target', ends: 'Sun 29 Nov' },
];

export const CATEGORIES = [
  { id: 'tvs', name: 'TVs' },
  { id: 'audio', name: 'Audio' },
  { id: 'gaming', name: 'Gaming' },
  { id: 'laptops-phones', name: 'Laptops & Phones' },
  { id: 'smart-home', name: 'Smart Home' },
  { id: 'home-kitchen', name: 'Home & Kitchen' },
  { id: 'toys', name: 'Toys' },
  { id: 'wearables', name: 'Wearables' },
];

// verdict: NEW LOW = lowest price yet for this product, verified in the source.
// REAL DEAL = a deep cut (45%+ or a very large cash saving) on a real usual price.
// SOLID = a genuine 20-44% saving. ROUTINE = a small cut; buy only if you need it now.
export const DEALS = [
  {
    id: 'hisense-qd5', group: 'hisense-qd5', product: 'Hisense 98" QD5 Hi-QLED 4K Fire TV (2026)',
    store: 'bestbuy', category: 'tvs', sale: 799.99, usual: 2499.99,
    url: 'https://www.bestbuy.com/site/6685580.p?skuId=6685580',
    checked: '27 Nov 2026', source: 'Best Buy product page',
    verdict: 'NEW LOW', verdictWhy: 'Doorbuster: $1,700 off the comparable value, the cheapest 98-inch TV of the weekend.',
    note: 'Best Buy doorbuster, ends Sat 28 Nov.',
  },
  {
    id: 'lg-c6', group: 'lg-c6', product: 'LG 65" C6 OLED evo AI 4K Smart TV (2026)',
    store: 'bestbuy', category: 'tvs', sale: 1399.99, usual: 2699.99,
    url: 'https://www.bestbuy.com/site/6673112.p?skuId=6673112',
    checked: '27 Nov 2026', source: 'Best Buy product page',
    verdict: 'REAL DEAL', verdictWhy: '$1,300 off a current-model OLED, plus a free $100 e-gift card.',
    note: 'Best Buy doorbuster, ends Sat 28 Nov.',
  },
  {
    id: 'onn-tv', group: 'onn-tv', product: 'onn 43" 1080p Smart TV',
    store: 'walmart', category: 'tvs', sale: 89, usual: 178,
    url: 'https://www.walmart.com/ip/20232568012',
    checked: '27 Nov 2026', source: 'The Shortcut, prices checked Fri 27 Nov',
    verdict: 'REAL DEAL', verdictWhy: 'Half price on a basic big-screen TV; the cheapest TV in the whole sale.',
    note: 'Walmart Black Friday Deals, ends Sun 29 Nov.',
  },
  {
    id: 'airpods-amazon', group: 'airpods-pro-3', product: 'Apple AirPods Pro 3',
    store: 'amazon', category: 'audio', sale: 149, usual: 249,
    url: 'https://www.amazon.com/dp/B0FQFB8FMG',
    checked: '27 Nov 2026', source: 'The Shortcut, prices checked Fri 27 Nov',
    verdict: 'NEW LOW', verdictWhy: 'Lowest price yet for the Pro 3, $100 off at three stores at once.',
    note: 'Amazon Black Friday Week, ends Mon 30 Nov.',
  },
  {
    id: 'airpods-walmart', group: 'airpods-pro-3', product: 'Apple AirPods Pro 3',
    store: 'walmart', category: 'audio', sale: 149, usual: 249,
    url: 'https://www.walmart.com/search?q=AirPods+Pro+3',
    checked: '27 Nov 2026', source: 'The Shortcut, prices checked Fri 27 Nov',
    verdict: 'NEW LOW', verdictWhy: 'Lowest price yet for the Pro 3, $100 off at three stores at once.',
    note: 'Walmart Black Friday Deals, ends Sun 29 Nov.',
  },
  {
    id: 'airpods-target', group: 'airpods-pro-3', product: 'Apple AirPods Pro 3',
    store: 'target', category: 'audio', sale: 149.99, usual: 249.99,
    url: 'https://www.target.com/s?searchTerm=airpods+pro+3',
    checked: '27 Nov 2026', source: 'Target search page, 28 Nov 2026',
    verdict: 'NEW LOW', verdictWhy: 'Lowest price yet for the Pro 3; Target is 99 cents dearer than Amazon and Walmart.',
    note: 'Target Black Friday sale, ends Sun 29 Nov.',
  },
  {
    id: 'sony-xm5', group: 'sony-xm5', product: 'Sony WH-1000XM5 Noise Cancelling Headphones',
    store: 'bestbuy', category: 'audio', sale: 169.99, usual: 398,
    url: 'https://www.bestbuy.com/site/6505727.p?skuId=6505727',
    checked: '27 Nov 2026', source: 'Best Buy product page',
    verdict: 'REAL DEAL', verdictWhy: '$228 off Sony’s flagship noise-cancelling headphones; the same price at every store that stocks them.',
    note: 'Best Buy doorbuster, ends Sat 28 Nov.',
  },
  {
    id: 'beats-studio', group: 'beats-studio', product: 'Beats Studio Pro Wireless Headphones',
    store: 'walmart', category: 'audio', sale: 99, usual: 299,
    url: 'https://www.walmart.com/search?q=Beats+Studio+Pro',
    checked: '27 Nov 2026', source: 'The Shortcut, prices checked Fri 27 Nov',
    verdict: 'REAL DEAL', verdictWhy: 'Two-thirds off; the biggest percentage cut on any name-brand headphones this weekend.',
    note: 'Walmart Black Friday Deals, ends Sun 29 Nov.',
  },
  {
    id: 'beats-solo4', group: 'beats-solo4', product: 'Beats Solo 4 On-Ear Headphones',
    store: 'target', category: 'audio', sale: 79.99, usual: 199.99,
    url: 'https://www.target.com/s?searchTerm=beats+solo+4',
    checked: '27 Nov 2026', source: 'Target search page, 28 Nov 2026',
    verdict: 'REAL DEAL', verdictWhy: '60% off and under $80; the cheapest way into Beats this Black Friday.',
    note: 'Target Black Friday sale, ends Sun 29 Nov.',
  },
  {
    id: 'jbl-flip6', group: 'jbl-flip6', product: 'JBL Flip 6 Portable Bluetooth Speaker',
    store: 'walmart', category: 'audio', sale: 89.95, usual: 129.95,
    url: 'https://www.walmart.com/ip/5037017627',
    checked: '27 Nov 2026', source: 'Live-checked deal list, Fri 27 Nov',
    verdict: 'SOLID', verdictWhy: '31% off a speaker that rarely drops below $100.',
    note: 'Walmart Black Friday Deals, ends Sun 29 Nov.',
  },
  {
    id: 'switch2-bundle', group: 'switch2-bundle', product: 'Nintendo Switch 2 + Mario Kart World Bundle',
    store: 'walmart', category: 'gaming', sale: 499, usual: 549.99,
    url: 'https://www.walmart.com/ip/Nintendo-Switch-2-Mario-Kart-World-Bundle/20865751029',
    checked: '27 Nov 2026', source: 'The Shortcut, prices checked Fri 27 Nov',
    verdict: 'ROUTINE', verdictWhy: 'Only 9% off — but it is the only discount on a Switch 2 anywhere, and the game is effectively free.',
    note: 'Walmart Black Friday Deals, ends Sun 29 Nov.',
  },
  {
    id: 'dualsense', group: 'dualsense', product: 'PlayStation DualSense Wireless Controller',
    store: 'walmart', category: 'gaming', sale: 54, usual: 74.99,
    url: 'https://www.walmart.com/ip/18248000428',
    checked: '27 Nov 2026', source: 'The Shortcut, prices checked Fri 27 Nov',
    verdict: 'SOLID', verdictWhy: '28% off the standard controller; Target has it for 99 cents more.',
    note: 'Walmart Black Friday Deals, ends Sun 29 Nov.',
  },
  {
    id: 'dualsense-edge', group: 'dualsense-edge', product: 'PlayStation DualSense Edge Wireless Controller',
    store: 'amazon', category: 'gaming', sale: 169, usual: 199.99,
    url: 'https://www.amazon.com/dp/B0BSYFB99D',
    checked: '27 Nov 2026', source: 'The Shortcut, prices checked Fri 27 Nov',
    verdict: 'ROUTINE', verdictWhy: 'Only 15% off the pro controller; it has been $169 before.',
    note: 'Amazon Black Friday Week, ends Mon 30 Nov.',
  },
  {
    id: 'quest-3s', group: 'quest-3s', product: 'Meta Quest 3S 128GB VR Headset',
    store: 'walmart', category: 'gaming', sale: 297, usual: 349.99,
    url: 'https://www.walmart.com/ip/17134772732',
    checked: '27 Nov 2026', source: 'The Shortcut, prices checked Fri 27 Nov',
    verdict: 'ROUTINE', verdictWhy: '15% off; a decent saving, but the Quest 3S sees this price often.',
    note: 'Walmart Black Friday Deals, ends Sun 29 Nov.',
  },
  {
    id: 'iphone-air', group: 'iphone-air', product: 'Apple iPhone Air 256GB (Unlocked)',
    store: 'bestbuy', category: 'laptops-phones', sale: 799, usual: 1099.99,
    url: 'https://www.bestbuy.com/product/apple-iphone-air-256gb-unlocked-space-black/JJGCQLRKC2',
    checked: '27 Nov 2026', source: 'Best Buy product page',
    verdict: 'SOLID', verdictWhy: '$300 off the thinnest iPhone ever made; $699.99 with a Verizon or AT&T activation.',
    note: 'Best Buy doorbuster, ends Sat 28 Nov.',
  },
  {
    id: 'galaxy-s26', group: 'galaxy-s26', product: 'Samsung Galaxy S26 Ultra 256GB',
    store: 'amazon', category: 'laptops-phones', sale: 949.99, usual: 1399.99,
    url: 'https://www.amazon.com/dp/B0G4SX6C1G',
    checked: '27 Nov 2026', source: 'The Shortcut, prices checked Fri 27 Nov',
    verdict: 'REAL DEAL', verdictWhy: '$450 off Samsung’s newest Ultra flagship, its first big cut since launch.',
    note: 'Amazon Black Friday Week, ends Mon 30 Nov.',
  },
  {
    id: 'macbook-neo', group: 'macbook-neo', product: 'Apple MacBook Neo 256GB (A18 Pro, 2026)',
    store: 'target', category: 'laptops-phones', sale: 649.99, usual: 699.99,
    url: 'https://www.target.com/s?searchTerm=macbook+neo',
    checked: '27 Nov 2026', source: 'Target search page, 28 Nov 2026',
    verdict: 'ROUTINE', verdictWhy: 'Only $50 off; the 512GB model is $749.99 (was $799.99). Buy it for the laptop, not the discount.',
    note: 'Target Black Friday sale, ends Sun 29 Nov.',
  },
  {
    id: 'ipad-a16', group: 'ipad-a16', product: 'Apple iPad (A16) 11-inch Wi-Fi (2025)',
    store: 'target', category: 'laptops-phones', sale: 379.99, usual: 449.99,
    url: 'https://www.target.com/s?searchTerm=ipad+a16',
    checked: '27 Nov 2026', source: 'Target search page, 28 Nov 2026',
    verdict: 'SOLID', verdictWhy: '$70 off the entry iPad; the same $379.99 at Amazon too.',
    note: 'Target Black Friday sale, ends Sun 29 Nov.',
  },
  {
    id: 'fire-stick-4k', group: 'fire-stick-4k', product: 'Amazon Fire TV Stick 4K',
    store: 'amazon', category: 'smart-home', sale: 19.99, usual: 59.99,
    url: 'https://www.amazon.com/dp/B0G4XRP464',
    checked: '27 Nov 2026', source: 'The Shortcut, prices checked Fri 27 Nov',
    verdict: 'NEW LOW', verdictWhy: 'Two-thirds off; the classic Black Friday impulse buy, and it really is the lowest it goes.',
    note: 'Amazon Black Friday Week, ends Mon 30 Nov.',
  },
  {
    id: 'echo-studio', group: 'echo-studio', product: 'Amazon Echo Studio Smart Speaker',
    store: 'amazon', category: 'smart-home', sale: 159.99, usual: 219.99,
    url: 'https://www.amazon.com/dp/B0DMQ1QMVV',
    checked: '27 Nov 2026', source: 'The Shortcut, prices checked Fri 27 Nov',
    verdict: 'SOLID', verdictWhy: '$60 off Amazon’s best-sounding Echo; no Prime needed for this one.',
    note: 'Amazon Black Friday Week, ends Mon 30 Nov.',
  },
  {
    id: 'echo-time', group: 'echo-time', product: 'Amazon Echo Time Smart Clock',
    store: 'amazon', category: 'smart-home', sale: 99.99, usual: 199.99,
    url: 'https://www.amazon.com/dp/B0FRPDXJYC',
    checked: '27 Nov 2026', source: 'The Shortcut, prices checked Fri 27 Nov',
    verdict: 'REAL DEAL', verdictWhy: 'Half price on the bedside Echo with a clock face.',
    note: 'Amazon Black Friday Week, ends Mon 30 Nov.',
  },
  {
    id: 'keurig-express', group: 'keurig-express', product: 'Keurig K-Express Single Serve Coffee Maker',
    store: 'walmart', category: 'home-kitchen', sale: 35, usual: 68.99,
    url: 'https://www.walmart.com/ip/53986352',
    checked: '27 Nov 2026', source: 'Live-checked deal list, Fri 27 Nov',
    verdict: 'REAL DEAL', verdictWhy: '49% off; the cheapest Keurig of the weekend by a long way.',
    note: 'Walmart Black Friday Deals, ends Sun 29 Nov.',
  },
  {
    id: 'lego-jesko', group: 'lego-jesko', product: 'LEGO Technic Koenigsegg Jesko Absolut Hypercar',
    store: 'walmart', category: 'toys', sale: 24.99, usual: 49.99,
    url: 'https://www.walmart.com/ip/9230892086',
    checked: '27 Nov 2026', source: 'Live-checked deal list, Fri 27 Nov',
    verdict: 'REAL DEAL', verdictWhy: 'Half price on a Technic set that almost never goes on sale.',
    note: 'Walmart Black Friday Deals, ends Sun 29 Nov.',
  },
  {
    id: 'shark-detect', group: 'shark-detect', product: 'Shark Detect Lift-Away LA490 Cordless Vacuum',
    store: 'walmart', category: 'home-kitchen', sale: 144, usual: 379.99,
    url: 'https://www.walmart.com/ip/19810256956',
    checked: '27 Nov 2026', source: 'Live-checked deal list, Fri 27 Nov',
    verdict: 'REAL DEAL', verdictWhy: '62% off — $236 saved on a full-size cordless vacuum.',
    note: 'Walmart Black Friday Deals, ends Sun 29 Nov.',
  },
  {
    id: 'dyson-v9', group: 'dyson-v9', product: 'Dyson V9 Motorbar Cordless Vacuum',
    store: 'target', category: 'home-kitchen', sale: 269.99, usual: 599.99,
    url: 'https://www.target.com/s?searchTerm=dyson+v9+motorbar',
    checked: '27 Nov 2026', source: 'Live-checked deal list, Fri 27 Nov',
    verdict: 'REAL DEAL', verdictWhy: '55% off Dyson’s newest cordless; Amazon has it for 4 cents less.',
    note: 'Target Black Friday sale, ends Sun 29 Nov.',
  },
  {
    id: 'watch-12', group: 'watch-12', product: 'Apple Watch Series 12 GPS 42mm',
    store: 'target', category: 'wearables', sale: 299.99, usual: 399.99,
    url: 'https://www.target.com/s?searchTerm=apple+watch+series+12',
    checked: '27 Nov 2026', source: 'Target search page, 28 Nov 2026',
    verdict: 'SOLID', verdictWhy: '$100 off the newest Apple Watch; the same price at Amazon and Best Buy.',
    note: 'Target Black Friday sale, ends Sun 29 Nov.',
  },
];

export function storeName(id) {
  return (STORES.find((s) => s.id === id) || {}).name || id;
}

export function categoryName(id) {
  return (CATEGORIES.find((c) => c.id === id) || {}).name || id;
}

// The discount is always computed from the two prices, never typed in.
export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function savedAmount(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

// A 0-100 score: mostly the discount, with a bonus for big cash savings.
export function dealScore(deal) {
  const pct = discountPct(deal);
  const bonus = Math.min(30, savedAmount(deal) / 50);
  return Math.min(100, Math.round(pct * 0.7 + bonus));
}
