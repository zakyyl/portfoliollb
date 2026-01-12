"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Menu, X, Sparkles } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header
      className="w-full sticky top-0 z-50 backdrop-blur-md"
      style={{ 
        backgroundColor: "rgba(255, 255, 255, 0.9)",
        borderBottom: "3px solid #000"
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <motion.div
            whileHover={{ scale: 1.05, rotate: -2 }}
            whileTap={{ scale: 0.95 }}
            className="text-2xl font-black flex items-center gap-2"
            style={{ color: "#000" }}
          >
            <span className="px-3 py-1 rounded-lg" style={{
              background: "linear-gradient(135deg, #FF6B9D 0%, #C084FC 100%)",
              border: "2px solid #000",
              boxShadow: "3px 3px 0px #000"
            }}>
              PORTOFOLIO
            </span>
            <span className="text-2xl"></span>
          </motion.div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6">
          {[
            { name: "About", href: "#about" },
            { name: "Experience", href: "#experience" },
            { name: "Contact", href: "#contact" }
          ].map((item) => (
            <motion.a
              key={item.name}
              href={item.href}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="font-black text-sm px-4 py-2 rounded-full transition-all"
              style={{ 
                color: "#000",
              }}
            >
              {item.name}
            </motion.a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="flex items-center gap-4">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-black"
            style={{
              backgroundColor: "#FFD1DC",
              color: "#000",
              border: "3px solid #000",
              boxShadow: "4px 4px 0px #000"
            }}
          >
            <Sparkles size={16} />
            let's talk!
          </motion.a>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg"
            style={{
              border: "2px solid #000",
              backgroundColor: "#C084FC"
            }}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t-3 border-black"
          style={{ backgroundColor: "white" }}
        >
          <nav className="flex flex-col gap-2 p-6">
            {[
              { name: "about", href: "#about", emoji: "✨" },
              { name: "experience", href: "#experience", emoji: "💼" },
              { name: "contact", href: "#contact", emoji: "💌" }
            ].map((item, idx) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => setIsOpen(false)}
                className="font-black text-lg px-4 py-3 rounded-xl"
                style={{ 
                  color: "#000",
                  backgroundColor: idx === 0 ? "#FFD1DC" : idx === 1 ? "#C7D2FE" : "#C4F0C4",
                  border: "2px solid #000"
                }}
              >
                {item.emoji} {item.name}
              </motion.a>
            ))}
            
            <motion.a
              href="#contact"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              onClick={() => setIsOpen(false)}
              className="font-black text-lg px-4 py-3 rounded-xl text-center mt-2"
              style={{
                backgroundColor: "#000",
                color: "white",
                border: "2px solid #000",
                boxShadow: "4px 4px 0px #FF6B9D"
              }}
            >
              ✨ let's talk!
            </motion.a>
          </nav>
        </motion.div>
      )}
    </header>
  );
}