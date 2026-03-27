/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface RouteInfo {
  dist: string;
  dur: string;
  base: number;
  icon: string;
  type: string;
  color: string;
}

export interface Driver {
  name: string;
  rating: string;
  van: string;
  seats: number;
}

export interface PriceBreakdown {
  base: number;
  fee: number;
  total: number;
}

export interface Van {
  id: number;
  driver: Driver;
  time: string;
  seatsLeft: number;
  price: PriceBreakdown;
  route: RouteInfo;
  from: string;
  to: string;
  date: string;
}

export const ROUTES: Record<string, RouteInfo> = {
  'Tbilisi-Bakuriani': { dist: '180 km', dur: '2.5 hrs', base: 30, icon: '⛷', type: 'Ski Resort', color: '#1565c0' },
  'Tbilisi-Batumi': { dist: '370 km', dur: '6 hrs', base: 40, icon: '🌊', type: 'Black Sea', color: '#00838f' },
  'Tbilisi-Telavi': { dist: '95 km', dur: '2 hrs', base: 30, icon: '🍇', type: 'Wine Region', color: '#6a1b9a' },
  'Tbilisi-Zugdidi': { dist: '330 km', dur: '5.5 hrs', base: 34.09, icon: '🌲', type: 'West Georgia', color: '#2e7d32' },
  'Tbilisi-Kutaisi': { dist: '230 km', dur: '3.5 hrs', base: 30, icon: '🏛', type: 'Imereti Region', color: '#f57c00' },
  'Tbilisi-Mestia': { dist: '470 km', dur: '8.5 hrs', base: 40, icon: '🏔', type: 'Svaneti Mts.', color: '#0d47a1' },
  'Tbilisi-Gudauri': { dist: '120 km', dur: '2 hrs', base: 30, icon: '🏂', type: 'Ski Resort', color: '#c62828' },
  'Kutaisi-Batumi': { dist: '150 km', dur: '2.5 hrs', base: 25, icon: '🌊', type: 'Imereti-Adjara', color: '#00838f' },
  'Kutaisi-Zugdidi': { dist: '100 km', dur: '2 hrs', base: 20, icon: '🌲', type: 'West Georgia', color: '#2e7d32' },
  'Batumi-Zugdidi': { dist: '130 km', dur: '2.5 hrs', base: 25, icon: '🌊', type: 'Black Sea Coast', color: '#00838f' },
  'Kutaisi-Tbilisi': { dist: '230 km', dur: '3.5 hrs', base: 30, icon: '🏛', type: 'Imereti Region', color: '#f57c00' },
};

export const DRIVERS: Driver[] = [
  { name: 'Giorgi M.', rating: '★★★★★', van: 'Mercedes Sprinter', seats: 7 },
  { name: 'Lasha K.', rating: '★★★★☆', van: 'Ford Transit', seats: 7 },
  { name: 'Irakli D.', rating: '★★★★★', van: 'VW Crafter', seats: 7 },
  { name: 'Nino B.', rating: '★★★★☆', van: 'Iveco Daily', seats: 7 },
  { name: 'Sandro A.', rating: '★★★★★', van: 'Mercedes Sprinter', seats: 7 },
];

export const TIMES = ['06:00', '07:30', '08:00', '09:00', '10:30', '12:00', '13:30', '15:00', '17:00', '18:30'];

export const SEARCH_TIMES = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];

export const CITIES = ['Tbilisi', 'Batumi', 'Zugdidi', 'Mestia', 'Telavi', 'Bakuriani', 'Kutaisi', 'Gudauri'];

export const TRANSLATIONS = {
  en: {
    appName: "VANGO",
    tagline: "Premium Transfers Across Georgia",
    heroTitle: "WHEREVER YOU WANT,",
    heroTitleLine2: "WHENEVER YOU WANT.",
    heroSub: "Premium minibus transfers across Georgia. Choose your seat, pick your time, and travel.",
    from: "From",
    to: "To",
    date: "Date",
    time: "Time",
    passengers: "Passengers",
    findVans: "FIND VANS →",
    quick: "Quick:",
    allRoutes: "ALL",
    routes: "ROUTES",
    priceNote: "From Tbilisi · all prices include fees",
    availableVans: "Available Vans",
    vansFound: "vans found",
    vanFound: "van found",
    noVans: "No vans found for this route.",
    tryDifferent: "Try a different date or check back soon.",
    perSeat: "Per seat",
    inclFee: "fees included",
    bookSeat: "BOOK SEAT",
    bookRandom: "Book Random Seat",
    chooseSeat: "Choose Seat (+1 ₾)",
    reviewTrip: "Review your trip details before confirming",
    route: "Route",
    driver: "Driver",
    departure: "Departure",
    baseFare: "Base fare",
    serviceFee: "Service fees",
    total: "Total",
    seats: "Seats",
    phone: "Your Phone Number",
    email: "Your Email Address",
    cancel: "Cancel",
    confirmBooking: "Confirm Booking 🎉",
    bookingConfirmed: "✓ Booking confirmed! Driver will contact you soon.",
    chooseOrigin: "Choose origin",
    chooseDest: "Choose destination",
    flexible: "Flexible",
    seatsLeft: "seats left",
    tbilisi: "Tbilisi",
    batumi: "Batumi",
    zugdidi: "Zugdidi",
    mestia: "Mestia",
    telavi: "Telavi",
    bakuriani: "Bakuriani",
    kutaisi: "Kutaisi",
    gudauri: "Gudauri",
    skiResort: "Ski Resort",
    blackSea: "Black Sea",
    wineRegion: "Wine Region",
    westGeorgia: "West Georgia",
    imereti: "Imereti Region",
    svaneti: "Svaneti Mts.",
  },
  ka: {
    appName: "ვანგო",
    tagline: "პრემიუმ ტრანსფერები საქართველოში",
    heroTitle: "სადაც გინდა,",
    heroTitleLine2: "როცა გინდა.",
    heroSub: "პრემიუმ მიკროავტობუსების ტრანსფერები საქართველოში. აირჩიეთ ადგილი, დრო და იმგზავრეთ.",
    from: "საიდან",
    to: "სად",
    date: "თარიღი",
    time: "დრო",
    passengers: "მგზავრები",
    findVans: "ძებნა →",
    quick: "სწრაფი:",
    allRoutes: "ყველა",
    routes: "მარშრუტი",
    priceNote: "თბილისიდან · ფასები მოიცავს საკომისიოს",
    availableVans: "ხელმისაწვდომი ტრანსპორტი",
    vansFound: "მიკროავტობუსი მოიძებნა",
    vanFound: "მიკროავტობუსი მოიძებნა",
    noVans: "ამ მარშრუტზე ტრანსპორტი ვერ მოიძებნა.",
    tryDifferent: "სცადეთ სხვა თარიღი ან შეამოწმეთ მოგვიანებით.",
    perSeat: "ერთი ადგილი",
    inclFee: "მოიცავს საკომისიოს",
    bookSeat: "დაჯავშნა",
    bookRandom: "შემთხვევითი ადგილი",
    chooseSeat: "ადგილის არჩევა (+1 ₾)",
    reviewTrip: "გადაამოწმეთ მგზავრობის დეტალები დადასტურებამდე",
    route: "მარშრუტი",
    driver: "მძღოლი",
    departure: "გასვლა",
    baseFare: "ძირითადი ფასი",
    serviceFee: "მომსახურების საკომისიო",
    total: "ჯამი",
    seats: "ადგილები",
    phone: "თქვენი ტელეფონის ნომერი",
    email: "თქვენი ელ-ფოსტა",
    cancel: "გაუქმება",
    confirmBooking: "დაჯავშნის დადასტურება 🎉",
    bookingConfirmed: "✓ ჯავშანი დადასტურებულია! მძღოლი მალე დაგიკავშირდებათ.",
    chooseOrigin: "აირჩიეთ საწყისი წერტილი",
    chooseDest: "აირჩიეთ დანიშნულების ადგილი",
    flexible: "ნებისმიერი",
    seatsLeft: "თავისუფალი ადგილი",
    tbilisi: "თბილისი",
    batumi: "ბათუმი",
    zugdidi: "ზუგდიდი",
    mestia: "მესტია",
    telavi: "თელავი",
    bakuriani: "ბაკურიანი",
    kutaisi: "ქუთაისი",
    gudauri: "გუდაური",
    skiResort: "სათხილამურო კურორტი",
    blackSea: "შავი ზღვა",
    wineRegion: "ღვინის რეგიონი",
    westGeorgia: "დასავლეთ საქართველო",
    imereti: "იმერეთის რეგიონი",
    svaneti: "სვანეთის მთები",
  }
};

export function getRouteKey(from: string, to: string) {
  return `${from}-${to}`;
}

export function getRouteInfo(from: string, to: string): RouteInfo | null {
  const key1 = getRouteKey(from, to);
  const key2 = getRouteKey(to, from);
  
  if (ROUTES[key1]) return ROUTES[key1];
  if (ROUTES[key2]) return ROUTES[key2];
  
  // Fallback for any city pair to ensure "it works"
  if (from && to && from !== to) {
    return {
      dist: 'Variable',
      dur: '3-5 hrs',
      base: 35,
      icon: '🚐',
      type: 'Intercity',
      color: '#455a64'
    };
  }
  
  return null;
}

export function calculatePrice(base: number): PriceBreakdown {
  const fee = parseFloat((base * 0.10).toFixed(2));
  return {
    base,
    fee,
    total: parseFloat((base + fee).toFixed(2)),
  };
}

export function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}
