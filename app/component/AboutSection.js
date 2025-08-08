'use client'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { FaUserAlt } from 'react-icons/fa'

export default function AboutSection() {
    return (
        <section
            id="about"
            className="py-16 px-4 md:px-10 bg-white scroll-mt-20"
        >
            {/* Section Heading */}
            <motion.div
                initial={{ opacity: 0, y: -50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center mb-12"
            >
                <h2 className="text-4xl font-bold text-gray-800 flex items-center justify-center gap-2">
                    <FaUserAlt className="text-blue-600 text-3xl" />
                    <span>
                        About{" "}
                        <span className="bg-gradient-to-r from-blue-600 to-violet-600 text-transparent bg-clip-text">
                            Me
                        </span>
                    </span>
                </h2>

                <div className="w-24 h-1 bg-blue-600 mt-2 mx-auto rounded" />
            </motion.div>

            {/* Content */}
            <motion.div
                className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-between gap-14 md:gap-20"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                viewport={{ once: false, amount: 0.3 }}
            >
                {/* LEFT: Image with style */}
                <div className="flex-1 flex justify-center md:justify-end">
                    <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-blue-100 to-white border-4 border-blue-200">
                        <Image
                            src="/kaif1.jpeg"
                            alt="Mohammed Kaif"
                            width={800}
                            height={800}
                            className="object-cover w-full h-full rounded-2xl transition-transform duration-500 hover:scale-105"
                        />
                        {/* Optional glow ring effect */}
                        <div className="absolute inset-0 rounded-2xl ring-2 ring-blue-500/30 animate-pulse pointer-events-none" />
                    </div>
                </div>

                {/* RIGHT: Info */}
                <div className="flex-1 md:pl-6">
                    <p className="text-gray-800 text-lg mb-4 leading-relaxed">
                        Motivated and detail-oriented software developer with hands-on experience in
                        building responsive web applications using Next.js, React.js, and Tailwind CSS.
                        Skilled in front-end development and gaining full-stack proficiency through
                        projects involving <strong>MySQL, Node.js, Express.js, and ShadCN UI</strong> . Experienced with
                        tools like <strong>VS Code, Git, GitHub, MySQL Workbench, and Thunder Client</strong> . A
                        collaborative team player with a strong passion for solving real-world problems and
                        continuous learning in software development.

                    </p>

                    <p className="text-sm text-gray-700 mb-2">
                        <span className="font-semibold text-gray-900">Email:</span>{' '}
                        <a href="mailto:mohammedkaif2101@gmail.com" className="text-blue-600 underline">
                            mohammedkaif2101@gmail.com
                        </a>
                    </p>

                    <p className="text-sm text-gray-700 mb-6">
                        <span className="font-semibold text-gray-900">Place:</span> Chennai, Tamil Nadu – 600122
                    </p>

                    <a
                        href="/MohammedKaif.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block bg-blue-800 hover:bg-violet-800 text-white px-6 py-3 rounded-lg font-semibold transition duration-300 shadow-md hover:shadow-xl hover:shadow-violet-500/50"
                    >
                        Resume →
                    </a>


                </div>
            </motion.div>
        </section>
    )
}
