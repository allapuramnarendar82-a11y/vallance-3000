import { QuantumBasketLine } from '@/core/vallanceEngine';

export interface CatalogProduct extends QuantumBasketLine {
  te: string; en: string; catLabel: string; distanceKm: number;
  eta: string; trustScore: number; offlinePrice?: number; img: string;
}

export const ALL_CATEGORIES = [
  'All', 'Roadside Bandi', 'Street Sweets', 'Veg & Fruits', 'Chicken & Meat',
  'Biryani & Food', 'Dairy & Eggs', 'Rice & Atta', 'Oil & Masala',
  'Snacks & Drinks', 'Pharmacy', 'Personal Care', 'Home & Cleaning',
  'Baby Care', 'Mobiles & Tech', 'Fashion & Shoes', 'Books & Pooja',
] as const;

export const UNIVERSAL_CATALOG: CatalogProduct[] = [
  { itemId: 'rb1', hubId: 'hb1', hubName: 'Gajwel Chowrasta Mirchi Bandi #01', category: 'FOOD_ROADSIDE_BANDI', catLabel: 'Roadside Bandi', distanceKm: 0.35, te: 'వేడి మిర్చి బజ్జీ & ఉల్లి పకోడీ (250g)', en: 'Hot Mirchi Bajji & Onion Pakodi', mrp: 60, offlinePrice: 70, quantity: 1, weightKg: 0.4, eta: '11m', trustScore: 99, img: 'https://unsplash.com' },
  { itemId: 'rb2', hubId: 'hb2', hubName: 'Sri Sai Punugulu & Tiffin Bandi', category: 'FOOD_ROADSIDE_BANDI', catLabel: 'Roadside Bandi', distanceKm: 0.4, te: 'క్రిస్పీ పునుగులు & అల్లం చట్నీ', en: 'Crispy Street Punugulu + Chutney', mrp: 50, quantity: 1, weightKg: 0.35, eta: '10m', trustScore: 99, img: 'https://unsplash.com' },
  { itemId: 'rb3', hubId: 'hb3', hubName: 'Raju Pani Puri & Chat Bandi', category: 'FOOD_ROADSIDE_BANDI', catLabel: 'Roadside Bandi', distanceKm: 0.45, te: 'పానీ పూరీ & మసాలా చాట్ (2 Plates)', en: 'Street Pani Puri & Masala Chat', mrp: 70, quantity: 1, weightKg: 0.5, eta: '12m', trustScore: 98, img: 'https://unsplash.com' },
  { itemId: 'rb4', hubId: 'hb4', hubName: 'Balaji Hot Jalebi & Sweet Bandi', category: 'FOOD_ROADSIDE_BANDI', catLabel: 'Street Sweets', distanceKm: 0.5, te: 'వేడి జిలేబీ, కలాకండ్ & లడ్డూ (500g)', en: 'Hot Ghee Jalebi, Kalakand & Laddu', mrp: 160, offlinePrice: 190, quantity: 1, weightKg: 0.5, eta: '13m', trustScore: 99, img: 'https://unsplash.com' },
  { itemId: 'v1', hubId: 'hv1', hubName: 'Lakshmi Harvest Veg Bandi #04', category: 'FOOD_ROADSIDE_BANDI', catLabel: 'Veg & Fruits', distanceKm: 0.35, te: 'నాటు టమాటా, ఉల్లి & కొత్తిమీర (2kg)', en: 'Morning Harvest Tomatoes & Herbs', mrp: 75, quantity: 1, weightKg: 2.0, eta: '11m', trustScore: 99, img: 'https://unsplash.com' },
  { itemId: 'm1', hubId: 'hm1', hubName: 'Sri Balaji Fresh Meat Hub', category: 'MEAT_SEAFOOD', catLabel: 'Chicken & Meat', distanceKm: 0.4, te: 'ఫ్రెష్ స్కిన్‌లెస్ కోడి కూర (1kg)', en: 'Tender Skinless Chicken Curry Cut', mrp: 220, offlinePrice: 250, quantity: 1, weightKg: 1.0, eta: '12m', trustScore: 99, img: 'https://unsplash.com' },
  { itemId: 'f1', hubId: 'hf1', hubName: 'Royal Bawarchi Dum Kitchen', category: 'FOOD_ROADSIDE_BANDI', catLabel: 'Biryani & Food', distanceKm: 1.1, te: 'హైదరాబాదీ చికెన్ దమ్ బిర్యానీ', en: 'Hyderabadi Chicken Dum Biryani', mrp: 240, offlinePrice: 290, quantity: 1, weightKg: 0.8, eta: '17m', trustScore: 98, img: 'https://unsplash.com' },
  { itemId: 'd1', hubId: 'hd1', hubName: 'Vijaya Fresh Dairy & Eggs', category: 'KIRANA_STAPLES', catLabel: 'Dairy & Eggs', distanceKm: 0.45, te: 'ఫ్రెష్ పాలు (1L) + 12 ఫామ్ గుడ్లు', en: 'Full Cream Milk + 12 Farm Eggs', mrp: 138, quantity: 1, weightKg: 1.8, eta: '12m', trustScore: 99, img: 'https://unsplash.com' },
    { itemId: 'k1', hubId: 'hk1', hubName: 'DMart-Parity Super Kirana Hub', category: 'KIRANA_STAPLES', catLabel: 'Rice & Atta', distanceKm: 0.6, te: 'సోనా మసూరి బియ్యం (5kg) + ఆటా', en: 'Aged Sona Masoori Rice + Wheat Atta', mrp: 495, offlinePrice: 560, quantity: 1, weightKg: 7.0, eta: '15m', trustScore: 99, img: 'https://unsplash.com' },
  { itemId: 'k2', hubId: 'hk1', hubName: 'DMart-Parity Super Kirana Hub', category: 'KIRANA_STAPLES', catLabel: 'Oil & Masala', distanceKm: 0.6, te: 'ఫ్రీడమ్ సన్‌ఫ్లవర్ ఆయిల్ (1L) + మసాలా', en: 'Freedom Sunflower Oil + Spice Pack', mrp: 215, offlinePrice: 245, quantity: 1, weightKg: 1.5, eta: '15m', trustScore: 99, img: 'https://unsplash.com' },
  { itemId: 's1', hubId: 'hs1', hubName: 'ChillZone Snacks & Cold Drinks', category: 'KIRANA_STAPLES', catLabel: 'Snacks & Drinks', distanceKm: 0.8, te: 'చిప్స్, బిస్కెట్లు & కూల్ డ్రింక్స్', en: 'Party Chips, Biscuits & Chilled Cola', mrp: 190, offlinePrice: 220, quantity: 1, weightKg: 2.2, eta: '14m', trustScore: 98, img: 'https://unsplash.com' },
  { itemId: 'p1', hubId: 'hp1', hubName: 'Apollo-Grade 24x7 Pharmacy', category: 'PHARMACY_HARDWARE', catLabel: 'Pharmacy', distanceKm: 0.5, te: 'ఎమర్జెన్సీ ఫస్ట్-ఎయిడ్ & మందుల కిట్', en: 'Complete Fever & First-Aid Kit', mrp: 185, quantity: 1, weightKg: 0.3, eta: '12m', trustScore: 100, img: 'https://unsplash.com' },
  { itemId: 'pc1', hubId: 'hpc1', hubName: 'Glow & Luxe Personal Care', category: 'LIFESTYLE_BOOKS_BAGS', catLabel: 'Personal Care', distanceKm: 1.9, te: 'హెర్బల్ ఫేస్ వాష్ & షాంపూ కిట్', en: 'Herbal Face Wash & Shampoo Combo', mrp: 399, offlinePrice: 490, quantity: 1, weightKg: 1.1, eta: '18m', trustScore: 98, img: 'https://unsplash.com' },
  { itemId: 'hc1', hubId: 'hk1', hubName: 'DMart-Parity Home Cleaning', category: 'KIRANA_STAPLES', catLabel: 'Home & Cleaning', distanceKm: 0.6, te: 'సర్ఫ్ లిక్విడ్ (1L) & ఫ్లోర్ క్లీనర్', en: 'Liquid Detergent + Floor Cleaner', mrp: 340, offlinePrice: 395, quantity: 1, weightKg: 2.1, eta: '15m', trustScore: 99, img: 'https://unsplash.com' },
  { itemId: 'bc1', hubId: 'hp1', hubName: 'LittleStars Baby Care Hub', category: 'KIRANA_STAPLES', catLabel: 'Baby Care', distanceKm: 1.4, te: 'బేబీ డైపర్స్ (M-42) & వైప్స్', en: 'Ultra-Soft Baby Diapers + Wipes', mrp: 499, offlinePrice: 599, quantity: 1, weightKg: 1.4, eta: '16m', trustScore: 99, img: 'https://unsplash.com' },
  { itemId: 'e1', hubId: 'he1', hubName: 'Pragnapur Flagship Mobiles (4.2km)', category: 'HIGH_VALUE_ELECTRONICS', catLabel: 'Mobiles & Tech', distanceKm: 4.2, te: '5G ఫ్లాగ్‌షిప్ స్మార్ట్‌ఫోన్ (OTP)', en: '5G Pro Smartphone (Open-Box OTP)', mrp: 20000, offlinePrice: 22499, quantity: 1, weightKg: 0.4, eta: '24m', trustScore: 99, img: 'https://unsplash.com' },
  { itemId: 'fs1', hubId: 'hfs1', hubName: 'Siddipet Road Shoes & Bags (6.2km)', category: 'LIFESTYLE_BOOKS_BAGS', catLabel: 'Fashion & Shoes', distanceKm: 6.2, te: 'రన్నింగ్ షూస్ & ట్రావెల్ బ్యాగ్', en: 'Aero-Mesh Running Shoes & Bag', mrp: 1299, offlinePrice: 1799, quantity: 1, weightKg: 1.1, eta: '27m', trustScore: 98, img: 'https://unsplash.com' },
  { itemId: 'bp1', hubId: 'hbp1', hubName: 'Kshetra Books & Pooja Plaza (7.2km)', category: 'LIFESTYLE_BOOKS_BAGS', catLabel: 'Books & Pooja', distanceKm: 7.2, te: 'స్టూడెంట్ బుక్స్ + పూజా సామగ్రి', en: 'Books Set + Complete Pooja Box', mrp: 650, offlinePrice: 780, quantity: 1, weightKg: 1.6, eta: '28m', trustScore: 99, img: 'https://unsplash.com' },
];
