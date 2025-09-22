"use client"; // page is a client component because we are using motion
import React from "react";
import Hero from "./components/Hero";
import NavBar from "./components/NavBar";
import About from "./components/About";
import Projects from "./components/Projects";
import Contacts from "./components/Contacts";
import { motion } from "framer-motion";

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: "easeOut" },
  }),
};

const Page = () => {
  return (
    <section className="flex min-h-screen flex-col bg-gradient-to-r from-[#121212] via-[#00d4ff] to-white">
      <NavBar />
      <main className="container mx-auto px-4 py-10 space-y-20">
        {/* Hero Section */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          custom={0.1}
        >
          <Hero />
        </motion.div>

        {/* About Section */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          custom={0.2}
        >
          <About />
        </motion.div>

        {/* Projects Section */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          custom={0.3}
        >
          <Projects />
        </motion.div>
        {/* Contact Section */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          custom={0.4}>
            <Contacts />
          </motion.div>
      </main>
    </section>
  );
};

export default Page;
