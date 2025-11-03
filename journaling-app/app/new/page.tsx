'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mood } from '@/types/journal';
import { storage } from '@/lib/storage';
import { generateId } from '@/lib/utils';
import MoodSelector from '@/components/MoodSelector';
import TagInput from '@/components/TagInput';

export default function NewEntry() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [mood, setMood] = useState<Mood | undefined>(undefined);
  const [tags, setTags] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!content.trim()) {
      alert('Please write something in your entry');
      return;
    }

    setIsSaving(true);

    const newEntry = {
      id: generateId(),
      title: title.trim() || 'Untitled Entry',
      content: content.trim(),
      date: new Date().toISOString(),
      mood,
      tags,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    storage.addEntry(newEntry);
    
    setTimeout(() => {
      router.push('/');
    }, 100);
  };

  const handleCancel = () => {
    if (content.trim() || title.trim()) {
      if (confirm('Are you sure you want to discard this entry?')) {
        router.push('/');
      }
    } else {
      router.push('/');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          New Entry
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Capture your thoughts and feelings
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Title (optional)
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Give your entry a title..."
            className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
          />
        </div>

        <div>
          <label htmlFor="content" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Your thoughts
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind today?"
            rows={12}
            className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 resize-none"
          />
          <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            {content.trim().split(/\s+/).filter(word => word.length > 0).length} words
          </div>
        </div>

        <MoodSelector selectedMood={mood} onSelect={setMood} />

        <TagInput tags={tags} onTagsChange={setTags} />

        <div className="flex justify-end space-x-4 pt-4">
          <button
            type="button"
            onClick={handleCancel}
            className="px-6 py-3 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSaving ? 'Saving...' : 'Save Entry'}
          </button>
        </div>
      </form>
    </div>
  );
}
