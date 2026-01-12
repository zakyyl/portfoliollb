"use client";

import { motion } from "framer-motion";
import { Star, Sparkles } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: "💻",
      title: "computer literate",
      description: "terbiasa mengoperasikan komputer & OS"
    },
    {
      icon: "📄",
      title: "microsoft office",
      description: "word & excel untuk laporan dan data"
    },
    {
      icon: "🤝",
      title: "teamwork",
      description: "terbiasa kerja tim & organisasi"
    },
    {
      icon: "🚀",
      title: "fast learner",
      description: "cepat adaptasi & mau terus belajar"
    }
  ];


  return (
    <section
      id="about"
      className="min-h-[85vh] flex items-center py-16 px-4 md:px-6"
      style={{
        background: "linear-gradient(135deg, #FFF5F7 0%, #F0F9FF 100%)"
      }}
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Profile Photo */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Main Photo Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, type: "spring" }}
              whileHover={{ scale: 1.02, rotate: -2 }}
              className="relative z-20"
            >
              {/* Photo Frame */}
              <div
                className="relative p-2 rounded-2xl max-w-[260px] mx-auto"
                style={{
                  backgroundColor: "white",
                  border: "2px solid #000",
                  boxShadow: "5px 5px 0px #000"
                }}
              >

                {/* Placeholder - ganti dengan foto asli */}
                <div className="aspect-[3/4] rounded-xl overflow-hidden">
                  <img
                    src="/images/bella.jpeg"
                    alt="Bella Monica"
                    className="w-full h-full object-cover"
                  />
                </div>


                <motion.div
                  animate={{ rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                  className="absolute -top-1 -right-1 px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor: "#FBBF24",
                    border: "1.5px solid #000",
                    boxShadow: "1.5px 1.5px 0px #000"
                  }}
                >
                  <span className="text-[10px] font-black flex items-center gap-1">
                    information systems graduate
                  </span>
                </motion.div>



              </div>
            </motion.div>




          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-1.5 mb-2.5 px-2.5 py-1 rounded-full"
              style={{
                backgroundColor: "#C7D2FE",
                border: "2px solid #000",
                boxShadow: "2px 2px 0px #000"
              }}
            >
              <Sparkles size={12} fill="#000" />
              <span className="text-xs font-black">get to know me!</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-3xl md:text-4xl font-black mb-3"
              style={{
                color: "#000",
                textShadow: "3px 3px 0px #C084FC"
              }}
            >
              about me ✨
            </motion.h2>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="space-y-2 mb-4"
            >
              <p className="text-xs leading-relaxed font-medium" style={{ color: "#000" }}>
                Halo, saya Bella. Lulusan S1 Sistem Informasi dari Universitas Dinamika Bangsa
                dengan latar belakang pendidikan yang mendukung pemahaman pengelolaan dan
                penerapan sistem informasi di lingkungan kerja.
              </p>

              <p className="text-xs leading-relaxed font-medium" style={{ color: "#000" }}>
                Terbiasa mengoperasikan komputer dan aplikasi perkantoran seperti Microsoft Office
                (Word & Excel) untuk pengolahan data dan penyusunan laporan.
                Mampu bekerja secara mandiri maupun dalam tim, cepat beradaptasi,
                serta memiliki motivasi tinggi untuk terus belajar.
              </p>

            </motion.div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-2.5 mb-3">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + index * 0.1, type: "spring" }}
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  className="p-2.5 rounded-lg"
                  style={{
                    backgroundColor: "white",
                    border: "2px solid #000",
                    boxShadow: "2px 2px 0px #000"
                  }}
                >
                  <div className="text-xl mb-1">{item.icon}</div>
                  <h3 className="font-black mb-0.5 text-xs" style={{ color: "#000" }}>
                    {item.title}
                  </h3>
                  <p className="text-xs leading-tight font-semibold" style={{ color: "#000", opacity: 0.7 }}>
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Fun Facts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1 }}
              className="flex flex-wrap gap-2"
            >
              {[{ emoji: "🗂️", text: "administrative tasks" },
              { emoji: "🤝", text: "team collaboration" },
              { emoji: "📘", text: "continuous learning" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="px-2.5 py-1 rounded-full"
                  style={{
                    backgroundColor: i === 0 ? "#FFD1DC" : i === 1 ? "#C4F0C4" : "#FDE68A",
                    border: "2px solid #000",
                    boxShadow: "2px 2px 0px #000"
                  }}
                >
                  <span className="text-xs font-black">{item.emoji} {item.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}