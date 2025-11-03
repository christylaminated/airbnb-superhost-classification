'use client';

import { Mood } from '@/types/journal';
import { getMoodEmoji } from '@/lib/utils';

interface MoodSelectorProps {
  selectedMood?: Mood;
  onSelect: (mood: Mood) => void;
}

const moods: Mood[] = ['happy', 'sad', 'neutral', 'excited', 'anxious', 'grateful', 'angry', 'peaceful'];

export default function MoodSelector({ selectedMood, onSelect }: MoodSelectorProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
        How are you feeling?
      </label>
      <div className="flex flex-wrap gap-2">
        {moods.map((mood) => (
          <button
            key={mood}
            type="button"
            onClick={() => onSelect(mood)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              selectedMood === mood
                ? 'bg-blue-600 text-white shadow-md scale-105'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {getMoodEmoji(mood)} {mood}
          </button>
        ))}
      </div>
    </div>
  );
}
