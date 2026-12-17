
import React from "react";
import logo from "../../assets/hero/logo.png";

import {
    FaFacebookF,
    FaInstagram,
    FaDiscord,
    FaSteam,
    FaTelegram,
    FaTiktok,
    FaTwitch,
    FaLocationDot,
    FaPhone,
    FaEnvelope,
    FaArrowRight,
    FaHeart,
    FaCreditCard,
    FaTruckFast,
    FaShieldHalved
} from "react-icons/fa6";

const FooterLinks = [
    {
        title: "Explore",
        links: [
            { name: "Home", link: "/" },
            { name: "About Us", link: "/#about" },
            { name: "Products", link: "/#products" },
            { name: "Top Rated", link: "/#top-rated" },
            { name: "Contact", link: "/#contact" }
        ]
    },
    {
        title: "Categories",
        links: [
            { name: "Accounts", link: "/#accounts" },
            { name: "Women Wear", link: "/#women-wear" },
            { name: "Winter Collection", link: "/#winter" },
            { name: "Accessories", link: "/#accessories" },
            { name: "Special Offers", link: "/#offers" }
        ]
    },
    {
        title: "Customer Service",
        links: [
            { name: "Help Center", link: "/#help" },
            { name: "Shipping Information", link: "/#shipping" },
            { name: "Returns & Refunds", link: "/#returns" },
            { name: "Privacy Policy", link: "/#privacy" },
            { name: "Terms & Conditions", link: "/#terms" }
        ]
    }
];

const SocialLinks = [
    {
        icon: FaFacebookF,
        name: "Facebook",
        link: "#"
    },
    {
        icon: FaInstagram,
        name: "Instagram",
        link: "#"
    },
    {
        icon: FaDiscord,
        name: "Discord",
        link: "#"
    },
    {
        icon: FaTelegram,
        name: "Telegram",
        link: "#"
    },
    {
        icon: FaTiktok,
        name: "TikTok",
        link: "#"
    },
    {
        icon: FaSteam,
        name: "Steam",
        link: "#"
    },
    {
        icon: FaTwitch,
        name: "Twitch",
        link: "#"
    }
];

const Footer = () => {
    return (
        <footer className="bg-[#faf8f5] dark:bg-[#171615] transition-colors duration-300">

            <div className="border-y border-gray-200 dark:border-gray-800">

                <div className="max-w-7xl mx-auto px-6 py-8">

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">

                        <div className="flex items-center justify-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-500/10 flex items-center justify-center">
                                <FaTruckFast className="text-orange-500 text-xl" />
                            </div>

                            <div>
                                <h3 className="font-bold text-gray-800 dark:text-white">
                                    Fast Delivery
                                </h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Convenient shopping
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center justify-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-500/10 flex items-center justify-center">
                                <FaShieldHalved className="text-orange-500 text-xl" />
                            </div>

                            <div>
                                <h3 className="font-bold text-gray-800 dark:text-white">
                                    Secure Shopping
                                </h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Safe shopping experience
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center justify-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-500/10 flex items-center justify-center">
                                <FaHeart className="text-orange-500 text-xl" />
                            </div>

                            <div>
                                <h3 className="font-bold text-gray-800 dark:text-white">
                                    Customer First
                                </h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Your satisfaction matters
                                </p>
                            </div>
                        </div>

                    </div>

                </div>

            </div>

            <div className="max-w-7xl mx-auto px-6 pt-16 pb-12">

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12">

                    <div className="lg:col-span-2">

                        <a
                            href="/"
                            className="inline-flex items-center gap-3 mb-6"
                        >
                            <img
                                src={logo}
                                alt="SHOPZONE Logo"
                                className="w-14 h-14 object-contain"
                            />

                            <span className="text-3xl font-black tracking-tight text-gray-900 dark:text-white">
                                SHOP
                                <span className="text-orange-500">
                                    ZONE
                                </span>
                            </span>
                        </a>

                        <p className="text-gray-500 dark:text-gray-400 text-sm leading-7 max-w-sm mb-7">
                            Discover a world of amazing products, unique
                            collections and exclusive deals. Everything
                            you need, all in one place.
                        </p>

                        <div>
                            <h3 className="text-sm font-bold text-gray-800 dark:text-white mb-4">
                                FOLLOW OUR COMMUNITY
                            </h3>

                            <div className="flex flex-wrap gap-3">

                                {SocialLinks.map((social) => {
                                    const Icon = social.icon;

                                    return (
                                        <a
                                            key={social.name}
                                            href={social.link}
                                            aria-label={social.name}
                                            title={social.name}
                                            className="w-10 h-10 rounded-xl flex items-center justify-center bg-white dark:bg-[#292524] border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-orange-500 hover:border-orange-500 hover:text-white hover:-translate-y-1 transition-all duration-300 shadow-sm"
                                        >
                                            <Icon className="text-base" />
                                        </a>
                                    );
                                })}

                            </div>
                        </div>

                    </div>

                    {FooterLinks.map((section) => (
                        <div key={section.title}>

                            <h3 className="text-base font-bold text-gray-900 dark:text-white mb-6">
                                {section.title}
                            </h3>

                            <ul className="space-y-4">

                                {section.links.map((item) => (
                                    <li key={item.name}>

                                        <a
                                            href={item.link}
                                            className="group inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-orange-500 transition-colors duration-300"
                                        >
                                            <span className="w-0 h-0.5 bg-orange-500 group-hover:w-3 transition-all duration-300"></span>

                                            {item.name}
                                        </a>

                                    </li>
                                ))}

                            </ul>

                        </div>
                    ))}

                </div>


                <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800">

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                        <div className="flex items-center gap-4">
                            <div className="w-11 h-11 rounded-xl bg-orange-100 dark:bg-orange-500/10 flex items-center justify-center">
                                <FaLocationDot className="text-orange-500" />
                            </div>

                            <div>
                                <p className="text-xs text-gray-400 mb-1">
                                    OUR LOCATION
                                </p>

                                <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                                    Online Shopping Store
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="w-11 h-11 rounded-xl bg-orange-100 dark:bg-orange-500/10 flex items-center justify-center">
                                <FaEnvelope className="text-orange-500" />
                            </div>

                            <div>
                                <p className="text-xs text-gray-400 mb-1">
                                    EMAIL SUPPORT
                                </p>

                                <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                                    support@shopzone.com
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="w-11 h-11 rounded-xl bg-orange-100 dark:bg-orange-500/10 flex items-center justify-center">
                                <FaPhone className="text-orange-500" />
                            </div>

                            <div>
                                <p className="text-xs text-gray-400 mb-1">
                                    CUSTOMER SUPPORT
                                </p>

                                <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                                    Online Assistance
                                </p>
                            </div>
                        </div>

                    </div>

                </div>

            </div>


            <div className="bg-white dark:bg-[#201e1c] border-t border-gray-200 dark:border-gray-800">

                <div className="max-w-7xl mx-auto px-6 py-6">

                    <div className="flex flex-col md:flex-row items-center justify-between gap-5">

                        <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
                            © {new Date().getFullYear()}{" "}
                            <span className="font-bold text-orange-500">
                                SHOPZONE
                            </span>
                            . All rights reserved.
                        </p>


                        <div className="flex items-center gap-3 text-gray-400">

                            <FaCreditCard className="text-2xl" />

                            <span className="text-xs font-semibold tracking-wide">
                                SAFE & SECURE PAYMENTS
                            </span>

                        </div>

                        <a
                            href="/"
                            className="flex items-center gap-2 text-sm font-semibold text-gray-500 dark:text-gray-400 hover:text-orange-500 transition-colors"
                        >
                            Back to top
                            <FaArrowRight className="-rotate-90" />
                        </a>

                    </div>

                </div>

            </div>

        </footer>
    );
};

export default Footer;