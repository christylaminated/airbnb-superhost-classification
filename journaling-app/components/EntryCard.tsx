'use client';

import Link from 'next/link';
import { JournalEntry } from '@/types/journal';
import { formatDate, formatTime, getMoodEmoji, getMoodColor, truncateText, getWordCount } from '@/lib/utils';

interface EntryCardProps {
  entry: JournalEntry;
}

export default function EntryCard({ entry }: EntryCardProps) {
  return (
    <Link href={`/entry/${entry.id}`}>
      <div className="block p-6 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-200 hover:border-blue-300 dark:hover:border-blue-600">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
              {entry.title || 'Untitled Entry'}
            </h3>
            <div className="flex items-center space-x-3 text-sm text-gray-500 dark:text-gray-400">
              <span>{formatDate(entry.createdAt)}</span>
              <span>•</span>
              <span>{formatTime(entry.createdAt)}</span>
              <span>•</span>
              <span>{getWordCount(entry.content)} words</span>
            </div>
          </div>
          {entry.mood && (
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${getMoodColor(entry.mood)}`}>
              {getMoodEmoji(entry.mood)} {entry.mood}
            </div>
          )}
        </div>

        <p className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">
          {truncateText(entry.content, 200)}
        </p>

        {entry.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {entry.tags.map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
