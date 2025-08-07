'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { FaTools } from 'react-icons/fa'

const skills = [
  { name: 'ReactJS', icon: '/reactjs.png', level: 90 },
  { name: 'ExpressJS', icon: '/expressjs.png', level: 85 },
  { name: 'NodeJS', icon: '/nodejs.png', level: 88 },
  { name: 'NextJS', icon: '/nextjs.png', level: 80 },
  { name: 'TailwindCSS', icon: '/tailwindcss.png', level: 95 },
  { name: 'HTML5', icon: '/html.png', level: 98 },
  { name: 'CSS3', icon: '/css.png', level: 95 },
  { name: 'JavaScript', icon: '/javascript.png', level: 92 },
  { name: 'Java', icon: '/java.png', level: 75 },
  { name: 'Git', icon: '/git.png', level: 85 },
  { name: 'Github', icon: '/github.png', level: 87 },
  { name: 'MySql', icon: '/mysql.svg', level: 82 },
  { name: 'C++', icon: '/c++.png', level: 78 },
  { name: 'Vercel', icon: '/vercel.svg', level: 80 },
]

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export default function SkillSection() {
  return (
    <section
      id="skills"
      className="min-h-screen bg-gradient-to-br from-[#1a0027] via-[#2c003e] to-[#1a0027] text-white pt-20 pb-16 px-4 md:px-10 scroll-mt-20"
    >
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-extrabold flex items-center justify-center gap-3">
          <FaTools className="text-pink-400" />
          <span className="bg-gradient-to-r from-pink-400 to-yellow-300 text-transparent bg-clip-text">
            Skills & Abilities
          </span>
        </h2>
        <div className="w-32 h-1 bg-pink-400 mt-4 mx-auto rounded-full" />
      </motion.div>

      {/* Skills Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-xl hover:shadow-pink-500/30 transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-4">
              <Image src={skill.icon} alt={skill.name} width={40} height={40} />
              <h3 className="text-xl font-semibold text-white">{skill.name}</h3>
            </div>

            <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden relative">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{ duration: 1 }}
                className="h-full bg-gradient-to-r from-pink-500 to-yellow-400 rounded-full shadow-[0_0_10px_#f472b6]"
              />
              <span className="absolute right-2 top-[-24px] text-sm text-yellow-300">{skill.level}%</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
