import { JournalEntry } from '@/types/journal';

const STORAGE_KEY = 'journal_entries';

export const storage = {
  getEntries: (): JournalEntry[] => {
    if (typeof window === 'undefined') return [];
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return [];
    }
  },

  saveEntries: (entries: JournalEntry[]): void => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  },

  addEntry: (entry: JournalEntry): void => {
    const entries = storage.getEntries();
    entries.unshift(entry);
    storage.saveEntries(entries);
  },

  updateEntry: (id: string, updates: Partial<JournalEntry>): void => {
    const entries = storage.getEntries();
    const index = entries.findIndex(e => e.id === id);
    if (index !== -1) {
      entries[index] = { ...entries[index], ...updates, updatedAt: Date.now() };
      storage.saveEntries(entries);
    }
  },

  deleteEntry: (id: string): void => {
    const entries = storage.getEntries();
    const filtered = entries.filter(e => e.id !== id);
    storage.saveEntries(filtered);
  },

  getEntry: (id: string): JournalEntry | undefined => {
    const entries = storage.getEntries();
    return entries.find(e => e.id === id);
  },

  searchEntries: (query: string): JournalEntry[] => {
    const entries = storage.getEntries();
    const lowerQuery = query.toLowerCase();
    return entries.filter(
      e =>
        e.title.toLowerCase().includes(lowerQuery) ||
        e.content.toLowerCase().includes(lowerQuery) ||
        e.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    );
  },

  getEntriesByTag: (tag: string): JournalEntry[] => {
    const entries = storage.getEntries();
    return entries.filter(e => e.tags.includes(tag));
  },

  getAllTags: (): string[] => {
    const entries = storage.getEntries();
    const tagSet = new Set<string>();
    entries.forEach(e => e.tags.forEach(tag => tagSet.add(tag)));
    return Array.from(tagSet).sort();
  },

  exportEntries: (): string => {
    const entries = storage.getEntries();
    return JSON.stringify(entries, null, 2);
  },

  importEntries: (jsonString: string): boolean => {
    try {
      const entries = JSON.parse(jsonString);
      if (Array.isArray(entries)) {
        storage.saveEntries(entries);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error importing entries:', error);
      return false;
    }
  },
};
