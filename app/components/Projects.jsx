"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";

const allProjects = [
  {
    title: "Portfolio Website",
    description: "A sleek personal website built with Next.js, TailwindCSS, and Framer Motion.",
    image: "/coding.jpg",
    liveLink: "https://your-portfolio-link.com",
    github: "https://github.com/yourgithub/portfolio",
    category: "Web",
  },
  {
    title: "Chat App",
    description: "A real-time chat application using Firebase, React Native, and Expo.",
    image: "/coding.jpg",
    liveLink: "https://your-chatapp-demo.com",
    github: "https://github.com/yourgithub/chatapp",
    category: "Mobile",
  },
  {
    title: "MoodLens",
    description: "A voice-based mood tracker with Spotify integration for music recommendations.",
    image: "/coding.jpg",
    liveLink: "https://your-moodlens-demo.com",
    github: "https://github.com/yourgithub/moodlens",
    category: "Mobile",
  },
  {
    title: "UI Kit",
    description: "A modern UI components kit for developers with TailwindCSS.",
    image: "/coding.jpg",
    liveLink: "https://your-uikit-demo.com",
    github: "https://github.com/yourgithub/uikit",
    category: "UI/UX",
  },
];

const categories = ["All", "Web", "Mobile", "UI/UX"];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  exit: { opacity: 0, y: 30, transition: { duration: 0.4 } },
};

const ProjectCard = ({ project }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-50, 50], [10, -10]);
  const rotateY = useTransform(x, [-50, 50], [-10, 10]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    x.set(offsetX);
    y.set(offsetY);
  };

  const resetTilt = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      className="relative rounded-xl overflow-hidden shadow-lg bg-[#181818] group cursor-pointer"
      style={{ rotateX, rotateY }}
      variants={cardVariants}
      exit="exit"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      transition={{ type: "spring", stiffness: 150, damping: 12 }}
    >
      {/* Glow Layer */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle at var(--x) var(--y), rgba(0,153,255,0.3), transparent 60%)",
        }}
        animate={{
          "--x": x.get() + "px",
          "--y": y.get() + "px",
        }}
        transition={{ type: "spring", stiffness: 120, damping: 15 }}
      />

      {/* Project Image */}
      <div className="relative w-full h-40">
        <Image src={project.image} alt={project.title} fill className="object-cover" />
      </div>

      {/* Overlay */}
      <motion.div
        className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-center p-4"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
      >
        <h3 className="text-lg font-bold text-white mb-2">{project.title}</h3>
        <p className="text-[#ADB7BE] text-sm mb-4">{project.description}</p>
        <div className="flex gap-3">
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 px-4 rounded-full bg-gradient-to-r from-[#0099ff] to-[#00d4ff] text-white font-semibold shadow hover:shadow-lg transition"
          >
            Live
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 px-4 rounded-full border border-[#0099ff] text-[#0099ff] font-semibold hover:bg-[#0099ff] hover:text-white transition"
          >
            Code
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const filteredProjects =
    selectedCategory === "All"
      ? allProjects
      : allProjects.filter((p) => p.category === selectedCategory);

  return (
    <motion.section 
        id="projects"
        className="px-4 py-20 bg-[#0f0f0f]"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Side (Animated Image) */}
        <motion.div
          className="lg:col-span-5 flex justify-center lg:justify-start"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          animate={{ y: [0, -15, 0] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden shadow-2xl border border-[#1f1f1f]">
            <Image
              src="/coding.jpg"
              alt="Projects Illustration"
              fill
              className="object-cover"
              priority
            />
          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          className="lg:col-span-7 space-y-8"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Section Title */}
          <div className="text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl font-bold text-white relative inline-block">
              Projects
              <motion.span
                className="absolute left-0 bottom-[-6px] h-[3px] bg-gradient-to-r from-[#0099ff] to-[#00d4ff] rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              />
            </h2>
            <p className="text-[#ADB7BE] mt-3 text-lg max-w-xl">
              Here are some of my recent works — browse by category.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-[#0099ff] to-[#00d4ff] text-white shadow-lg"
                    : "bg-[#1f1f1f] text-[#ADB7BE] hover:bg-[#2a2a2a]"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </div>

          {/* Projects Grid with Glow + Tilt */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <AnimatePresence mode="wait">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Projects;
