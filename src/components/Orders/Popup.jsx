import React from "react";
import { IoCloseOutline } from "react-icons/io5";
import {
    FaCartShopping,
    FaUser,
    FaBoxOpen,
} from "react-icons/fa6";

const Popup = ({ orderPopup, setOrderPopup }) => {
    const handleSubmit = (e) => {
        e.preventDefault();

        alert("✅ Your order has been sent successfully!\n\nWe will contact you via email as soon as possible.");

        setOrderPopup(false);
    };

    const handleReview = (e) => {
        e.preventDefault();

        alert("✅ You sent your review!.");

        setOrderPopup(false);
    };

    if (!orderPopup) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">

            <div className="relative w-full max-w-lg rounded-3xl bg-white dark:bg-gray-900 shadow-2xl border border-gray-200 dark:border-gray-700 p-8 animate-[fadeIn_.3s_ease]">

                <button onClick={() => setOrderPopup(false)} className="absolute right-5 top-5 text-red-500 hover:text-red-600 hover:rotate-90 transition duration-300">
                    <IoCloseOutline size={34} />
                </button>

                <div className="text-center mb-8">

                    <FaCartShopping className="mx-auto text-5xl text-orange-500 mb-4" />

                    <h1 className="text-4xl font-extrabold text-orange-500">
                        Place Your Order
                    </h1>

                    <p className="text-gray-500 dark:text-gray-400 mt-2">
                        Fill in the form below and we'll contact you shortly.
                    </p>

                </div>


                <h1 className='text-center justify-center text-2xl font-bold text-orange-500 mb-11'>Order Products</h1>


                <form onSubmit={handleSubmit} className="space-y-5">

                    <div className="flex items-center rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 px-4">

                        <FaBoxOpen className="text-gray-400 mr-3" />

                        <input type="text" placeholder="Product Name" required className="w-full bg-transparent py-4 outline-none text-gray-800 dark:text-white" />

                    </div>


                    <textarea rows="4" placeholder="Your notes (optional)" className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-4 outline-none resize-none text-gray-800 dark:text-white" />


                    <div className="flex gap-4 pt-2">

                        <button type="button" onClick={() => setOrderPopup(false)} className="flex-1 py-3 rounded-xl border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 font-semibold transition">Cancel</button>

                        <button type="submit" className="flex-1 flex items-center justify-center gap-3 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold shadow-lg hover:scale-105 transition duration-300">
                            <FaCartShopping />
                            Submit Order
                        </button>

                    </div>

                </form>


                <h1 className='text-center justify-center text-2xl font-bold text-orange-500 mb-11 mt-11'>Send Your Reviews</h1>


                <form className="space-y-5 mt-11 mb-11" onSubmit={handleReview}>

                    <div className="flex items-center rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 px-4">

                        <FaBoxOpen className="text-gray-400 mr-3" />

                        <input type="text" placeholder="Your Review" required className="w-full bg-transparent py-4 outline-none text-gray-800 dark:text-white" />

                    </div>


                    <textarea rows="4" placeholder="Your Reviews" className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-4 outline-none resize-none text-gray-800 dark:text-white" />


                    <div className="flex gap-4 pt-2">

                        <button type="button" onClick={() => setOrderPopup(false)} className="flex-1 py-3 rounded-xl border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 font-semibold transition">Cancel</button>

                        <button type="submit" className="flex-1 flex items-center justify-center gap-3 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold shadow-lg hover:scale-105 transition duration-300">
                            <FaUser />
                            Submit Review
                        </button>

                    </div>

                </form>
            </div>
        </div>
    );
};

export default Popup;