"use client";

import { BsArrowDownRight } from "react-icons/bs";

// contains my information.
const services = [
  {
    num: "01",
    tittle: "Full Stack Development",
    description:
      "Building end-to-end web applications using React 19 and Next.js 16 on the frontend with Spring Boot on the backend. Experienced in designing responsive, accessible UIs with Tailwind CSS and TypeScript, and wiring them to robust Java REST APIs. Delivered full-stack projects like Civis (civic issue platform) and ShopSphere (e-commerce) with role-based dashboards, real-time data, and concurrent multi-user support.",
    href: "",
  },
  {
    num: "02",
    tittle: "RESTful API & Microservices",
    description:
      "Designing and building secure, scalable RESTful microservices with Spring Boot and Spring Security. Proficient in JWT-based authentication, fine-grained role-based access control, and third-party integrations such as Razorpay payment gateway with webhook handling and signature verification. Experienced with unit and integration testing using JUnit 5 and Mockito, and familiar with CORS, Gradle, and agile development practices.",
    href: "",
  },
  {
    num: "03",
    tittle: "AI & Computer Vision",
    description:
      "Developing real-time AI-powered systems using Python, OpenCV, and NumPy. Built a hand-gesture recognition pipeline with HSV skin-color detection and contour analysis, classifying four gestures and mapping them to system-level media commands via pynput — achieving sub-100ms response latency through NumPy vectorisation. Experienced with Pandas for data processing and applying computer vision techniques to productivity and automation use cases.",
    href: "",
  },
  {
    num: "04",
    tittle: "Database Design",
    description:
      "Architecting and managing both relational and NoSQL databases to support complex application workflows. Experienced with PostgreSQL for structured schemas and complaint lifecycle management (Civis), and MongoDB for flexible document storage in high-throughput e-commerce platforms (ShopSphere). Skilled in data modelling, schema design, query optimisation, and integrating databases with Spring Boot and Next.js backends.",
    href: "",
  },
];

import { motion } from "framer-motion";

const ServicesSection = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center py-12 w-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: 1,
            y: 0,
            transition: { delay: 0.2, duration: 0.5, ease: "easeOut" },
          }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            My <span className="text-accent">Services</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            I provide a comprehensive range of development services to help bring your ideas to life
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            transition: { delay: 0.4, duration: 0.6, ease: "easeOut" },
          }}
          className="grid grid-cols-1 gap-6"
        >
          {services.map((service, index) => {
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: { 
                    delay: 0.6 + index * 0.1, 
                    duration: 0.5, 
                    ease: "easeOut" 
                  },
                }}
                className="group relative bg-[#232329] rounded-xl p-8 hover:bg-[#2a2a32] transition-all duration-500 border border-white/10 hover:border-accent/30"
              >
                <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-8">
                  {/* Left side - Number and Title */}
                  <div className="flex-shrink-0 lg:w-80">
                    <div className="flex items-center gap-6 mb-4 lg:mb-0">
                      <div className="text-5xl lg:text-6xl font-extrabold text-outline text-transparent group-hover:text-outline-hover transition-all duration-500">
                        {service.num}
                      </div>
                      <div>
                        <h3 className="text-2xl lg:text-3xl font-bold leading-tight text-white group-hover:text-accent transition-all duration-500">
                          {service.tittle}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Right side - Description and Arrow */}
                  <div className="flex-grow flex items-center justify-between gap-6">
                    {/* Service Description */}
                    <p className="text-white/60 leading-relaxed group-hover:text-white/80 transition-all duration-500 text-base lg:text-lg">
                      {service.description}
                    </p>

                    {/* Arrow */}
                    <div className="flex-shrink-0 w-14 h-14 rounded-full bg-white/10 group-hover:bg-accent transition-all duration-500 flex justify-center items-center group-hover:rotate-45 cursor-pointer">
                      <BsArrowDownRight className="text-white group-hover:text-primary text-xl transition-colors duration-500" />
                    </div>
                  </div>
                </div>

                {/* Hover Effect Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;