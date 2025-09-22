"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Mail, Phone, Github, MessageCircle } from "lucide-react";

const Contacts = () => {
  // Simple animations defined right here
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const slideInLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const slideInRight = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <motion.section
      id="contact"
      className="px-4 py-20 container mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
      variants={fadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {/* Left Column - Profile Image */}
      <motion.div
        variants={slideInLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="flex justify-center md:justify-start"
      >
        <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden shadow-xl">
          <Image
            src="/image.jpeg"
            alt="profile"
            fill
            className="object-cover"
            priority
          />
        </div>
      </motion.div>

      {/* Right Column - Contact Info */}
      <motion.div
        variants={slideInRight}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="space-y-6 text-center md:text-left"
      >
        <h2 className="text-3xl font-bold text-white mb-4">Get in Touch</h2>

        <div className="flex flex-col space-y-4">
          {/* Email */}
          <motion.a
            href="mailto:fdyeboah1@gmail.com"
            className="flex items-center gap-3 text-lg text-gray-300 hover:text-[#00d4ff] transition-colors justify-center md:justify-start"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Mail size={24} /> fdyeboah1@gmail.com
          </motion.a>

          {/* Phone */}
          <motion.a
            href="tel:+233541275360"
            className="flex items-center gap-3 text-lg text-gray-300 hover:text-[#00d4ff] transition-colors justify-center md:justify-start"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Phone size={24} /> +233 541 275 360 
          </motion.a>

          {/* WhatsApp */}
          <motion.a
            href="https://wa.me/233541275360"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-lg text-gray-300 hover:text-[#00d4ff] transition-colors justify-center md:justify-start"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <MessageCircle size={24} /> WhatsApp Me
          </motion.a>

          {/* GitHub */}
          <motion.a
            href="https://github.com/peter05567"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-lg text-gray-300 hover:text-[#00d4ff] transition-colors justify-center md:justify-start"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github size={24} /> github.com/peter05567
          </motion.a>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Contacts;
