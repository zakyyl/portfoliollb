"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Briefcase, Calendar, MapPin, Star } from "lucide-react";

export default function Experience() {
  // Sample data - replace with your actual data
  const experiences = [
  {
    id: 1,
    title: "Member of Student Executive Board (BEM)",
    company: "Universitas Dinamika Bangsa",
    period: "2022 - 2023",
    location: "Jambi, Indonesia",
    color: "#FFD1DC",
    description:
      "aktif di organisasi kampus & terlibat langsung dalam perencanaan kegiatan mahasiswa 🎓",
    responsibilities: [
      "berkontribusi dalam perencanaan dan pelaksanaan kegiatan kemahasiswaan",
      "menjalin komunikasi antara mahasiswa dan pihak kampus",
      "mengorganisir acara kampus dan kegiatan sosial",
      "bekerja sama dalam tim untuk memastikan kegiatan berjalan lancar"
    ]
  },
  {
    id: 2,
    title: "Workshop & Campus Event Committee (Secretary)",
    company: "Universitas Dinamika Bangsa",
    period: "2023",
    location: "Jambi, Indonesia",
    color: "#C7D2FE",
    description:
      "bertanggung jawab di bagian administrasi & dokumentasi acara kampus 📋",
    responsibilities: [
      "menyusun notulensi, surat-menyurat, dan dokumen administrasi kegiatan",
      "mengelola arsip dan dokumentasi acara",
      "berkoordinasi dengan panitia dan pemateri",
      "memastikan kelengkapan dokumen sebelum dan sesudah acara"
    ]
  },
  {
    id: 3,
    title: "Graduation & New Student Orientation Committee",
    company: "Universitas Dinamika Bangsa",
    period: "2023 - 2024",
    location: "Jambi, Indonesia",
    color: "#C4F0C4",
    description:
      "terlibat langsung dalam acara besar kampus dengan koordinasi lintas tim 🎉",
    responsibilities: [
      "menangani aspek teknis dan logistik selama acara berlangsung",
      "berkoordinasi dengan tim untuk memastikan kelancaran acara",
      "membantu menyelesaikan kendala yang muncul di lapangan",
      "mengembangkan kemampuan komunikasi dan kerja sama tim"
    ]
  }
];


  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? experiences.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === experiences.length - 1 ? 0 : prev + 1));
  };

  const currentExp = experiences[currentIndex];

  return (
    <section id="experience" className="h-screen flex items-center py-12 px-4 md:px-6" style={{ background: "linear-gradient(135deg, #F0F9FF 0%, #FFF5F7 100%)" }}>
      <div className="max-w-5xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="text-center mb-8">


            <h2 className="text-4xl md:text-5xl font-black mb-2" style={{
              color: "#000",
              textShadow: "4px 4px 0px #FF6B9D"
            }}>
              work experience 💼
            </h2>
            <p className="text-sm font-semibold" style={{ color: "#000", opacity: 0.7 }}>
              dari intern sampe jadi data analyst yang passionate ✨
            </p>
          </div>

          {/* Main Card Container */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentExp.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="relative"
              >
                <div
                  className="rounded-2xl p-6 md:p-8"
                  style={{
                    backgroundColor: "white",
                    border: "3px solid #000",
                    boxShadow: "8px 8px 0px #000"
                  }}
                >
                  {/* Header with icon */}
                  <div className="flex items-start gap-3 mb-4">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        backgroundColor: currentExp.color,
                        border: "2px solid #000",
                        boxShadow: "3px 3px 0px #000"
                      }}
                    >
                      <Briefcase className="w-6 h-6" />
                    </motion.div>

                    <div className="flex-1">
                      <h3 className="text-xl md:text-2xl font-black mb-1" style={{ color: "#000" }}>
                        {currentExp.title}
                      </h3>
                      <p className="text-base font-bold mb-2" style={{
                        color: "#000",
                        opacity: 0.7
                      }}>
                        {currentExp.company}
                      </p>

                      <div className="flex flex-wrap gap-2 text-xs font-bold">
                        <div className="flex items-center gap-1.5 px-2 py-1 rounded-full" style={{
                          backgroundColor: "#FFD1DC",
                          border: "2px solid #000"
                        }}>
                          <Calendar className="w-3 h-3" />
                          <span>{currentExp.period}</span>
                        </div>
                        <div className="flex items-center gap-1.5 px-2 py-1 rounded-full" style={{
                          backgroundColor: "#C7D2FE",
                          border: "2px solid #000"
                        }}>
                          <MapPin className="w-3 h-3" />
                          <span>{currentExp.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm mb-4 leading-relaxed font-medium" style={{ color: "#000" }}>
                    {currentExp.description}
                  </p>

                  {/* Responsibilities */}
                  <div className="space-y-2">
                    <h4 className="font-black text-sm mb-3 flex items-center gap-2" style={{ color: "#000" }}>
                      <Star size={16} fill={currentExp.color} stroke={currentExp.color} />
                      what i did:
                    </h4>
                    {currentExp.responsibilities.map((item, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * idx, duration: 0.3 }}
                        className="flex gap-2 p-2 rounded-lg"
                        style={{
                          backgroundColor: `${currentExp.color}30`
                        }}
                      >
                        <div
                          className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                          style={{ backgroundColor: currentExp.color, border: "1px solid #000" }}
                        />
                        <p className="leading-relaxed font-medium text-xs" style={{ color: "#000" }}>
                          {item}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6">
              <motion.button
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
                onClick={handlePrevious}
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor: "#FF6B9D",
                  border: "2px solid #000",
                  boxShadow: "3px 3px 0px #000"
                }}
              >
                <ChevronLeft className="w-5 h-5" style={{ color: "#000" }} />
              </motion.button>

              {/* Dots Indicator */}
              <div className="flex gap-2">
                {experiences.map((_, idx) => (
                  <motion.button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    whileHover={{ scale: 1.3 }}
                    whileTap={{ scale: 0.9 }}
                    className="rounded-full transition-all"
                    style={{
                      width: currentIndex === idx ? "32px" : "10px",
                      height: "10px",
                      backgroundColor: currentIndex === idx ? "#000" : "#CBD5E1",
                      border: "2px solid #000"
                    }}
                  />
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleNext}
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor: "#C084FC",
                  border: "2px solid #000",
                  boxShadow: "3px 3px 0px #000"
                }}
              >
                <ChevronRight className="w-5 h-5" style={{ color: "#000" }} />
              </motion.button>
            </div>

            {/* Counter */}

          </div>
        </motion.div>
      </div>
    </section>
  );
}