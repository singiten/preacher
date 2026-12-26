import localforage from "localforage";

// Dedicated IndexedDB store for offline audio blobs
const audioStore = localforage.createInstance({
  name: "preacher-audio",
  storeName: "mezmur_blobs",
});

export async function isAudioDownloaded(id) {
  try {
    const blob = await audioStore.getItem(id);
    return !!blob;
  } catch {
    return false;
  }
}

export async function downloadAudioOffline(id, url) {
  const existing = await audioStore.getItem(id);
  if (existing) return existing;

  const response = await fetch(url);
  if (!response.ok) throw new Error("Failed to fetch audio");
  const blob = await response.blob();
  await audioStore.setItem(id, blob);
  return blob;
}

export async function getOfflineAudioUrl(id) {
  const blob = await audioStore.getItem(id);
  if (!blob) return null;
  return URL.createObjectURL(blob);
}

export async function removeOfflineAudio(id) {
  await audioStore.removeItem(id);
}

export async function clearAllOfflineAudio() {
  await audioStore.clear();
}

export async function getOfflineAudioSizeMB() {
  let totalBytes = 0;
  await audioStore.iterate((blob) => {
    if (blob && typeof blob.size === "number") {
      totalBytes += blob.size;
    }
  });
  return (totalBytes / (1024 * 1024)).toFixed(2);
}