import React, { useState } from "react";
import {
    FaStar,
    FaCartShopping,
    FaArrowRight,
    FaHeart,
} from "react-icons/fa6";

import Img1 from "../../assets/shirt/shirt.png";
import Img2 from "../../assets/shirt/shirt2.png";
import Img3 from "../../assets/shirt/shirt3.png";

const PRODUCTS_DATA = [
    {
        id: 1,
        img: Img1,
        title: "Casual Wear",
        category: "Men's Clothing",
        price: 45,
        oldPrice: 60,
        rating: 5,
        description: "Comfortable everyday clothing with a modern and stylish design.",
        badge: "Best Seller",
    },
    {
        id: 2,
        img: Img2,
        title: "Printed Shirt",
        category: "Casual Collection",
        price: 35,
        oldPrice: 50,
        rating: 4,
        description: "A stylish printed shirt that adds personality to your everyday look.",
        badge: "Popular",
    },
    {
        id: 3,
        img: Img3,
        title: "Classic Shirt",
        category: "New Collection",
        price: 55,
        oldPrice: 70,
        rating: 5,
        description: "A versatile shirt designed for comfort, quality, and timeless style.",
        badge: "New",
    },
];

const TopProducts = ({ handleOrderPopup }) => {
    const [wishlist, setWishlist] = useState([]);

    const toggleWishlist = (id) => {
        setWishlist((prev) => prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]);
    };

    const handleOrder = (product) => {
        handleOrderPopup?.(product);
    };

    return (
        <section className="bg-gray-50 dark:bg-gray-950 py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
            <div className="max-w-7xl mx-auto">

                <div className="text-center mb-14">
                    <span className="inline-block text-orange-500 font-semibold uppercase tracking-widest text-sm mb-3">
                        Our Selection
                    </span>

                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                        Top Products
                    </h2>

                    <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
                        Discover our most popular products, carefully selected
                        to bring style, comfort, and quality to your everyday life.
                    </p>

                    <div className="w-20 h-1 bg-orange-500 rounded-full mx-auto mt-6" />
                </div>


                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {PRODUCTS_DATA.map((product) => {
                        const isWishlisted = wishlist.includes(product.id);

                        return (
                            <article
                                key={product.id}
                                className="group bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                            >

                                <div className="relative bg-gray-100 dark:bg-gray-800 h-72 flex items-center justify-center overflow-hidden">

                                    <span className="absolute top-5 left-5 z-10 bg-orange-500 text-white text-xs font-bold px-4 py-2 rounded-full shadow-md">
                                        {product.badge}
                                    </span>


                                    <button
                                        type="button"
                                        onClick={() => toggleWishlist(product.id)}
                                        aria-pressed={isWishlisted}
                                        aria-label={
                                            isWishlisted
                                                ? `Remove ${product.title} from wishlist`
                                                : `Add ${product.title} to wishlist`
                                        }
                                        className={`absolute top-5 right-5 z-10 w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-all duration-300 cursor-pointer ${
                                            isWishlisted
                                                ? "bg-orange-500 text-white"
                                                : "bg-white dark:bg-gray-700 text-gray-500 dark:text-gray-200 hover:bg-orange-500 hover:text-white"
                                        }`}
                                    >
                                        <FaHeart />
                                    </button>

                                    <img
                                        src={product.img}
                                        alt={product.title}
                                        className="w-52 h-52 object-contain drop-shadow-lg group-hover:scale-110 transition-transform duration-500"
                                    />
                                </div>


                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-xs font-semibold uppercase tracking-wider text-orange-500">
                                            {product.category}
                                        </span>

                                        <div
                                            className="flex items-center gap-1"
                                            aria-label={`Rated ${product.rating} out of 5 stars`}
                                        >
                                            {Array.from({ length: 5 }).map((_, index) => (
                                                <FaStar
                                                    key={index}
                                                    className={`text-sm ${
                                                        index < product.rating
                                                            ? "text-yellow-400"
                                                            : "text-gray-300 dark:text-gray-600"
                                                    }`}
                                                />
                                            ))}
                                        </div>
                                    </div>

                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-orange-500 transition-colors">
                                        {product.title}
                                    </h3>

                                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-6">
                                        {product.description}
                                    </p>


                                    <div className="flex items-center justify-between gap-4 pt-5 border-t border-gray-100 dark:border-gray-800">
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-2xl font-bold text-gray-900 dark:text-white">
                                                    ${product.price}
                                                </span>

                                                <span className="text-sm text-gray-400 line-through">
                                                    ${product.oldPrice}
                                                </span>
                                            </div>

                                            <span className="text-xs text-green-600 dark:text-green-400 font-medium">
                                                Limited offer
                                            </span>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => handleOrder(product)}
                                            className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5 py-3 rounded-xl shadow-md hover:shadow-orange-500/30 transition-all duration-300 active:scale-95 cursor-pointer"
                                        >
                                            <FaCartShopping />
                                            <span>Order</span>
                                        </button>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>


                <div className="flex justify-center mt-12">
                    <button
                        type="button"
                        className="flex items-center gap-3 px-8 py-4 rounded-full border-2 border-orange-500 text-orange-500 font-bold hover:bg-orange-500 hover:text-white transition-all duration-300 group cursor-pointer"
                    >
                        Explore More
                        <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default TopProducts;