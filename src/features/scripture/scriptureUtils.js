import verses from "../../data/verses.seed.json";
import { isStGabrielDay } from "../../lib/ethiopianCalendar";

export function getDayOfYear(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.floor(diff / oneDay);
}

export function getWeekOfYear(date = new Date()) {
  return Math.floor(getDayOfYear(date) / 7);
}

export function getDailyVerse(date = new Date()) {
  const gabrielVerses = verses.filter((v) => v.category === "gabriel");

  if (isStGabrielDay(date) && gabrielVerses.length > 0) {
    const idx = getDayOfYear(date) % gabrielVerses.length;
    return gabrielVerses[idx];
  }

  const idx = getDayOfYear(date) % verses.length;
  return verses[idx];
}

export function getWeeklyVerse(date = new Date()) {
  const psalms = verses.filter((v) => v.category === "psalm");
  if (!psalms.length) return verses[0];
  const idx = getWeekOfYear(date) % psalms.length;
  return psalms[idx];
}

export function getAllVerses() {
  return verses;
}

export function getVersesByCategory(category) {
  if (!category || category === "all") return verses;
  return verses.filter((v) => v.category === category);
}