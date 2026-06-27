import { DictionaryWord } from '../type';

type AlphabetIndexProps = {
    words: DictionaryWord[];
    selectedLetter: string | null;
    onSelectLetter: (letter: string) => void;
};

export default function AlphabetIndex({ words, selectedLetter, onSelectLetter }: AlphabetIndexProps) {
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

    const availableLetters = new Set(
        words.map(item => item.word.charAt(0).toUpperCase())
    );

    return (
        <div className="flex flex-wrap justify-center gap-2 max-w-xl mx-auto mt-12 mb-8">
            {alphabet.map(letter => {
                const isAvailable = availableLetters.has(letter);
                const isActive = selectedLetter === letter;

                return (
                    <button
                        key={letter}
                        disabled={!isAvailable}
                        onClick={() => {
                            if (isAvailable) onSelectLetter(letter);
                        }}
                        className={`w-10 h-10 flex items-center justify-center rounded-lg text-sm transition-all duration-300 ${!isAvailable
                                ? 'text-slate-400 dark:text-slate-700 cursor-not-allowed'
                                : isActive
                                    ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30 font-bold' // Highlight active letter
                                    : 'border border-black/10 dark:border-white/20 text-black dark:text-slate-200 hover:bg-black/5 dark:hover:bg-white/10 hover:border-black/20 dark:hover:border-white/40 cursor-pointer hover:shadow-lg'
                            }`}
                    >
                        {letter}
                    </button>
                );
            })}
        </div>
    );
}
