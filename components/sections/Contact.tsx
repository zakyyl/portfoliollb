"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Instagram } from "lucide-react";

const contacts = [
  {
    label: "Email",
    value: "bellamonica1108@gmail.com",
    href: "mailto:bellamonica1108@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/bellamonica",
    href: "https://linkedin.com/in/bellamonica",
    icon: Linkedin,
  },
  {
    label: "Instagram",
    value: "@bellamonica",
    href: "https://instagram.com/bellamonica",
    icon: Instagram,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen flex items-center px-4 md:px-6 py-20"
      style={{
        background: "linear-gradient(135deg, #FFF5F7 0%, #E0F2FE 100%)",
      }}
    >
      <div className="max-w-4xl mx-auto w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2
            className="text-4xl md:text-5xl font-black mb-3"
            style={{
              color: "#000",
              textShadow: "4px 4px 0px #60A5FA",
            }}
          >
            get in touch 💌
          </h2>
          <p className="max-w-xl mx-auto text-sm md:text-base font-medium opacity-70">
            terbuka untuk diskusi, kolaborasi, atau peluang kerja
            di bidang teknologi & sistem informasi ✨
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
          {contacts.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -6, rotate: -1 }}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-xl text-center transition-all"
                style={{
                  backgroundColor: "white",
                  border: "3px solid #000",
                  boxShadow: "5px 5px 0px #000",
                }}
              >
                <Icon className="mx-auto mb-3 w-6 h-6" />
                <h3 className="font-black text-sm mb-1">{item.label}</h3>
                <p className="text-xs font-semibold opacity-70 break-all">
                  {item.value}
                </p>
              </motion.a>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <a
            href="mailto:bellamonica1108@gmail.com"
            className="inline-block px-10 py-4 rounded-xl font-black text-lg transition-transform hover:scale-105"
            style={{
              backgroundColor: "#000",
              color: "white",
              border: "3px solid #000",
              boxShadow: "6px 6px 0px #FF6B9D",
            }}
          >
            ✉️ Send me an email
          </a>
        </motion.div>
      </div>
    </section>
  );
}
