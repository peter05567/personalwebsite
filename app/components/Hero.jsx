"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;
    // Get normalized mouse position (-1 to 1)
    const x = (e.clientX / innerWidth) * 2 - 1;
    const y = (e.clientY / innerHeight) * 2 - 1;
    setMousePosition({ x, y });
  };

  const handleDownloadCV = () => {
    const link = document.createElement("a");
    link.href = "/cv.pdf"; // path inside public folder
    link.download = "Dickson-CV.pdf"; // suggested filename
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleHireMe = () => {
    const phoneNumber = "233541275360"; // Your number in international format, without +
    const message = encodeURIComponent(
      "Hi Dickson, I would love to discuss a project with you!"
    );
  
    // Opens WhatsApp (mobile app or web.whatsapp.com on desktop)
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };
  


  return (
    <motion.section
      id="hero"
      className="px-4 py-16 container mx-auto"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
    >
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-10">
        
        {/* Left Section */}
        <motion.div
          className="col-span-7 place-self-center text-center sm:text-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h1
            className="text-white text-4xl sm:text-5xl lg:text-6xl mb-4 font-bold"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            👋 Hi, I'm <span className="text-[#0099ff]">Dickson</span>
          </motion.h1>

          <motion.p
            className="text-[#ADB7BE] text-lg sm:text-xl lg:text-2xl leading-relaxed mb-8 max-w-xl mx-auto sm:mx-0"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            I'm a{" "}
            <span className="text-[#0099ff] font-semibold">Mobile Developer</span>{" "}
            and a{" "}
            <span className="text-purple-500 font-semibold">Web Developer</span>, 
            passionate about building modern, performant, and user-friendly apps.
          </motion.p>

          {/* Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row justify-center sm:justify-start gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
          >
            <motion.button
              onClick={handleHireMe}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="py-3 px-6 rounded-full w-full sm:w-auto bg-gradient-to-r from-[#0099ff] via-purple-600 to-[#00d4ff] text-white font-semibold shadow-lg hover:shadow-2xl transition-all"
            >
              🚀 Hire Me
            </motion.button>

            <motion.button
              onClick={handleDownloadCV}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="py-3 px-6 rounded-full w-full sm:w-auto bg-transparent border border-[#fff] text-[#aaff00c4] font-semibold hover:bg-[#0099ff] hover:border-[#0099ff] hover:text-white transition-all"
            >
              📄 Download CV
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Right Section (Animated Image + Parallax Halo) */}
        <motion.div
          className="col-span-5 flex justify-center lg:justify-end items-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
        >
          <motion.div
            className="relative w-48 h-48 sm:w-64 sm:h-64 lg:w-96 lg:h-96 rounded-full overflow-hidden flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            whileHover={{ scale: 1.05 }}
          >
            {/* Parallax Gradient Halo */}
            <motion.div
              className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#0099ff] via-purple-600 to-[#00d4ff] opacity-40 blur-2xl"
              style={{
                transform: `translate(${mousePosition.x * 20}px, ${
                  mousePosition.y * 20
                }px)`,
              }}
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
            />
            
            {/* Profile Image */}
            <Image
              src="/image.jpeg"
              alt="hero"
              fill
              className="object-cover rounded-full border-[3px] border-[#0099ff] shadow-[0_0_30px_rgba(0,153,255,0.4)] transition-transform duration-500 ease-out"
              sizes="(max-width: 640px) 12rem, (max-width: 1024px) 16rem, 24rem"
              priority
            />
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Hero;
