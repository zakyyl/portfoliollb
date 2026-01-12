"use client";

import { motion } from "framer-motion";
import { BarChart3, PieChart, TrendingUp, Sparkles, Heart } from "lucide-react";

export default function Hero() {
  return (
    <section className="h-screen flex items-center px-4 md:px-6 py-6 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #FFE5F1 0%, #E0F2FE 50%, #F3E8FF 100%)" }}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-10 w-24 h-24 rounded-full opacity-20"
          style={{ backgroundColor: "#FF6B9D" }}
        />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 80, 0],
            rotate: [0, -180, -360]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-32 right-20 w-32 h-32 rounded-full opacity-20"
          style={{ backgroundColor: "#C084FC" }}
        />
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6, type: "spring" }}
              className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full"
              style={{
                backgroundColor: "white",
                border: "3px solid #000",
                boxShadow: "3px 3px 0px #FF6B9D"
              }}
            >
              <Sparkles size={14} className="text-pink-500" />
              <span style={{ color: "#000" }} className="text-xs font-black">
                data storyteller & viz enthusiast
              </span>
              <Heart size={12} className="text-pink-500" fill="#FF6B9D" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="mb-4"
            >
              <span className="text-5xl md:text-6xl font-black block" style={{
                color: "#000",
                textShadow: "4px 4px 0px #FF6B9D",
                letterSpacing: "-0.02em"
              }}>
                bella
              </span>
              <span className="text-3xl md:text-4xl font-black block mt-1" style={{
                background: "linear-gradient(135deg, #FF6B9D 0%, #C084FC 50%, #60A5FA 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text"
              }}>
                monica s.kom
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.7 }}
              className="text-sm md:text-base mb-5 leading-relaxed font-semibold"
              style={{ color: "#1a1a1a" }}
            >
              aku terbiasa mengolah data menggunakan Microsoft Excel & Word 📊
              mulai dari input data, pengolahan dasar, sampai pembuatan laporan.
              juga familiar menggunakan <b>SPSS</b> untuk analisis data sederhana.
            </motion.p>


            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex flex-wrap gap-2"
            >
              {[
                { icon: BarChart3, text: "excel basic", color: "#FFD1DC" },
                { icon: PieChart, text: "data processing", color: "#C7D2FE" },
                { icon: TrendingUp, text: "basic analysis", color: "#FDE68A" }
              ].map((item, i) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + i * 0.1, type: "spring", stiffness: 200 }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
                  style={{
                    backgroundColor: item.color,
                    border: "2px solid #000",
                    boxShadow: "2px 2px 0px #000"
                  }}
                >
                  <item.icon size={14} className="font-black" />
                  <span className="text-xs font-black">{item.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative"
          >
            <motion.div
              whileHover={{ scale: 1.02, rotate: -1 }}
              className="relative z-20 p-5 md:p-6 rounded-2xl"
              style={{
                backgroundColor: "white",
                border: "3px solid #000",
                boxShadow: "8px 8px 0px #000"
              }}
            >
              <div className="mb-4">
                <h3 className="text-lg md:text-xl font-black mb-1">my superpowers ✨</h3>
                <p className="text-xs font-semibold opacity-70">tools & skills yang aku kuasai</p>
              </div>

              <div className="space-y-3">
                {[
                  { name: "Microsoft Excel", level: 75, icon: "📊", color: "#FF6B9D" },
                  { name: "Microsoft Word", level: 80, icon: "📄", color: "#C084FC" },
                  { name: "SPSS (Basic)", level: 65, icon: "📈", color: "#60A5FA" }
                ].map((skill, index) => (

                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.2 + index * 0.1, duration: 0.5 }}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-black flex items-center gap-1.5">
                        <span>{skill.icon}</span>
                        {skill.name}
                      </span>
                      <span className="text-xs font-black px-2 py-0.5 rounded-full" style={{ backgroundColor: skill.color }}>
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full border-2 border-black overflow-hidden" style={{ backgroundColor: "#f0f0f0" }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ delay: 1.5 + index * 0.1, duration: 1, ease: "easeOut" }}
                        className="h-full rounded-full relative"
                        style={{ backgroundColor: skill.color }}
                      >
                        <motion.div
                          animate={{ x: [0, 10, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          className="absolute right-0 top-0 bottom-0 w-1"
                          style={{ backgroundColor: "rgba(255,255,255,0.5)" }}
                        />
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2 mt-5">
                {[
                  { num: "Basic", label: "data analysis" },
                  { num: "Office", label: "daily tools" },
                  { num: "SPSS", label: "learning" }
                ].map((stat, i) => (

                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2 + i * 0.1, type: "spring" }}
                    whileHover={{ y: -5, scale: 1.05 }}
                    className="text-center p-3 rounded-xl"
                    style={{
                      backgroundColor: i === 0 ? "#FFD1DC" : i === 1 ? "#C7D2FE" : "#C4F0C4",
                      border: "2px solid #000",
                      boxShadow: "3px 3px 0px #000"
                    }}
                  >
                    <div className="text-2xl font-black">{stat.num}</div>
                    <div className="text-xs font-bold mt-0.5">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              animate={{
                y: [0, -15, 0],
                rotate: [2, -2, 2]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 w-20 h-20 rounded-2xl z-10"
              style={{
                backgroundColor: "#FF6B9D",
                border: "3px solid #000",
                boxShadow: "4px 4px 0px #000"
              }}
            >
              <div className="flex items-center justify-center h-full text-3xl">
                📊
              </div>
            </motion.div>

            <motion.div
              animate={{
                y: [0, 15, 0],
                rotate: [-2, 2, -2]
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 -left-4 w-20 h-20 rounded-2xl z-10"
              style={{
                backgroundColor: "#C084FC",
                border: "3px solid #000",
                boxShadow: "4px 4px 0px #000"
              }}
            >
              <div className="flex items-center justify-center h-full text-3xl">
                💜
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}