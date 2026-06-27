import { useEffect, useState } from 'react';

export default function ThemeToggle() {
    // We default to true (Dark Mode) since that's what we built!
    const [isDark, setIsDark] = useState(true);

    useEffect(() => {
        // Check if the user already chose light mode in the past
        const storedTheme = localStorage.getItem('theme');
        if (storedTheme === 'light') {
            setIsDark(false);
            document.documentElement.classList.remove('dark');
        } else {
            document.documentElement.classList.add('dark');
        }
    }, []);

    const toggleTheme = () => {
        if (isDark) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
            setIsDark(false);
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
            setIsDark(true);
        }
    };

    return (
        <button
            onClick={toggleTheme}
            className="fixed top-6 right-6 p-3 rounded-full bg-slate-200 dark:bg-white/10 text-slate-800 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-white/20 transition-all z-50 shadow-lg"
            title="Toggle Theme"
        >
            {isDark ? '☀️ Light' : '🌙 Dark'}
        </button>
    );
}
