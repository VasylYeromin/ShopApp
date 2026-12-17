import React from "react";
import {
    FaArrowRight,
    FaTruck,
    FaShieldHalved,
    FaHeadset,
    FaBagShopping,
    FaStar,
    FaTag,
} from "react-icons/fa6";

import BannerImg from "../../assets/women/women2.jpg";
import ProductImg from "../../assets/shirt/shirt.png";
import CollectionImg from "../../assets/hero/women4.jpg";

const CATEGORIES = [
    "Summer T-Shirts",
    "Summer Shoes",
    "Summer Hats",
    "Summer Toys",
    "Summer Sales",
];

const BENEFITS = [
    {
        id: "delivery",
        Icon: FaTruck,
        title: "Fast Delivery",
        description: "Quick and reliable delivery to your doorstep.",
    },
    {
        id: "security",
        Icon: FaShieldHalved,
        title: "Secure Shopping",
        description: "Shop with confidence and secure payments.",
    },
    {
        id: "support",
        Icon: FaHeadset,
        title: "Customer Support",
        description: "We're always ready to help you.",
    },
];

const Banner = ({ handleOrderPopup }) => {
    const handleShop = () => {
        handleOrderPopup?.();
    };

    return (
        <section className="bg-gray-50 dark:bg-gray-950 py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
            <div className="max-w-7xl mx-auto">

                <div className="relative bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-lg border border-gray-100 dark:border-gray-800">
                    <div className="grid grid-cols-1 lg:grid-cols-2">

                        <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
                            <span className="flex items-center gap-2 text-orange-500 font-bold uppercase tracking-widest text-sm mb-5">
                                <FaTag />
                                Welcome to SHOPZONE
                            </span>

                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight mb-6">
                                Discover Your
                                <span className="block text-orange-500">
                                    Perfect Style
                                </span>
                            </h1>

                            <p className="text-gray-500 dark:text-gray-400 text-base sm:text-lg leading-relaxed mb-8 max-w-lg">
                                Explore our collection of fashionable clothing,
                                accessories, and everyday essentials. Find products
                                that match your personality, style, and lifestyle.
                            </p>

                            <div className="mb-9">
                                <h2 className="text-gray-900 dark:text-white font-semibold text-base mb-4">
                                    Explore Our Categories
                                </h2>

                                <div className="flex flex-wrap gap-2">
                                    {CATEGORIES.map((category) => (
                                        <span
                                            key={category}
                                            className="px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-sm font-medium hover:bg-orange-500 hover:text-white transition-colors duration-300 cursor-default"
                                        >
                                            {category}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-4">
                                <button
                                    type="button"
                                    onClick={handleShop}
                                    className="flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-bold px-7 py-4 rounded-xl shadow-lg hover:shadow-orange-500/30 transition-all duration-300 active:scale-95 cursor-pointer"
                                >
                                    <FaBagShopping />
                                    Shop Collection
                                    <FaArrowRight />
                                </button>

                                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                                    <FaStar className="text-yellow-400" />
                                    <span>Quality products, better shopping</span>
                                </div>
                            </div>
                        </div>

                        <div className="relative min-h-[350px] lg:min-h-[600px] bg-orange-50 dark:bg-gray-800 overflow-hidden">
                            <img
                                src={BannerImg}
                                alt="SHOPZONE fashion collection"
                                className="absolute inset-0 w-full h-full object-cover"
                            />

                            <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-black/20" />

                            <div className="absolute bottom-7 left-5 right-5 sm:left-8 sm:right-auto sm:w-80 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md rounded-2xl p-4 shadow-xl flex items-center gap-4">
                                <div className="w-20 h-20 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0">
                                    <img
                                        src={ProductImg}
                                        alt="Featured shirt"
                                        className="w-full h-full object-contain p-2"
                                    />
                                </div>

                                <div>
                                    <span className="text-orange-500 text-xs font-bold uppercase tracking-wider">
                                        Featured Collection
                                    </span>

                                    <h3 className="text-gray-900 dark:text-white font-bold text-lg mt-1">
                                        Casual Fashion
                                    </h3>

                                    <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                                        Style meets comfort
                                    </p>
                                </div>
                            </div>

                            <div className="absolute top-7 right-7 w-24 h-24 rounded-full bg-orange-500 text-white flex flex-col items-center justify-center shadow-xl rotate-12 pointer-events-none">
                                <span className="text-2xl font-bold">NEW</span>
                                <span className="text-xs font-semibold uppercase">
                                    Collection
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
                    {BENEFITS.map(({ id, Icon, title, description }) => (
                        <div
                            key={id}
                            className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-6 flex items-start gap-5 shadow-sm hover:shadow-lg transition-all duration-300"
                        >
                            <div className="w-14 h-14 rounded-xl bg-orange-100 dark:bg-orange-500/10 text-orange-500 flex items-center justify-center text-2xl shrink-0">
                                <Icon />
                            </div>

                            <div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                                    {title}
                                </h3>

                                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                                    {description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="relative mt-10 rounded-3xl overflow-hidden bg-gray-900 min-h-[280px] flex items-center">
                    <img
                        src={CollectionImg}
                        alt="SHOPZONE new collection"
                        className="absolute inset-0 w-full h-full object-cover opacity-30"
                    />

                    <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/80 to-transparent" />

                    <div className="relative z-10 p-8 sm:p-12 max-w-2xl">
                        <span className="text-orange-400 font-bold uppercase tracking-widest text-sm">
                            SHOPZONE Collection
                        </span>

                        <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-4">
                            Find Something You'll Love
                        </h2>

                        <p className="text-gray-300 leading-relaxed mb-7">
                            Discover new arrivals and explore products selected
                            to make your everyday shopping experience better.
                        </p>

                        <button
                            type="button"
                            onClick={handleShop}
                            className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-bold px-7 py-3.5 rounded-xl transition-all duration-300 cursor-pointer"
                        >
                            Start Shopping
                            <FaArrowRight />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;