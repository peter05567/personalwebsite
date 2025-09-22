"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navlinks = [
  { title: "Home", href: "#hero" },
  { title: "About", href: "#about" },
  { title: "Projects", href: "#projects" },
  { title: "Contact", href: "#contact" },
];

const menuVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.2, ease: "easeIn" } },
};

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);

  // Scroll spy for active section
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`);
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  // Detect scroll for navbar + logo animation
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md shadow-md transition-colors duration-300 ${
        scrolled
          ? "bg-gradient-to-r from-[#0a0a0a] via-[#101010] to-[#0a0a0a] bg-opacity-95"
          : "bg-gradient-to-r from-[#0099ff] via-purple-600 to-[#00d4ff] bg-opacity-80"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3 text-white">
        {/* Logo with Animation */}
        <Link href="/" className="flex items-center gap-2">
          <motion.div
            animate={{
              scale: scrolled ? 0.9 : 1,
              filter: scrolled
                ? "drop-shadow(0px 0px 10px rgba(0,153,255,0.6))"
                : "drop-shadow(0px 0px 0px rgba(0,0,0,0))",
            }}
            transition={{ type: "spring", stiffness: 150, damping: 15 }}
            className="flex items-center gap-2"
          >
            <Image src="/vercel.svg" alt="Logo" width={40} height={40} />
            <span className="text-2xl font-bold">Dickson.dev</span>
          </motion.div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:block">
          <ul className="flex space-x-8">
            {navlinks.map((link) => (
              <li key={link.title}>
                <Link
                  href={link.href}
                  className={`transition-colors ${
                    activeSection === link.href
                      ? "text-white font-bold border-b-2 border-white"
                      : "text-[#E2E8F0] hover:text-white"
                  }`}
                >
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-md focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Animated Mobile Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-menu"
            className="md:hidden bg-[#0f0f0f] bg-opacity-95 backdrop-blur-md"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={menuVariants}
          >
            <ul className="flex flex-col items-center space-y-4 py-4">
              {navlinks.map((link) => (
                <li
                  key={link.title}
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center"
                >
                  <Link
                    href={link.href}
                    className={`block py-2 transition-colors ${
                      activeSection === link.href
                        ? "text-white font-bold border-b-2 border-white"
                        : "text-[#E2E8F0] hover:text-white"
                    }`}
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default NavBar;
