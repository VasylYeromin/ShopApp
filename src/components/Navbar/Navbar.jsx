import React, { useState } from "react";
import {
    FaCartShopping,
    FaLock,
    FaEnvelope,
    FaUser,
    FaEye,
    FaEyeSlash,
    FaArrowRight,
    FaBagShopping,
    FaStar
} from "react-icons/fa6";

const LoginPage = ({ handleOrderPopup }) => {
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: ""
    });
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleLogin = (e) => {
        e.preventDefault();
        console.log("Login submitted:", { ...formData, rememberMe });
        alert(`Welcome back, ${formData.fullName}!`);
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-6xl bg-white rounded-[30px] shadow-xl overflow-hidden grid md:grid-cols-2">

                <div className="relative hidden md:flex flex-col justify-between bg-[#f26b38] p-12 overflow-hidden">
                    <div className="absolute w-80 h-80 rounded-full bg-orange-400/50 -top-24 -right-24 pointer-events-none" />
                    <div className="absolute w-96 h-96 rounded-full bg-orange-600/40 -bottom-40 -left-32 pointer-events-none" />

                    <div className="relative z-10">
                        <div className="flex items-center gap-3 text-white">
                            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                                <FaBagShopping className="text-orange-500 text-2xl" />
                            </div>
                            <span className="text-2xl font-black tracking-tight">
                                SHOP<span className="text-orange-200">ZONE</span>
                            </span>
                        </div>

                        <div className="mt-20">
                            <span className="inline-block bg-white/20 text-white text-xs font-bold tracking-widest px-4 py-2 rounded-full mb-6">
                                YOUR SHOPPING DESTINATION
                            </span>

                            <h2 className="text-5xl font-black text-white leading-tight">
                                Find Your
                                <br />
                                Perfect
                                <br />
                                <span className="text-orange-200">Style.</span>
                            </h2>

                            <p className="text-orange-50 mt-6 text-base leading-relaxed max-w-sm">
                                Discover amazing products, exclusive deals and everything you need in one place.
                            </p>
                        </div>
                    </div>


                    <div className="relative z-10 flex justify-center items-center py-8">
                        <div className="relative">
                            <div className="w-56 h-56 bg-white/15 backdrop-blur-sm rounded-full flex items-center justify-center">
                                <FaBagShopping className="text-white text-[110px] drop-shadow-xl" />
                            </div>

                            <div className="absolute -top-3 -right-8 bg-white rounded-2xl px-4 py-3 shadow-xl rotate-6">
                                <div className="flex gap-1 text-yellow-400 text-xs">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <FaStar key={star} />
                                    ))}
                                </div>
                                <p className="text-gray-800 text-xs font-bold mt-1">
                                    Great Shopping!
                                </p>
                            </div>

                            <div className="absolute -bottom-3 -left-8 bg-white text-orange-500 rounded-xl px-5 py-3 shadow-xl -rotate-6">
                                <p className="text-xs font-bold">Special Offers</p>
                                <p className="text-xl font-black">-30% OFF</p>
                            </div>
                        </div>
                    </div>

                    <p className="relative z-10 text-orange-100 text-xs">
                        © 2026 SHOPZONE. All rights reserved.
                    </p>
                </div>


                <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-16">

                    <div className="md:hidden flex items-center justify-center gap-3 mb-10">
                        <div className="w-11 h-11 bg-orange-500 rounded-xl flex items-center justify-center">
                            <FaBagShopping className="text-white text-xl" />
                        </div>
                        <span className="text-2xl font-black text-gray-900">
                            SHOP<span className="text-orange-500">ZONE</span>
                        </span>
                    </div>

                    <div className="mb-9">
                        <span className="text-orange-500 text-xs font-bold tracking-[3px] uppercase">
                            Welcome Back
                        </span>
                        <h1 className="text-4xl font-black text-gray-900 mt-3 mb-3">
                            Sign In
                        </h1>
                        <p className="text-gray-500 text-sm">
                            Welcome back! Please enter your details.
                        </p>
                    </div>

                    <form onSubmit={handleLogin}>

                        <div className="mb-5">
                            <label
                                htmlFor="fullName"
                                className="block text-gray-700 text-sm font-semibold mb-2"
                            >
                                Full Name
                            </label>
                            <div className="flex items-center gap-3 px-4 bg-gray-50 border border-gray-200 rounded-xl focus-within:border-orange-400 focus-within:bg-white transition-all">
                                <FaUser className="text-gray-400" />
                                <input
                                    id="fullName"
                                    name="fullName"
                                    type="text"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    required
                                    className="w-full py-4 bg-transparent outline-none text-gray-800 text-sm placeholder-gray-400"
                                />
                            </div>
                        </div>

                        <div className="mb-5">
                            <label
                                htmlFor="email"
                                className="block text-gray-700 text-sm font-semibold mb-2"
                            >
                                Email Address
                            </label>
                            <div className="flex items-center gap-3 px-4 bg-gray-50 border border-gray-200 rounded-xl focus-within:border-orange-400 focus-within:bg-white transition-all">
                                <FaEnvelope className="text-gray-400" />
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="example@email.com"
                                    required
                                    className="w-full py-4 bg-transparent outline-none text-gray-800 text-sm placeholder-gray-400"
                                />
                            </div>
                        </div>

                        <div className="mb-5">
                            <label
                                htmlFor="password"
                                className="block text-gray-700 text-sm font-semibold mb-2"
                            >
                                Password
                            </label>
                            <div className="flex items-center gap-3 px-4 bg-gray-50 border border-gray-200 rounded-xl focus-within:border-orange-400 focus-within:bg-white transition-all">
                                <FaLock className="text-gray-400" />
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Enter your password"
                                    required
                                    className="w-full py-4 bg-transparent outline-none text-gray-800 text-sm placeholder-gray-400"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    className="text-gray-400 hover:text-orange-500 transition-colors"
                                >
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center justify-between mb-8">
                            <label className="flex items-center gap-2 text-sm text-gray-500 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                    className="accent-orange-500 w-4 h-4"
                                />
                                Remember me
                            </label>

                            <button
                                type="button"
                                onClick={() => alert("Password recovery is not configured yet.")}
                                className="text-sm text-orange-500 font-semibold hover:text-orange-600"
                            >
                                Forgot Password?
                            </button>
                        </div>

                        <button
                            type="submit"
                            className="w-full flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-1"
                        >
                            Sign In
                            <FaArrowRight />
                        </button>

                        <div className="flex items-center gap-4 my-7">
                            <div className="flex-1 h-px bg-gray-200" />
                            <span className="text-gray-400 text-xs font-semibold">OR</span>
                            <div className="flex-1 h-px bg-gray-200" />
                        </div>

                        <button
                            type="button"
                            onClick={handleOrderPopup}
                            className="w-full flex items-center justify-center gap-3 border-2 border-gray-200 hover:border-orange-400 hover:bg-orange-50 text-gray-700 hover:text-orange-500 font-bold py-4 rounded-xl transition-all duration-300"
                        >
                            <FaCartShopping className="text-lg" />
                            Order Now / Send Review
                        </button>
                    </form>

                    <div className="mt-9 text-center">
                        <p className="text-xs text-gray-400">
                            Safe shopping. Great prices. Happy customers.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default LoginPage;