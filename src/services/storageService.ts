// Local Secure Storage Service
const memoryStorage = new Map<string, string>();

export const storageService = {
  async setItem(key: string, value: string): Promise<void> {
    memoryStorage.set(key, value);
  },

  async getItem(key: string): Promise<string | null> {
    return memoryStorage.get(key) || null;
  },

  async removeItem(key: string): Promise<void> {
    memoryStorage.delete(key);
  },

  async clear(): Promise<void> {
    memoryStorage.clear();
  },
};
