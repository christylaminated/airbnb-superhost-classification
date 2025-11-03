export type Mood = 'happy' | 'sad' | 'neutral' | 'excited' | 'anxious' | 'grateful' | 'angry' | 'peaceful';

export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
  mood?: Mood;
  tags: string[];
  createdAt: number;
  updatedAt: number;
}

export interface JournalStats {
  totalEntries: number;
  currentStreak: number;
  longestStreak: number;
  moodDistribution: Record<Mood, number>;
}
