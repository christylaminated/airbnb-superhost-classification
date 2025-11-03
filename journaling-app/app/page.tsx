'use client';

import { useState, useEffect } from 'react';
import { JournalEntry } from '@/types/journal';
import { storage } from '@/lib/storage';
import EntryCard from '@/components/EntryCard';
import SearchBar from '@/components/SearchBar';
import Stats from '@/components/Stats';

export default function Home() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [filteredEntries, setFilteredEntries] = useState<JournalEntry[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [allTags, setAllTags] = useState<string[]>([]);

  useEffect(() => {
    const loadedEntries = storage.getEntries();
    setEntries(loadedEntries);
    setFilteredEntries(loadedEntries);
    setAllTags(storage.getAllTags());
  }, []);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setSelectedTag(null);
    
    if (query.trim() === '') {
      setFilteredEntries(entries);
    } else {
      const results = storage.searchEntries(query);
      setFilteredEntries(results);
    }
  };

  const handleTagFilter = (tag: string) => {
    if (selectedTag === tag) {
      setSelectedTag(null);
      setFilteredEntries(entries);
      setSearchQuery('');
    } else {
      setSelectedTag(tag);
      setSearchQuery('');
      const results = storage.getEntriesByTag(tag);
      setFilteredEntries(results);
    }
  };

  const handleExport = () => {
    const data = storage.exportEntries();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `journal-entries-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Stats entries={entries} />

      <div className="mb-6">
        <SearchBar onSearch={handleSearch} />
      </div>

      {allTags.length > 0 && (
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => handleTagFilter(tag)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  selectedTag === tag
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          {searchQuery
            ? `Search results for "${searchQuery}"`
            : selectedTag
            ? `Entries tagged with #${selectedTag}`
            : 'All Entries'}
        </h2>
        {entries.length > 0 && (
          <button
            onClick={handleExport}
            className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Export All
          </button>
        )}
      </div>

      {filteredEntries.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📝</div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            {searchQuery || selectedTag ? 'No entries found' : 'No entries yet'}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {searchQuery || selectedTag
              ? 'Try a different search or filter'
              : 'Start your journaling journey by creating your first entry'}
          </p>
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredEntries.map((entry) => (
            <EntryCard key={entry.id} entry={entry} />
          ))}
        </div>
      )}
    </div>
  );
}
