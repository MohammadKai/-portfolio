"use client";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaEnvelope, FaTelegramPlane } from "react-icons/fa";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-[#000028] text-white px-6 py-10 font-poppins"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-center items-center md:items-start text-center md:text-left gap-y-10 gap-x-20">
        {/* Portfolio Info */}
        <div className="max-w-sm">
          <h2 className="text-2xl font-semibold mb-4">Mohammed Kaif's Portfolio</h2>
          <p className="text-base mb-3">
            Thank you for visiting my personal portfolio website. Connect with me over socials.
          </p>
          <p className="text-base">Keep Rising 🚀. Connect with me over live chat!</p>
        </div>

        {/* Quick Links */}
        <div className="max-w-sm">
          <h2 className="text-2xl font-semibold mb-4">Quick Links</h2>
          <ul className="space-y-2 text-base">
            <li><a href="#home" className="hover:underline">🏠 Home</a></li>
            <li><a href="#about" className="hover:underline">ℹ️ About</a></li>
            <li><a href="#skills" className="hover:underline">🛠 Skills</a></li>
            <li><a href="#education" className="hover:underline">🎓 Education</a></li>
            {/* <li><a href="#work" className="hover:underline">💼 Work</a></li> */}
            <li><a href="#experience" className="hover:underline">🕒 Experience</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="max-w-sm">
          <h2 className="text-2xl font-semibold mb-4">Contact Info</h2>
          <ul className="text-base space-y-2">
            <li>📞 +91 XXX-XXX-XXXX</li>
            <li>📧 mohammedkaif2101@gmail.com</li>
            <li>📍 Chennai, India - 600 122</li>
          </ul>

          <div className="flex justify-center md:justify-start space-x-5 mt-4 text-2xl">
            <a href="https://www.linkedin.com/in/kaif0201/" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
            <a href="https://github.com/MohammadKai" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
            <a href="mailto:kaifgayu1107@gmail.com"><FaEnvelope /></a>
            <a href="https://t.me/@Mr_nyctophile_02" target="_blank" rel="noopener noreferrer"><FaTelegramPlane /></a>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="text-center text-sm text-gray-400 mt-10 border-t border-gray-700 pt-4">
        Designed with ❤️ by <span className="text-orange-400 font-semibold">Mohammed Kaif</span>
      </div>
    </motion.footer>
  );
}
