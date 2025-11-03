# 📔 My Journal - Personal Journaling App

A beautiful, modern journaling application built with Next.js, React, TypeScript, and Tailwind CSS. Capture your thoughts, track your moods, and organize your memories with ease.

## ✨ Features

### Core Functionality
- **Create & Edit Entries** - Write journal entries with titles and rich content
- **Mood Tracking** - Track your emotional state with 8 different moods (happy, sad, neutral, excited, anxious, grateful, angry, peaceful)
- **Tag System** - Organize entries with custom tags for easy categorization
- **Search** - Quickly find entries by searching through titles, content, and tags
- **Filter by Tags** - View all entries associated with a specific tag

### User Experience
- **Beautiful UI** - Clean, minimalist design with smooth animations
- **Dark Mode** - Automatic dark mode support based on system preferences
- **Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- **Statistics Dashboard** - Track your journaling streak, total entries, and words written
- **Export Functionality** - Export all your entries as JSON for backup

### Data Management
- **Local Storage** - All data is stored locally in your browser
- **Auto-save** - Changes are saved immediately
- **Privacy First** - Your journal entries never leave your device

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed on your system
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd journaling-app
```

2. Install dependencies (if not already installed):
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:3000
```

### Building for Production

To create an optimized production build:

```bash
npm run build
```

To start the production server:

```bash
npm start
```

## 📱 Usage

### Creating a New Entry
1. Click the "New Entry" button in the header
2. Add a title (optional)
3. Write your thoughts in the content area
4. Select your current mood
5. Add tags to categorize your entry
6. Click "Save Entry"

### Viewing Entries
- All entries are displayed on the home page in chronological order
- Click on any entry card to view the full entry

### Editing an Entry
1. Open an entry by clicking on it
2. Click the "Edit Entry" button
3. Make your changes
4. Click "Save Changes"

### Searching & Filtering
- Use the search bar to find entries by keywords
- Click on any tag to filter entries by that tag
- Click the tag again to clear the filter

### Exporting Your Data
- Click the "Export All" button on the home page
- Your entries will be downloaded as a JSON file
- Keep this file as a backup of your journal

## 🛠️ Technology Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Font:** Inter (Google Fonts)
- **Storage:** Browser localStorage API
- **State Management:** React Hooks

## 📂 Project Structure

```
journaling-app/
├── app/
│   ├── entry/[id]/
│   │   └── page.tsx          # Individual entry view/edit page
│   ├── new/
│   │   └── page.tsx          # New entry creation page
│   ├── layout.tsx            # Root layout with header
│   ├── page.tsx              # Home page with entry list
│   └── globals.css           # Global styles
├── components/
│   ├── EntryCard.tsx         # Entry preview card component
│   ├── Header.tsx            # Navigation header
│   ├── MoodSelector.tsx      # Mood selection component
│   ├── SearchBar.tsx         # Search input component
│   ├── Stats.tsx             # Statistics dashboard
│   └── TagInput.tsx          # Tag input component
├── lib/
│   ├── storage.ts            # localStorage utilities
│   └── utils.ts              # Helper functions
├── types/
│   └── journal.ts            # TypeScript type definitions
└── public/                   # Static assets
```

## 🎨 Features in Detail

### Mood Tracking
Track your emotional state with 8 different moods:
- 😊 Happy
- 😢 Sad
- 😐 Neutral
- 🤩 Excited
- 😰 Anxious
- 🙏 Grateful
- 😠 Angry
- 😌 Peaceful

### Statistics
- **Total Entries:** Count of all journal entries
- **Day Streak:** Consecutive days you've journaled
- **Words Written:** Total word count across all entries

### Tag System
- Add multiple tags to each entry
- Tags are automatically collected and displayed
- Click any tag to filter entries
- Tags help organize and categorize your thoughts

## 🔒 Privacy & Data

- All data is stored locally in your browser using localStorage
- No data is sent to any server
- Your journal entries are completely private
- Export your data regularly for backup purposes

## 🌙 Dark Mode

The app automatically adapts to your system's color scheme preference:
- Light mode for daytime journaling
- Dark mode for comfortable nighttime writing

## 📝 Tips for Journaling

1. **Be Consistent** - Try to write every day to build a habit
2. **Be Honest** - Your journal is a safe space for your true thoughts
3. **Use Tags** - Organize entries by themes, projects, or topics
4. **Track Moods** - Notice patterns in your emotional state over time
5. **Export Regularly** - Keep backups of your journal entries

## 🤝 Contributing

This is a personal journaling app. Feel free to fork and customize it for your own needs!

## 📄 License

This project is open source and available for personal use.

## 🙏 Acknowledgments

Built with modern web technologies to provide a seamless journaling experience.

---

**Happy Journaling! 📝✨**
