import { toEC, toGC } from "kenat";

export const ETHIOPIAN_MONTHS_AM = [
  "መስከረም", "ጥቅምት", "ኅዳር", "ታኅሣሥ", "ጥር", "የካቲት",
  "መጋቢት", "ሚያዝያ", "ግንቦት", "ሰኔ", "ሐምሌ", "ነሐሴ", "ጳጉሜን",
];

export const ETHIOPIAN_MONTHS_EN = [
  "Meskerem", "Tikimt", "Hidar", "Tahsas", "Tir", "Yekatit",
  "Megabit", "Miyazya", "Ginbot", "Sene", "Hamle", "Nehase", "Pagume",
];

export const ETHIOPIAN_WEEKDAYS_AM = [
  "እሑድ", "ሰኞ", "ማክሰኞ", "ረቡዕ", "ሐሙስ", "ዓርብ", "ቅዳሜ",
];

export const ETHIOPIAN_WEEKDAYS_EN = [
  "Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat",
];

export function gregorianToEthiopian(date = new Date()) {
  const res = toEC(date.getFullYear(), date.getMonth() + 1, date.getDate());
  return {
    year: res.year,
    month: res.month,
    day: res.day,
  };
}

export function ethiopianToGregorian(year, month, day) {
  const res = toGC(year, month, day);
  return new Date(res.year, res.month - 1, res.day);
}

export function daysInEthiopianMonth(year, month) {
  if (month <= 12) return 30;
  return year % 4 === 3 ? 6 : 5;
}

export function isStGabrielDay(date = new Date()) {
  const eth = gregorianToEthiopian(date);
  return eth.day === 19;
}

export function isKulubiGabriel(date = new Date()) {
  const eth = gregorianToEthiopian(date);
  return eth.month === 4 && eth.day === 19;
}

export function buildEthiopianMonthMatrix(ethYear, ethMonth) {
  const totalDays = daysInEthiopianMonth(ethYear, ethMonth);
  const firstGreg = ethiopianToGregorian(ethYear, ethMonth, 1);
  const startWeekday = firstGreg.getDay();

  const cells = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let d = 1; d <= totalDays; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }
  return weeks;
}

export function getTodayEthiopian() {
  return gregorianToEthiopian(new Date());
}

// Days remaining until the next 19th of an Ethiopian month
export function daysUntilNextGabriel(date = new Date()) {
  const eth = gregorianToEthiopian(date);
  if (eth.day === 19) return 0;
  if (eth.day < 19) return 19 - eth.day;
  // Next Ethiopian month's 19th
  const nextDay = 19;
  const totalDays = daysInEthiopianMonth(eth.year, eth.month);
  return (totalDays - eth.day) + nextDay;
}