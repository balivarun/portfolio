"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { FiGithub, FiExternalLink } from "react-icons/fi";

const projects = [
  {
    id: 1,
    title: "Civis",
    period: "Jan 2026 – Apr 2026",
    description: "Built a multi-user civic issue reporting platform with role-based dashboards for Citizens and Admins, supporting real-time complaint status updates, image upload, and geo-location tracking. Designed secure RESTful microservices with Spring Boot and Spring Security, enabling concurrent multi-user access with JWT-based authentication and fine-grained role-based access control. Architected a PostgreSQL schema for complaint lifecycle management and delivered a collaborative React.js admin dashboard with real-time status tracking across user roles. Wrote unit and integration tests using JUnit 5 and Mockito for the Spring Boot service layer.",
    techStack: "React, Java, Spring Boot, PostgreSQL, JWT, Spring Security, JUnit 5, Mockito",
    image: "/civis.png",
    github: "https://github.com/balivarun",
    demo: null,
    category: ["Full Stack"],
    status: "completed"
  },
  {
    id: 2,
    title: "ShopSphere",
    period: "Dec 2025 – Jan 2026",
    description: "Built a multi-user e-commerce platform with Next.js 16 and Tailwind CSS, supporting concurrent buyer and admin sessions backed by Spring Boot REST APIs and MongoDB. Implemented multi-role authentication with Spring Security and JWT, and integrated Razorpay payment gateway with real-time order creation, webhook handling, and signature verification. Developed real-time email notification and auto-reply system using Spring Mail and Node Mailer, enabling instant communication between users and the platform.",
    techStack: "Next.js 16, TypeScript, Java, Spring Boot, JWT, MongoDB, Razorpay, REST API",
    image: "/shopsphere.png",
    github: "https://github.com/balivarun",
    demo: null,
    category: ["Full Stack"],
    status: "completed"
  },
  {
    id: 3,
    title: "Task Management System",
    period: null,
    description: "Developed a comprehensive task management application utilizing modern web technologies. Implemented RESTful API architecture with MongoDB database integration to ensure scalable data persistence and efficient CRUD operations. Leveraged Vite build tool for optimized development workflow with hot module replacement, while maintaining code quality through ESLint configuration and comprehensive testing framework using Gradle.",
    techStack: "React 19, TypeScript, Spring Boot 3.5, Java 17, MongoDB, REST API, Vite, Gradle, ESLint, Tailwind CSS, CORS, Microservices",
    image: "/todo.avif",
    github: "https://github.com/balivarun",
    demo: null,
    category: ["Full Stack"],
    status: "completed"
  },
  {
    id: 4,
    title: "YouTube Automation with Hand Gestures",
    period: null,
    description: "Developed an intelligent YouTube automation system using computer vision and machine learning. Implemented hand gesture recognition to control video playback including pause/resume functionality, 10-second forward/backward seeking, and volume control. The system uses OpenCV for real-time hand detection, NumPy for efficient data processing, and PyInput for seamless system integration.",
    techStack: "Python, OpenCV, PyInput, NumPy, Computer Vision, Machine Learning, Hand Gesture Recognition",
    image: "/youtube_automation.webp",
    github: "https://github.com/balivarun",
    demo: null,
    category: ["Python/AI"],
    status: "completed"
  },
  {
    id: 5,
    title: "Rock Paper Scissors Game",
    period: null,
    description: "Developed a classic Rock Paper Scissors game using Python with an interactive command-line interface. Implemented game logic with random library for computer choices, user input validation, and dynamic score tracking system. Features include real-time score updates, game statistics, and multiple rounds gameplay with clean user experience and robust error handling.",
    techStack: "Python, Random Library, Command Line Interface, Game Logic, Score Tracking, Input Validation",
    image: "/rock_paper.png",
    github: "https://github.com/balivarun",
    demo: null,
    category: ["Python/AI"],
    status: "completed"
  }
];

const filters = ["All", "Full Stack", "Python/AI"];

const WorkSection = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = activeFilter === "All"
    ? projects
    : projects.filter((p) => p.category.includes(activeFilter));

  return (
    <section className="min-h-screen flex items-center justify-center py-12 relative z-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-8">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { delay: 0.2, duration: 0.5, ease: "easeOut" },
              }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                My <span className="text-accent">Work</span>
              </h2>
              <p className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
                A collection of projects that showcase my skills in full-stack development,
                software engineering, and AI/computer vision solutions.
              </p>
            </motion.div>

            {/* Filter Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.3, duration: 0.4 } }}
              className="flex items-center justify-center gap-3 flex-wrap"
            >
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-5 py-2 rounded-full text-sm font-medium border transition-all duration-300 ${
                    activeFilter === filter
                      ? "bg-accent text-primary border-accent"
                      : "border-white/20 text-white/60 hover:border-accent/50 hover:text-white"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </motion.div>

            {/* Projects Grid */}
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 lg:gap-12 mt-12"
            >
              <AnimatePresence>
                {filtered.map((project, index) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: { delay: index * 0.08, duration: 0.4, ease: "easeOut" },
                    }}
                    exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                    className="bg-[#232329] p-8 rounded-xl border border-white/10 hover:border-accent/30 transition-all duration-300 group flex flex-col"
                  >
                    {/* Image with hover overlay */}
                    <div className="relative w-full h-56 bg-gradient-to-br from-accent/20 to-accent/5 rounded-lg mb-6 overflow-hidden">
                      {project.image ? (
                        <Image
                          src={project.image}
                          alt={project.title}
                          width={400}
                          height={224}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-4xl font-bold text-accent/30">{project.title[0]}</span>
                        </div>
                      )}

                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 rounded-lg">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-12 h-12 bg-white/10 hover:bg-accent hover:text-primary rounded-full flex items-center justify-center text-white transition-all duration-200"
                            title="View on GitHub"
                          >
                            <FiGithub className="text-xl" />
                          </a>
                        )}
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-12 h-12 bg-white/10 hover:bg-accent hover:text-primary rounded-full flex items-center justify-center text-white transition-all duration-200"
                            title="Live Demo"
                          >
                            <FiExternalLink className="text-xl" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Title & Period */}
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <h3 className="text-xl font-bold group-hover:text-accent transition-colors text-left">
                        {project.title}
                      </h3>
                      {project.period && (
                        <span className="text-white/40 text-xs shrink-0 mt-1">{project.period}</span>
                      )}
                    </div>

                    {/* Description */}
                    <p className="text-white/60 text-sm mb-4 line-clamp-4 text-left flex-1">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    {project.techStack && (
                      <div className="mt-4">
                        <p className="text-accent text-xs font-semibold mb-2 text-left">Tech Stack:</p>
                        <p className="text-white/50 text-xs leading-relaxed text-left">
                          {project.techStack}
                        </p>
                      </div>
                    )}

                    {/* GitHub link button */}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 flex items-center gap-2 text-white/40 hover:text-accent text-xs transition-colors w-fit"
                      >
                        <FiGithub className="text-base" />
                        <span>View on GitHub</span>
                      </a>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { delay: 0.8, duration: 0.5, ease: "easeOut" },
              }}
              className="mt-12"
            >
              <a href="https://github.com/balivarun" target="_blank" rel="noopener noreferrer">
                <Button
                  variant="outline"
                  className="px-8 py-6 text-lg hover:bg-accent hover:text-primary hover:border-accent transition-all duration-300"
                >
                  View All Projects
                </Button>
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/3 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
};

export default WorkSection;
