'use client';

import {
    FaUser,
    FaEnvelope,
    FaPhone,
    FaCommentDots,
    FaPaperPlane,
} from 'react-icons/fa';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function ContactSection() {
    return (
        <div id="contact"
        className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-100 to-indigo-200 px-4 scroll-smooth">
            <motion.div
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-lg shadow-lg max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
            >
                {/* Left Side Image */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
                    className="flex justify-center"
                >
                    <Image
                        src="/contact.jpg"
                        alt="Contact Illustration"
                        width={400}
                        height={400}
                        className="w-full h-auto max-w-sm"
                        priority
                    />
                </motion.div>

                {/* Right Side Form */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
                >
                    <h2 className="text-3xl font-bold text-center text-purple-800 mb-6">
                        Contact Me
                    </h2>
                    <form
                        action="https://formsubmit.co/kaifgayu1107@gmail.com"
                        method="POST"
                        className="flex flex-col gap-5"
                    >
                        <input type="hidden" name="_captcha" value="false" />
                        <input type="hidden" name="_subject" value="New Contact Form Submission!" />
                        <input type="hidden" name="_template" value="table" />

                        {/* Name */}
                        {/* Name */}
                        <div className="relative">
                            <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                            <input
                                type="text"
                                name="name"
                                placeholder="Name"
                                required
                                className="w-full pl-10 pr-4 py-3 rounded-md border border-black focus:outline-none focus:ring-2 focus:ring-purple-500 bg-[#f1f5ff] text-black placeholder:text-gray-600 transition duration-300"
                            />
                        </div>

                        {/* Email */}
                        <div className="relative">
                            <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                required
                                className="w-full pl-10 pr-4 py-3 rounded-md border border-black focus:outline-none focus:ring-2 focus:ring-purple-500 bg-[#f1f5ff] text-black placeholder:text-gray-600 transition duration-300"
                            />
                        </div>

                        {/* Phone */}
                        <div className="relative">
                            <FaPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Phone"
                                className="w-full pl-10 pr-4 py-3 rounded-md border border-black focus:outline-none focus:ring-2 focus:ring-purple-500 bg-[#f1f5ff] text-black placeholder:text-gray-600 transition duration-300"
                            />
                        </div>

                        {/* Message */}
                        <div className="relative">
                            <FaCommentDots className="absolute left-3 top-5 text-gray-500" />
                            <textarea
                                name="message"
                                rows={4}
                                placeholder="Message"
                                required
                                className="w-full pl-10 pr-4 py-3 rounded-md border border-black focus:outline-none focus:ring-2 focus:ring-purple-500 bg-[#f1f5ff] text-black resize-none placeholder:text-gray-600 transition duration-300"
                            ></textarea>
                        </div>


                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="bg-purple-700 hover:bg-purple-800 text-white py-3 px-8 rounded-md font-semibold flex items-center justify-center gap-2 shadow-lg shadow-purple-500/50 transition duration-300"
                        >
                            Submit <FaPaperPlane />
                        </button>

                    </form>
                </motion.div>
            </motion.div>
        </div>
    );
}
