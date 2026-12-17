import React, { useState, useEffect } from "react";
import { FaSun, FaMoon } from "react-icons/fa6";

const DarkMode = () => {
    const [theme, setTheme] = useState(() => {
        try {
            return localStorage.getItem("theme") || "light";
        } catch {
            return "light";
        }
    });

    useEffect(() => {
        const root = document.documentElement;

        if (theme === "dark") {
            root.classList.add("dark");
            root.style.colorScheme = "dark";
        } else {
            root.classList.remove("dark");
            root.style.colorScheme = "light";
        }

        try {
            localStorage.setItem("theme", theme);
        } catch {

        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    };

    const isDark = theme === "dark";

    return (
        <section>

            <h1 className='text-center justify-center font-bold text-4xl'>Change Theme</h1>

            <details className='text-center justify-center text-2xl font-bold cursor-pointer mt-11 mb-11'>

        <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            aria-pressed={isDark}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="mt-11 group relative inline-flex h-11 w-20 items-center rounded-full bg-orange-100/80 dark:bg-gray-800 p-1.5 border border-orange-200 dark:border-gray-700 shadow-inner hover:border-orange-400 dark:hover:border-orange-500/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 transition-colors duration-300 cursor-pointer"
        >

            <span className="flex w-full items-center justify-between px-1.5 text-xs">
                <FaSun
                    className={`transition-opacity duration-300 ${
                        isDark ? "text-gray-500 opacity-50" : "opacity-0"
                    }`}
                />
                <FaMoon
                    className={`transition-opacity duration-300 ${
                        isDark ? "opacity-0" : "text-orange-400 opacity-60"
                    }`}
                />
            </span>

            <span
                className={`absolute left-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-gray-950 shadow-md ring-1 ring-black/5 dark:ring-white/10 transition-all duration-300 ease-out group-hover:scale-105 group-active:scale-95 ${
                    isDark ? "translate-x-9" : "translate-x-0"
                }`}
            >
                {isDark ? (
                    <FaMoon className="text-sm text-yellow-400 transition-transform duration-300 rotate-0" />
                ) : (
                    <FaSun className="text-sm text-orange-500 transition-transform duration-300 group-hover:rotate-45" />
                )}
            </span>

        </button>

            </details>

        </section>
    );
};

export default DarkMode;