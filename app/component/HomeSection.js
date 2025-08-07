'use client'
import Typewriter from 'typewriter-effect'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { FaLinkedin, FaGithub, FaTwitter, FaTelegram,  FaArrowDown} from 'react-icons/fa'

export default function HomeSection() {
    return (
        <section
            id="home"
            className="min-h-screen flex items-center justify-center bg-gray-50 pt-20 px-6 md:px-20 scroll-mt-20"
        >
            <div className="max-w-7xl w-full flex flex-col-reverse md:flex-row items-center justify-between gap-16">

                {/* LEFT SIDE (Text) */}
                <motion.div
                    className="flex-1 md:pl-10"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    viewport={{ once: false, amount: 0.3 }}
                >
                    <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
                        Hi There, 👋
                    </h1>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        I'm <span className="text-orange-500">Mohammed Kaif</span>
                    </h2>

                    <h3 className="text-2xl md:text-3xl font-semibold text-gray-700 mb-6 flex">
                        I’m into&nbsp;
                        <span className="text-blue-600">
                            <Typewriter
                                options={{
                                    strings: ['Frontend Developer', 'Web Developer', 'Software Developer'],
                                    autoStart: true,
                                    loop: true,
                                }}
                            />
                        </span>
                    </h3>

                    {/* ABOUT ME Button */}
                    <Link href="#about">
                        <button className="flex items-center gap-2 bg-blue-800 hover:bg-violet-800 text-white px-6 py-3 rounded-full font-semibold transition duration-300 shadow-[0_10px_20px_rgba(0,0,0,0.4)]">
                            About Me <FaArrowDown className="text-white text-sm mt-0.5" />
                        </button>
                    </Link>

                    {/* SOCIAL MEDIA ICONS */}
                    <div className="flex gap-4 mt-8">
                        <a href="https://www.linkedin.com/in/your-profile" target="_blank" rel="noopener noreferrer">
                            <div className="bg-[#08011e] hover:scale-110 transition p-3 rounded-full">
                                <FaLinkedin className="text-cyan-400 text-xl" />
                            </div>
                        </a>
                        <a href="https://github.com/MohammadKai" target="_blank" rel="noopener noreferrer">
                            <div className="bg-[#08011e] hover:scale-110 transition p-3 rounded-full">
                                <FaGithub className="text-cyan-400 text-xl" />
                            </div>
                        </a>
                        <a href="https://twitter.com/@kaif0201" target="_blank" rel="noopener noreferrer">
                            <div className="bg-[#08011e] hover:scale-110 transition p-3 rounded-full">
                                <FaTwitter className="text-cyan-400 text-xl" />
                            </div>
                        </a>
                        <a href="https://t.me/@Mr_nyctophile_02" target="_blank" rel="noopener noreferrer">
                            <div className="bg-[#08011e] hover:scale-110 transition p-3 rounded-full">
                                <FaTelegram className="text-cyan-400 text-xl" />
                            </div>
                        </a>
                       
                    </div>
                </motion.div>

                {/* RIGHT SIDE (Image) */}
                <motion.div
                    className="flex-1 flex justify-center items-center"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    viewport={{ once: false, amount: 0.3 }}
                >
                    <div className="w-60 h-60 sm:w-72 sm:h-72 md:w-[350px] md:h-[350px] lg:w-[400px] lg:h-[400px] rounded-full overflow-hidden shadow-lg bg-yellow-400 flex items-center justify-center">
                        <Image
                            src="/homelogo.png"
                            alt="Mohammed Kaif"
                            width={500}
                            height={500}
                            className="object-cover"
                            priority
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
