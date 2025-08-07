'use client'
import { FaGraduationCap } from 'react-icons/fa'
import Image from 'next/image'
import { motion } from 'framer-motion'

export default function EducationSection() {
    return (
        <section
            id="education"
            className="min-h-screen bg-[#eaf0ff] py-16 px-4 md:px-10 scroll-mt-20"
        >
            {/* Section Header */}
            <motion.div
                initial={{ opacity: 0, y: -30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                viewport={{ once: false, amount: 0.5 }} // run every time you scroll into view
                className="text-center mb-12"
            >
                <h2 className="text-4xl font-bold text-purple-800 flex items-center justify-center gap-3">
                    <FaGraduationCap className="text-3xl text-black" />
                    <span className="text-purple-800">My</span>{' '}
                    <span className="text-blue-600">Education</span>
                </h2>
                <p className="text-sm text-gray-700 mt-2">
                    Education Is Not The Learning Of Facts, But The Training Of The Mind To Think.
                </p>
            </motion.div>

            {/* Education Cards */}
            <div className="max-w-5xl mx-auto flex flex-col gap-10">
                {/* College */}
                <motion.div
                    className="bg-white rounded-xl shadow-[0_4px_20px_rgba(59,130,246,0.15)] flex flex-col md:flex-row overflow-hidden transition duration-300 hover:shadow-[0_10px_35px_rgba(59,130,246,0.45)]"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: 'easeInOut' }}
                    whileHover={{ scale: 1.02 }}
                    viewport={{ once: false, amount: 0.4 }}
                >
                    <div className="relative w-full md:w-60 h-48 md:h-auto">
                        <Image
                            src="/kings.jpeg"
                            alt="Kings Engineering College"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold text-blue-900">
                            B.Tech in Information Technology
                        </h3>
                        <p className="text-gray-700">
                            Kings Engineering College | Anna University
                        </p>
                        <p className="text-green-600 font-semibold mt-1">
                            2020 - 2024 | CGPA: 7.95 / 10
                        </p>
                    </div>
                </motion.div>

                {/* School */}
                <motion.div
                    className="bg-white rounded-xl shadow-[0_4px_20px_rgba(59,130,246,0.15)] flex flex-col md:flex-row overflow-hidden transition duration-300 hover:shadow-[0_10px_35px_rgba(59,130,246,0.45)]"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: 'easeInOut' }}
                    whileHover={{ scale: 1.02 }}
                    viewport={{ once: false, amount: 0.4 }}
                >
                    <div className="relative w-full md:w-60 h-48 md:h-auto">
                        <Image
                            src="/avichi.jpeg"
                            alt="Avichi Higher Secondary School"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold text-blue-900">
                            HSC | Computer Science
                        </h3>
                        <p className="text-gray-700">
                            Avichi Higher Secondary School | State Board
                        </p>
                        <p className="text-green-600 font-semibold mt-1">
                            2019 - 2020 | 65%
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
