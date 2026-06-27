import { useParams, Link } from 'react-router-dom';
import dictionary from '../data/dictionary.json';
import { DictionaryWord } from '../type';

export default function WordDetail() {
    const { wordId } = useParams<{ wordId: string }>();
    const words = dictionary as DictionaryWord[];

    const currentWord = words.find((item) => item.id === wordId);

    if (!currentWord) {
        return (
            <div className="min-h-screen p-8 flex flex-col items-center justify-center text-center">
                <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-4">Word not found!</h2>
                <Link to="/" className="text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 transition-colors">← Back to Dictionary</Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen p-8 max-w-3xl mx-auto pt-20">
            <Link to="/" className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 mb-8 transition-colors group">
                <span className="group-hover:-translate-x-1 transition-transform inline-block mr-2">←</span>
                Back to Dictionary
            </Link>

            <article className="bg-white/50 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl p-8 md:p-12 backdrop-blur-sm shadow-2xl transition-colors">
                <h2 className="font-serif text-5xl md:text-6xl text-slate-900 dark:text-white mb-6 border-b border-black/10 dark:border-white/10 pb-6 transition-colors">
                    {currentWord.word}
                </h2>

                <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed mb-8 transition-colors">
                    {currentWord.definition}
                </p>

                {currentWord.project && (
                    <div className="bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 rounded-xl p-6 mt-8 transition-colors">
                        <h3 className="text-sm uppercase tracking-widest text-blue-600 dark:text-blue-400 font-semibold mb-2">Related Project</h3>
                        <p className="text-2xl text-slate-800 dark:text-white mb-4 transition-colors">{currentWord.project.name}</p>
                        <a
                            href={currentWord.project.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-medium px-6 py-2 rounded-lg transition-colors"
                        >
                            View Project →
                        </a>
                    </div>
                )}
            </article>
        </div>
    );
}
