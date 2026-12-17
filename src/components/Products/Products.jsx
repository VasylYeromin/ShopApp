
import React, { useState } from "react";

import Img1 from "../../assets/hero/women.png";
import Img2 from "../../assets/hero/women2.jpg";
import Img3 from "../../assets/hero/women3.jpg";
import Img4 from "../../assets/hero/women4.jpg";

import {
    FaShoppingCart,
    FaHeart,
    FaStar,
    FaSearch,
    FaRegHeart,
    FaCheck,
    FaTimes,
} from "react-icons/fa";

import { MdFavorite } from "react-icons/md";

const ProductsData = [
    {
        id: 1,
        img: Img1,
        title: "Women Ethnic",
        category: "Clothing",
        rating: 5.0,
        color: "White",
        price: 1299,
        oldPrice: 1599,
        aosDelay: "0",
    },
    {
        id: 2,
        img: Img2,
        title: "Women Western",
        category: "Clothing",
        rating: 4.5,
        color: "Red",
        price: 1499,
        oldPrice: 1899,
        aosDelay: "100",
    },
    {
        id: 3,
        img: Img3,
        title: "Classic Goggles",
        category: "Accessories",
        rating: 4.7,
        color: "Brown",
        price: 899,
        oldPrice: 1199,
        aosDelay: "200",
    },
    {
        id: 4,
        img: Img4,
        title: "Printed T-Shirt",
        category: "Clothing",
        rating: 4.4,
        color: "Yellow",
        price: 699,
        oldPrice: 899,
        aosDelay: "300",
    },
];

const Products = ({ handleOrderPopup }) => {
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [cart, setCart] = useState([]);
    const [wishlist, setWishlist] = useState([]);
    const [notification, setNotification] = useState("");

    const categories = ["All", "Clothing", "Accessories"];

    const filteredProducts = ProductsData.filter((product) => {
        const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase());

        const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    const addToCart = (product) => {
        setCart((previousCart) => {
            const existingProduct = previousCart.find(
                (item) => item.id === product.id
            );

            if (existingProduct) {
                return previousCart.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }

            return [...previousCart, { ...product, quantity: 1 }];
        });

        setNotification(`${product.title} added to your cart!`);
    };

    const toggleWishlist = (product) => {
        const isSaved = wishlist.includes(product.id);

        if (isSaved) {
            setWishlist((previous) =>
                previous.filter((id) => id !== product.id)
            );
            setNotification(`${product.title} removed from wishlist.`);
        } else {
            setWishlist((previous) => [...previous, product.id]);
            setNotification(`${product.title} added to wishlist!`);
        }
    };

    const cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const wishlistCount = wishlist.length;

    return (
        <section className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white py-14 px-4 sm:px-8 transition-colors duration-300">

            <div className="max-w-7xl mx-auto">

                {notification && (
                    <div className="fixed top-24 right-5 z-50 max-w-sm flex items-center gap-3 bg-white dark:bg-gray-900 border border-green-200 dark:border-green-900 shadow-xl rounded-xl px-5 py-4">
                        <FaCheck className="text-green-500 text-lg shrink-0" />

                        <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                            {notification}
                        </p>

                        <button
                            type="button"
                            onClick={() => setNotification("")}
                            className="text-gray-400 hover:text-red-500 ml-2"
                            aria-label="Close notification"
                        >
                            <FaTimes />
                        </button>
                    </div>
                )}


                <div className="text-center mb-12">
                    <p className="text-orange-500 font-bold tracking-widest text-sm uppercase mb-3">
                        Discover Your Style
                    </p>

                    <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                        New <span className="text-orange-500">Arrivals</span>
                    </h1>

                    <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
                        Explore our latest collection and discover products
                        selected especially for your everyday style.
                    </p>
                </div>


                <div className="grid grid-cols-2 gap-4 mb-8 max-w-md mx-auto sm:mx-0 sm:ml-auto">
                    <div className="flex items-center gap-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4">
                        <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900 flex items-center justify-center text-orange-500">
                            <FaShoppingCart />
                        </div>

                        <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                Cart Items
                            </p>
                            <p className="font-bold text-lg">{cartCount}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4">
                        <div className="w-10 h-10 rounded-lg bg-pink-100 dark:bg-pink-900 flex items-center justify-center text-pink-500">
                            <FaHeart />
                        </div>

                        <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                Wishlist
                            </p>
                            <p className="font-bold text-lg">
                                {wishlistCount}
                            </p>
                        </div>
                    </div>
                </div>


                <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 mb-10 shadow-sm">
                    <div className="flex flex-col md:flex-row gap-5 md:items-center md:justify-between">

                        <div className="relative w-full md:max-w-md">
                            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search products..."
                                className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 dark:focus:ring-orange-900 transition"
                            />
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    type="button"
                                    onClick={() => setSelectedCategory(category)}
                                    className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${selectedCategory === category ? "bg-orange-500 text-white shadow-md shadow-orange-200 dark:shadow-none" : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-orange-100 dark:hover:bg-gray-700"}`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>


                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-2xl font-bold">
                            Featured Products
                        </h2>

                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            Find something you will love.
                        </p>
                    </div>

                    <span className="text-sm text-gray-500 dark:text-gray-400">
                        {filteredProducts.length} products
                    </span>
                </div>


                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                        {filteredProducts.map((product) => {
                            const isWishlisted = wishlist.includes(product.id);

                            return (
                                <div
                                    key={product.id}
                                    className="group bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                                >

                                    <div className="relative h-72 bg-gray-100 dark:bg-gray-800 overflow-hidden">

                                        <img
                                            src={product.img}
                                            alt={product.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />

                                        <span className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                                            NEW
                                        </span>

                                        <button
                                            type="button"
                                            onClick={() => toggleWishlist(product)}
                                            className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center shadow-md transition ${isWishlisted ? "bg-pink-500 text-white" : "bg-white text-gray-500 hover:text-pink-500"}`}
                                            aria-label={
                                                isWishlisted
                                                    ? "Remove from wishlist"
                                                    : "Add to wishlist"
                                            }
                                        >
                                            {isWishlisted ? (
                                                <MdFavorite className="text-xl" />
                                            ) : (
                                                <FaRegHeart className="text-lg" />
                                            )}
                                        </button>

                                        <div className="absolute bottom-4 left-4 bg-white dark:bg-gray-900 text-orange-500 text-xs font-bold px-3 py-1.5 rounded-full shadow">
                                            {product.category}
                                        </div>
                                    </div>


                                    <div className="p-5">

                                        <div className="flex items-center justify-between mb-3">
                                            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                                                {product.color}
                                            </span>

                                            <div className="flex items-center gap-1 text-yellow-500 text-sm">
                                                <FaStar />
                                                <span className="font-bold text-gray-700 dark:text-gray-200">
                                                    {product.rating.toFixed(1)}
                                                </span>
                                            </div>
                                        </div>

                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 group-hover:text-orange-500 transition">
                                            {product.title}
                                        </h3>

                                        <div className="flex items-center gap-3 mb-5">
                                            <span className="text-xl font-bold text-orange-500">
                                                ₴{product.price}
                                            </span>

                                            <span className="text-sm text-gray-400 line-through">
                                                ₴{product.oldPrice}
                                            </span>
                                        </div>


                                        <div className="flex gap-2">

                                            <button
                                                type="button"
                                                onClick={() => addToCart(product)}
                                                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm transition shadow-sm"
                                            >
                                                <FaShoppingCart />
                                                Add to Cart
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => toggleWishlist(product)}
                                                className={`w-12 rounded-xl border flex items-center justify-center transition ${isWishlisted ? "bg-pink-50 dark:bg-pink-950 border-pink-300 dark:border-pink-800 text-pink-500" : "bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-500 hover:text-pink-500 hover:border-pink-300"}`}
                                                aria-label="Toggle wishlist"
                                            >
                                                <FaHeart />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800">
                        <FaSearch className="text-4xl text-gray-300 dark:text-gray-600 mx-auto mb-5" />

                        <h3 className="text-xl font-bold mb-2">
                            No products found
                        </h3>

                        <p className="text-gray-500 dark:text-gray-400 mb-6">
                            Try another search or select a different category.
                        </p>

                        <button
                            type="button"
                            onClick={() => {
                                setSearch("");
                                setSelectedCategory("All");
                            }}
                            className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold transition"
                        >
                            Reset Filters
                        </button>
                    </div>
                )}


                <div className="mt-16 bg-orange-500 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden">
                    <div className="relative z-10 max-w-xl">
                        <p className="text-orange-100 uppercase tracking-widest text-sm font-bold mb-3">
                            SHOPZONE COLLECTION
                        </p>

                        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                            Find Your New Favorite Style
                        </h2>

                        <p className="text-orange-50 mb-6">
                            Explore our collection and discover something
                            special for your wardrobe.
                        </p>

                        <button
                            type="button"
                            onClick={() => {
                                setSearch("");
                                setSelectedCategory("All");
                                window.scrollTo({
                                    top: 0,
                                    behavior: "smooth",
                                });
                            }}
                            className="bg-white text-orange-600 px-6 py-3 rounded-xl font-bold hover:bg-orange-50 transition"
                        >
                            Explore Products
                        </button>
                    </div>

                    <div className="absolute -right-10 -bottom-24 w-72 h-72 rounded-full border-4 border-orange-300 opacity-30" />
                    <div className="absolute -right-2 -bottom-16 w-52 h-52 rounded-full border-4 border-orange-200 opacity-30" />
                </div>

            </div>
        </section>
    );
};

export default Products;