'use client';

import { JournalEntry } from '@/types/journal';
import { calculateStreak } from '@/lib/utils';

interface StatsProps {
  entries: JournalEntry[];
}

export default function Stats({ entries }: StatsProps) {
  const streak = calculateStreak(entries);
  const totalEntries = entries.length;
  const totalWords = entries.reduce((sum, entry) => {
    return sum + entry.content.trim().split(/\s+/).filter(word => word.length > 0).length;
  }, 0);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white">
        <div className="text-3xl font-bold mb-1">{totalEntries}</div>
        <div className="text-blue-100 text-sm">Total Entries</div>
      </div>
      <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white">
        <div className="text-3xl font-bold mb-1">{streak}</div>
        <div className="text-purple-100 text-sm">Day Streak 🔥</div>
      </div>
      <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 text-white">
        <div className="text-3xl font-bold mb-1">{totalWords.toLocaleString()}</div>
        <div className="text-green-100 text-sm">Words Written</div>
      </div>
    </div>
  );
}
