'use client'
import { FaBriefcase } from 'react-icons/fa'
import { motion } from 'framer-motion'

const experienceData = [
  {
    title: 'Self Employed',
    role: 'Full Stack Developer',
    period: '2024 – Present',
    alignment: 'right',
  },
  {
    title: 'Shiash Info Solutions Pvt Ltd',
    role: 'Data Science Intern',
    period: 'Feb 2024 – Apr 2024',
    alignment: 'left',
  },
  {
    title: 'Qspiders, Vadapalani',
    role: 'Full Stack Development Course',
    period: 'Jun 2024 – Dec 2024',
    alignment: 'right',
  },
  {
    title: 'Teckost IT Services Pvt Ltd',
    role: 'Software Developer Trainee',
    period: 'Jan 2025 – Jul 2025',
    alignment: 'left',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: 'easeOut',
    },
  },
}

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="min-h-screen bg-[#fffaf0] py-16 px-4 md:px-10 scroll-mt-20"
    >
      {/* Header */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.5 }} // <== animation replays on every scroll
        variants={itemVariants}
        className="text-center mb-14"
      >
        <h2 className="text-4xl font-bold text-gray-800 flex items-center justify-center gap-3">
          <FaBriefcase className="text-black text-2xl" />
          Experience
        </h2>
      </motion.div>

      {/* Timeline */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }} // <== triggers every time 30% is in view
        className="relative max-w-5xl mx-auto before:content-[''] before:absolute before:left-1/2 before:top-0 before:h-full before:w-1 before:bg-blue-500"
      >
        {experienceData.map((item, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className={`w-full md:w-1/2 px-4 py-4 ${
              item.alignment === 'left'
                ? 'md:pr-10 md:pl-0 text-right'
                : 'md:pl-10 md:pr-0 text-left md:ml-auto'
            }`}
          >
            <div className="relative mb-10 bg-orange-500 text-black rounded-lg shadow-lg p-5">
              <h3 className="text-lg font-bold">{item.title}</h3>
              <p className="text-sm">{item.role}</p>
              <p className="text-sm font-semibold mt-1">{item.period}</p>

              {/* Timeline Dot */}
              <span
                className={`hidden md:block absolute w-5 h-5 bg-blue-500 border-4 border-white rounded-full top-5 ${
                  item.alignment === 'left' ? 'right-[-13px]' : 'left-[-13px]'
                }`}
              ></span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
