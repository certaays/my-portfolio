import { useState, useEffect } from 'react';
import dictionary from '../data/dictionary.json';
import { DictionaryWord } from '../type';
import SearchBar from '../components/SearchBar';
import AlphabetIndex from '../components/AlphabetIndex';
import WordDetail from './WordDetail';

export default function Home() {
    const words = dictionary as DictionaryWord[];

    // Our States
    const [query, setQuery] = useState('');
    const [randomWord, setRandomWord] = useState<DictionaryWord | null>(null);
    const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
    const [selectedWordId, setSelectedWordId] = useState<string | null>(null);

    useEffect(() => {
        if (words.length > 0) {
            pickRandomWord();
        }
    }, []);

    const pickRandomWord = () => {
        const randomIndex = Math.floor(Math.random() * words.length);
        setRandomWord(words[randomIndex]);
    };

    // Filter words based on the selected letter
    const wordsForSelectedLetter = selectedLetter
        ? words.filter(w => w.word.charAt(0).toUpperCase() === selectedLetter)
        : [];

    return (
        <div className="min-h-screen p-8 max-w-2xl mx-auto flex flex-col pt-24 items-center w-full">

            <header className="text-center mb-10">
                <h1 className="font-serif text-5xl text-black dark:text-white mb-2 tracking-tight transition-colors">
                    Certa Yustitia.
                </h1>
                <p className="text-slate-700 dark:text-slate-400 text-sm italic font-serif transition-colors">
                    [sɒft-weər en-juh-neer] · noun
                </p>
            </header>

            {/* When typing in Search, we clear the selected letter so they don't clash */}
            <SearchBar
                words={words}
                query={query}
                setQuery={(q) => { setQuery(q); setSelectedLetter(null); }}
                onSelectWord={(id) => setSelectedWordId(id)}
            />

            {selectedWordId ? (
                <WordDetail wordId={selectedWordId} onBack={() => setSelectedWordId(null)} />
            ) : !query && (
                <>

                    <div className="flex flex-wrap justify-center mt-2 mb-8 gap-3">
                        {[
                            { path: 'about', label: 'About Me' },
                            { path: 'tech_stack', label: 'Tech Stack' },
                            { path: 'language', label: 'Language' },
                            { path: 'learning', label: 'Learning' },
                            { path: 'projects', label: 'Projects' },
                        ].map((item) => (
                            <div key={item.path} className="flex items-center px-6 py-2 rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 text-slate-800 dark:text-slate-300 text-sm transition-colors">
                                <button onClick={() => setSelectedWordId(item.path)} className="hover:text-blue-500 dark:hover:text-white transition-colors">
                                    <strong>{item.label}</strong>
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Pass the state to the index */}
                    <AlphabetIndex
                        words={words}
                        selectedLetter={selectedLetter}
                        onSelectLetter={(letter) => {
                            // If they click the same letter again, it deselects it!
                            setSelectedLetter(prev => prev === letter ? null : letter);
                        }}
                    />

                    {/* Render the filtered list if a letter is clicked! */}
                    {selectedLetter && (
                        <div className="w-full flex flex-col gap-3 mt-4">
                            <h3 className="text-slate-700 dark:text-slate-400 mb-2 border-b border-black/10 dark:border-white/10 pb-2 transition-colors">
                                Kata dengan awalan "{selectedLetter}":
                            </h3>
                            {wordsForSelectedLetter.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => setSelectedWordId(item.id)}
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
                </>
            )}

        </div>
    );
}
