import { Storage } from '@ionic/storage';

// Create a singleton Storage instance and ensure it's ready before use
const storage = new Storage();
const storageReady = storage.create().then(() => storage);

export async function setPreference<T = unknown>(key: string, value: T): Promise<void> {
  const store = await storageReady;
  await store.set(key, value as any);
}

export async function getPreference<T = unknown>(key: string): Promise<T | null> {
  const store = await storageReady;
  return (await store.get(key)) as T | null;
}

export async function removePreference(key: string): Promise<void> {
  const store = await storageReady;
  await store.remove(key);
}

export async function clearPreferences(): Promise<void> {
  const store = await storageReady;
  await store.clear();
}
