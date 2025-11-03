import { JournalEntry, Mood } from '@/types/journal';

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const formatDate = (timestamp: number): string => {
  const date = new Date(timestamp);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const formatTime = (timestamp: number): string => {
  const date = new Date(timestamp);
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
};

export const formatRelativeDate = (timestamp: number): string => {
  const now = Date.now();
  const diff = now - timestamp;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
  if (days < 365) return `${Math.floor(days / 30)} months ago`;
  return `${Math.floor(days / 365)} years ago`;
};

export const getMoodEmoji = (mood?: Mood): string => {
  const moodMap: Record<Mood, string> = {
    happy: '😊',
    sad: '😢',
    neutral: '😐',
    excited: '🤩',
    anxious: '😰',
    grateful: '🙏',
    angry: '😠',
    peaceful: '😌',
  };
  return mood ? moodMap[mood] : '';
};

export const getMoodColor = (mood?: Mood): string => {
  const colorMap: Record<Mood, string> = {
    happy: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    sad: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    neutral: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
    excited: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
    anxious: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    grateful: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    angry: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    peaceful: 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200',
  };
  return mood ? colorMap[mood] : '';
};

export const calculateStreak = (entries: JournalEntry[]): number => {
  if (entries.length === 0) return 0;

  const sortedEntries = [...entries].sort((a, b) => b.createdAt - a.createdAt);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let streak = 0;
  let currentDate = today.getTime();

  for (const entry of sortedEntries) {
    const entryDate = new Date(entry.createdAt);
    entryDate.setHours(0, 0, 0, 0);
    const entryTime = entryDate.getTime();

    if (entryTime === currentDate || entryTime === currentDate - 86400000) {
      streak++;
      currentDate = entryTime - 86400000;
    } else {
      break;
    }
  }

  return streak;
};

export const getWordCount = (text: string): number => {
  return text.trim().split(/\s+/).filter(word => word.length > 0).length;
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
};
