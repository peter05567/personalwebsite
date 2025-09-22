"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const skills = [
  { name: "React / Next.js", level: 90 },
  { name: "React Native", level: 85 },
  { name: "Tailwind CSS", level: 80 },
  { name: "JavaScript / TypeScript", level: 85 },
  { name: "Node.js", level: 75 },
];

const experience = [
  {
    year: "2024 - Present",
    title: "Freelance Developer",
    description:
      "Built full-stack web apps and mobile apps for clients using React, Next.js, and React Native.",
  },
  {
    year: "2023",
    title: "Internship - Mobile Developer",
    description:
      "Worked on a team to develop a cross-platform app with Expo and integrated Firebase backend.",
  },
  {
    year: "2022",
    title: "Started Learning Web Development",
    description:
      "Focused on mastering HTML, CSS, JavaScript, and React fundamentals.",
  },
];

const AnimatedHeading = ({ children }) => (
  <motion.div
    className="mb-8 text-center"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
  >
    <h3 className="text-2xl sm:text-3xl font-bold text-white inline-block relative">
      {children}
      <motion.span
        className="absolute left-0 bottom-[-8px] h-[3px] bg-gradient-to-r from-[#0099ff] to-[#00d4ff] rounded-full"
        initial={{ width: 0 }}
        whileInView={{ width: "100%" }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
      />
    </h3>
  </motion.div>
);

const About = () => {
  return (
    <motion.section 
      id="about"
      className="px-4 py-20 bg-[#0f0f0f]"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Main About Section */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left: Image */}
        <motion.div
          className="flex justify-center md:justify-start"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden shadow-2xl border border-[#1f1f1f]">
            <Image
              src="/coding.jpg"
              alt="About me"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 16rem, (max-width: 1024px) 20rem, 24rem"
              priority
            />
          </div>
        </motion.div>

        {/* Right: Text */}
        <motion.div
          className="text-center md:text-left"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            About Me
          </h2>
          <p className="text-[#ADB7BE] text-lg sm:text-xl leading-relaxed mb-6">
            I'm a passionate{" "}
            <span className="text-[#0099ff] font-semibold">
              Mobile & Web Developer
            </span>{" "}
            who loves building beautiful, functional, and modern applications. My
            focus is on crafting seamless user experiences using technologies
            like{" "}
            <span className="text-[#0099ff] font-semibold">React, Next.js</span>{" "}
            and{" "}
            <span className="text-[#0099ff] font-semibold">React Native</span>.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="py-3 px-6 rounded-full bg-gradient-to-r from-[#0099ff] to-[#00d4ff] text-white font-semibold shadow-lg hover:shadow-xl transition"
          >
            Learn More
          </motion.button>
        </motion.div>
      </div>

      {/* Skills Section */}
      <div className="max-w-4xl mx-auto mt-16">
        <AnimatedHeading>My Skills</AnimatedHeading>
        <div className="space-y-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <p className="text-[#ADB7BE] mb-1">{skill.name}</p>
              <div className="w-full bg-[#1f1f1f] h-3 rounded-full overflow-hidden">
                <motion.div
                  className="h-3 bg-gradient-to-r from-[#0099ff] to-[#00d4ff] rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Experience Timeline */}
      <div className="max-w-4xl mx-auto mt-20">
        <AnimatedHeading>Experience & Journey</AnimatedHeading>
        <div className="relative border-l border-[#2a2a2a] pl-6 space-y-10">
          {experience.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
            >
              <div className="absolute -left-3 w-6 h-6 bg-[#0099ff] rounded-full border-2 border-[#0f0f0f]" />
              <h4 className="text-white text-xl font-semibold">{exp.year}</h4>
              <p className="text-[#0099ff] font-semibold">{exp.title}</p>
              <p className="text-[#ADB7BE]">{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default About;
