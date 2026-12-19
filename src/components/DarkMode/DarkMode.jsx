
import React, { useState, useEffect } from "react";

import {
    FaSun,
    FaMoon,
    FaPalette,
    FaCheck,
    FaRegLightbulb,
    FaEye,
} from "react-icons/fa";

const DarkMode = () => {

    const [theme, setTheme] = useState(() => {
        try {
            return localStorage.getItem("theme") === "dark"
                ? "dark"
                : "light";
        } catch {
            return "light";
        }
    });

    const isDark = theme === "dark";

    useEffect(() => {

        const root = document.documentElement;

        root.classList.toggle("dark", isDark);
        root.style.colorScheme = theme;

        try {
            localStorage.setItem("theme", theme);
        } catch {

        }

    }, [theme]);


    const changeTheme = (newTheme) => {
        setTheme(newTheme);
    };


    const themeOptions = [
        {
            id: "light",
            name: "Light Mode",
            description: "A clean and bright appearance.",
            icon: FaSun,
            iconColor: "text-orange-500",
            iconBackground: "bg-orange-100",
            previewBackground: "bg-gray-100",
            previewCard: "bg-white",
            previewText: "bg-gray-300",
        },
        {
            id: "dark",
            name: "Dark Mode",
            description: "A comfortable experience in low light.",
            icon: FaMoon,
            iconColor: "text-indigo-500",
            iconBackground: "bg-indigo-100",
            previewBackground: "bg-gray-900",
            previewCard: "bg-gray-800",
            previewText: "bg-gray-600",
        },
    ];

    return (
        <section className="min-h-screen bg-gray-50 dark:bg-gray-950 px-4 py-10 sm:px-8 transition-colors duration-300">

            <div className="max-w-5xl mx-auto">

                <div className="mb-10">

                    <div className="flex items-center gap-2 text-orange-500 text-sm font-semibold mb-3">
                        <FaPalette />
                        SHOPZONE SETTINGS
                    </div>

                    <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                        Appearance Settings
                    </h1>

                    <p className="text-gray-500 dark:text-gray-400 mt-3 max-w-2xl leading-relaxed">
                        Personalize your ShopZone experience by choosing
                        the appearance that works best for you.
                    </p>

                </div>

                <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-7 shadow-sm mb-8">

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">

                        <div className="flex items-center gap-4">

                            <div className="w-14 h-14 shrink-0 flex items-center justify-center rounded-2xl bg-orange-50 dark:bg-orange-500/10 text-orange-500 text-2xl">
                                {isDark ? <FaMoon /> : <FaSun />}
                            </div>

                            <div>

                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                                    Currently selected
                                </p>

                                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                    {isDark ? "Dark Appearance" : "Light Appearance"}
                                </h2>

                            </div>

                        </div>


                        <div className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-full bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 text-sm font-semibold">

                            <FaCheck />

                            Active Theme

                        </div>

                    </div>

                </div>

                <div className="mb-8">

                    <div className="mb-5">

                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                            Choose Your Theme
                        </h2>

                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            Select your preferred website appearance.
                        </p>

                    </div>


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        {themeOptions.map((option) => {

                            const Icon = option.icon;
                            const selected = theme === option.id;

                            return (

                                <button
                                    key={option.id}
                                    type="button"
                                    onClick={() => changeTheme(option.id)}
                                    aria-pressed={selected}
                                    className={`relative text-left rounded-2xl border-2 p-5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${selected ? "border-orange-500 bg-orange-50/40 dark:bg-orange-500/5" : "border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-orange-300 dark:hover:border-orange-700"}`}>

                                    <div className="flex items-center justify-between mb-5">

                                        <div className="flex items-center gap-3">

                                            <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-lg ${option.iconBackground} ${option.iconColor}`}>
                                                <Icon />
                                            </div>

                                            <div>

                                                <h3 className="font-bold text-gray-900 dark:text-white">
                                                    {option.name}
                                                </h3>

                                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                                    {option.description}
                                                </p>

                                            </div>

                                        </div>


                                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${ selected ? "border-orange-500 bg-orange-500 text-white" : "border-gray-300 dark:border-gray-600" }`}>
                                            {selected && <FaCheck className="text-xs" /> }
                                        </div>

                                    </div>


                                    <div className={`rounded-xl p-4 border border-gray-200/70 dark:border-gray-700/50 ${option.previewBackground}`}>

                                        <div className="flex items-center gap-2 mb-4">

                                            <div className="w-7 h-7 rounded-lg bg-orange-500 flex items-center justify-center text-white text-xs font-bold">
                                                S
                                            </div>

                                            <div className={`h-2 w-20 rounded-full ${option.previewText}`} />

                                            <div className="ml-auto w-6 h-6 rounded-full bg-orange-500/20" />

                                        </div>


                                        <div className="grid grid-cols-2 gap-3">

                                            <div className={`${option.previewCard} rounded-lg p-3 shadow-sm`}>

                                                <div className={`w-7 h-2 rounded-full ${option.previewText} mb-3`} />

                                                <div className="w-12 h-4 rounded bg-orange-500/80" />

                                            </div>


                                            <div className={`${option.previewCard} rounded-lg p-3 shadow-sm`}>

                                                <div className={`w-8 h-2 rounded-full ${option.previewText} mb-3`} />

                                                <div className="w-12 h-4 rounded bg-orange-500/30" />

                                            </div>

                                        </div>

                                    </div>

                                    <div className="flex items-center justify-between mt-4">

                                        <span className="text-xs text-gray-400">
                                            {option.id === "light" ? "Bright interface" : "Low-light interface"}
                                        </span>

                                        <span className={`text-xs font-semibold ${selected ? "text-orange-500" : "text-gray-400"}`}>
                                            {selected ? "Selected" : "Select theme"}
                                        </span>

                                    </div>

                                </button>

                            );

                        })}

                    </div>

                </div>

                <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-7 shadow-sm mb-8">

                    <div className="flex items-center gap-3 mb-5">

                        <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-500/10 text-orange-500 flex items-center justify-center">
                            <FaEye />
                        </div>

                        <div>

                            <h2 className="font-bold text-gray-900 dark:text-white">
                                Live Appearance Preview
                            </h2>

                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                Preview of your selected interface theme.
                            </p>

                        </div>

                    </div>


                    <div className={`rounded-xl border p-5 transition-colors duration-300 ${isDark ? "bg-gray-950 border-gray-800" : "bg-gray-50 border-gray-200"}`}>

                        <div className="flex items-center justify-between gap-3 mb-5">

                            <div className="flex items-center gap-2">

                                <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center text-white font-bold">
                                    S
                                </div>

                                <span className={`font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
                                    ShopZone
                                </span>

                            </div>


                            <div className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${isDark ? "bg-gray-800 text-gray-300" : "bg-white text-gray-600 border border-gray-200"}`}>
                                Preview
                            </div>

                        </div>


                        <div className={`rounded-xl p-5 ${isDark ? "bg-gray-900 border border-gray-800" : "bg-white border border-gray-200"}`}>

                            <p className={`text-xs font-semibold mb-2 ${isDark ? "text-orange-400" : "text-orange-500"}`}>
                                WELCOME BACK
                            </p>

                            <h3 className={`text-xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
                                Your Shopping Experience
                            </h3>

                            <p className={`text-sm mt-2 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                                A simple and comfortable interface for browsing ShopZone.
                            </p>

                            <button type="button" className="mt-5 px-5 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold transition-colors">
                                Explore ShopZone
                            </button>

                        </div>

                    </div>

                </div>

                <div className="bg-orange-50 dark:bg-orange-500/5 border border-orange-100 dark:border-orange-500/20 rounded-2xl p-5 sm:p-6">

                    <div className="flex items-start gap-4">

                        <div className="w-10 h-10 shrink-0 rounded-xl bg-orange-100 dark:bg-orange-500/10 text-orange-500 flex items-center justify-center">
                            <FaRegLightbulb />
                        </div>

                        <div>

                            <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                                Your Appearance Preferences
                            </h3>

                            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                Your selected theme is applied immediately
                                throughout ShopZone and saved automatically
                                in your browser. Your preference will remain
                                available when you return to the website.
                            </p>

                        </div>

                    </div>

                </div>

                <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-800 text-center">

                    <p className="text-sm text-gray-400">
                        SHOPZONE Appearance Settings · Personalize Your Experience
                    </p>

                </div>

            </div>

        </section>
    );
};

export default DarkMode;