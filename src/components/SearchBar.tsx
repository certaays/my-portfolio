import { useMemo } from 'react';
import Fuse from 'fuse.js';
import { DictionaryWord } from '../type';

type SearchBarProps = {
    words: DictionaryWord[];
    query: string;
    setQuery: (val: string) => void;
    onSelectWord: (id: string) => void;
};

export default function SearchBar({ words, query, setQuery, onSelectWord }: SearchBarProps) {
    const fuse = useMemo(() => new Fuse(words, {
        keys: [
            { name: 'word', weight: 3 },
            { name: 'definition', weight: 1 }
        ],
        threshold: 0.4,
        distance: 50
    }), [words]);

    // If there is NO query, return an empty array (don't show all words)
    const results = query
        ? fuse.search(query).map(result => result.item)
        : [];

    return (
        <div className="mt-8 w-full">
            <input
                type="text"
                placeholder='Coba cari: "Database"...'
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full p-4 text-center text-lg rounded-xl border border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 text-black dark:text-slate-200 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all shadow-lg mb-8 italic"
            />

            {/* Only show this results container if the user is typing something */}
            {query && (
                <div className="flex flex-col gap-3">
                    {results.length === 0 && <p className="text-slate-700 dark:text-slate-400 text-center">No words found for "{query}".</p>}

                    {results.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => onSelectWord(item.id)}
                            className="flex justify-between items-center text-left w-full p-6 rounded-xl border border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-md hover:bg-white/80 dark:hover:bg-white/10 hover:border-black/20 dark:hover:border-white/20 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/10 dark:hover:shadow-black/50 transition-all duration-300 group"
                        >
                            <strong className="font-serif text-2xl text-black dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                {item.word}
                            </strong>
                            {item.project && (
                                <span className="text-sm text-slate-700 dark:text-slate-400 bg-black/5 dark:bg-black/30 px-3 py-1 rounded-full border border-black/10 dark:border-white/5 transition-colors">
                                    ★ Has Project
                                </span>
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
