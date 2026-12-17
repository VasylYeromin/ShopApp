import React, { useState } from "react";
import {
    FaEnvelope,
    FaPhone,
    FaLocationDot,
    FaClock,
    FaPaperPlane,
    FaCircleCheck,
    FaUser,
    FaCommentDots,
    FaHeadset,
} from "react-icons/fa6";

const SUBJECT_OPTIONS = [
    "General Question",
    "Order Information",
    "Product Question",
    "Payment Problem",
    "Delivery Problem",
    "Returns and Refunds",
    "Other",
];

const INITIAL_FORM = {
    name: "",
    email: "",
    subject: SUBJECT_OPTIONS[0],
    message: "",
};

const Message = () => {
    const [formData, setFormData] = useState(INITIAL_FORM);
    const [error, setError] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (error) setError("");

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const sendMessage = (e) => {
        e.preventDefault();

        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.message.trim()
        ) {
            setError("Please complete all required fields.");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(formData.email.trim())) {
            setError("Please enter a valid email address.");
            return;
        }

        setError("");
        setIsSubmitted(true);
        setFormData(INITIAL_FORM);
    };

    return (
        <section className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white py-16 px-4 sm:px-8 transition-colors duration-300">
            <div className="max-w-7xl mx-auto">

                <div className="text-center max-w-2xl mx-auto mb-14">
                    <span className="inline-flex items-center gap-2 bg-orange-100 dark:bg-orange-950 text-orange-600 dark:text-orange-400 px-4 py-2 rounded-full text-sm font-bold mb-5">
                        <FaHeadset />
                        CUSTOMER SUPPORT
                    </span>

                    <h1 className="text-4xl sm:text-5xl font-bold mb-5">
                        Let's Talk
                        <span className="text-orange-500"> Together.</span>
                    </h1>

                    <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                        Have a question about an order, a product, or your
                        shopping experience? Our team is ready to help you.
                        Send us a message and we'll be happy to assist.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">

                    <div className="lg:col-span-1 bg-orange-500 rounded-3xl p-8 sm:p-10 text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <h2 className="text-2xl font-bold mb-4">
                                Contact Information
                            </h2>

                            <p className="text-orange-100 leading-relaxed mb-10">
                                Need assistance? Get in touch with us using
                                any of the contact details below.
                            </p>

                            <div className="space-y-8">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 shrink-0 rounded-xl bg-white/20 flex items-center justify-center">
                                        <FaEnvelope className="text-xl" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold mb-1">
                                            Email Address
                                        </h3>
                                        <a
                                            href="mailto:support@shopzone.com"
                                            className="text-orange-100 text-sm hover:text-white transition"
                                        >
                                            support@shopzone.com
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 shrink-0 rounded-xl bg-white/20 flex items-center justify-center">
                                        <FaPhone className="text-lg" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold mb-1">
                                            Phone Number
                                        </h3>
                                        <a
                                            href="tel:+380000000000"
                                            className="text-orange-100 text-sm hover:text-white transition"
                                        >
                                            +380 00 000 00 00
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 shrink-0 rounded-xl bg-white/20 flex items-center justify-center">
                                        <FaLocationDot className="text-xl" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold mb-1">
                                            Our Location
                                        </h3>
                                        <p className="text-orange-100 text-sm">
                                            Online Shopping Store
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 shrink-0 rounded-xl bg-white/20 flex items-center justify-center">
                                        <FaClock className="text-xl" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold mb-1">
                                            Working Hours
                                        </h3>
                                        <p className="text-orange-100 text-sm">
                                            Monday - Friday
                                        </p>
                                        <p className="text-orange-100 text-sm">
                                            09:00 - 18:00
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 pt-7 border-t border-orange-300/60">
                                <p className="text-sm text-orange-100">
                                    SHOPZONE — Making your shopping experience
                                    better every day.
                                </p>
                            </div>
                        </div>

                        <div className="absolute -right-20 -bottom-20 w-64 h-64 border border-orange-300 rounded-full opacity-30 pointer-events-none" />
                        <div className="absolute -right-10 -bottom-10 w-44 h-44 border border-orange-200 rounded-full opacity-30 pointer-events-none" />
                    </div>

                    <div className="lg:col-span-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 sm:p-10 shadow-sm">
                        <div className="mb-8">
                            <h2 className="text-2xl font-bold mb-2">
                                Send Us a Message
                            </h2>
                            <p className="text-gray-500 dark:text-gray-400 text-sm">
                                Fill out the form below and tell us how we can help.
                            </p>
                        </div>

                        {isSubmitted ? (
                            <div className="min-h-80 flex flex-col items-center justify-center text-center">
                                <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-950 text-green-500 flex items-center justify-center text-4xl mb-6">
                                    <FaCircleCheck />
                                </div>

                                <h3 className="text-2xl font-bold mb-3">
                                    Message Submitted!
                                </h3>

                                <p className="text-gray-500 dark:text-gray-400 max-w-sm mb-7">
                                    Your message passed the form validation.
                                    Connect a backend to deliver it to the
                                    SHOPZONE support team.
                                </p>

                                <button
                                    type="button"
                                    onClick={() => setIsSubmitted(false)}
                                    className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-bold transition cursor-pointer"
                                >
                                    Send Another Message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={sendMessage} noValidate>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                                    <div>
                                        <label
                                            htmlFor="name"
                                            className="block text-sm font-semibold mb-2"
                                        >
                                            Your Name *
                                        </label>
                                        <div className="relative">
                                            <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                            <input
                                                id="name"
                                                name="name"
                                                type="text"
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder="John Doe"
                                                required
                                                className="w-full pl-11 pr-4 py-3.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 dark:focus:ring-orange-950 transition text-gray-900 dark:text-white"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="block text-sm font-semibold mb-2"
                                        >
                                            Email Address *
                                        </label>
                                        <div className="relative">
                                            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                            <input
                                                id="email"
                                                name="email"
                                                type="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="john@example.com"
                                                required
                                                className="w-full pl-11 pr-4 py-3.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 dark:focus:ring-orange-950 transition text-gray-900 dark:text-white"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-6">
                                    <label
                                        htmlFor="subject"
                                        className="block text-sm font-semibold mb-2"
                                    >
                                        Subject
                                    </label>
                                    <select
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl outline-none focus:border-orange-500 transition text-gray-900 dark:text-white"
                                    >
                                        {SUBJECT_OPTIONS.map((option) => (
                                            <option key={option} value={option}>
                                                {option}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="mb-6">
                                    <label
                                        htmlFor="message"
                                        className="block text-sm font-semibold mb-2"
                                    >
                                        Your Message *
                                    </label>
                                    <div className="relative">
                                        <FaCommentDots className="absolute left-4 top-5 text-gray-400" />
                                        <textarea
                                            id="message"
                                            name="message"
                                            rows="6"
                                            value={formData.message}
                                            onChange={handleChange}
                                            placeholder="Tell us how we can help you..."
                                            required
                                            className="w-full pl-11 pr-4 py-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 dark:focus:ring-orange-950 transition resize-none text-gray-900 dark:text-white"
                                        />
                                    </div>
                                    <p className="text-xs text-gray-400 mt-2">
                                        * Required fields
                                    </p>
                                </div>

                                {error && (
                                    <p role="alert" className="text-sm text-red-500 mb-5">
                                        {error}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    className="w-full sm:w-auto flex items-center justify-center gap-3 px-9 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl shadow-lg shadow-orange-200 dark:shadow-none hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                                >
                                    Send Message
                                    <FaPaperPlane />
                                </button>
                            </form>
                        )}
                    </div>
                </div>

                <div className="mt-12 text-center">
                    <p className="text-sm text-gray-400">
                        Thank you for choosing{" "}
                        <span className="text-orange-500 font-bold">
                            SHOPZONE
                        </span>
                        .
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Message;