"use client";

import { motion } from "framer-motion";
import { FiAward, FiStar, FiZap } from "react-icons/fi";

const achievements = [
  {
    id: 1,
    icon: <FiStar className="text-2xl" />,
    title: "NPTEL Certificate",
    subtitle: "Python for Data Science",
    issuer: "IIT Madras",
    description: "Completed the Python for Data Science course offered by IIT Madras through the NPTEL platform, covering data analysis, NumPy, Pandas, and visualization.",
  },
  {
    id: 2,
    icon: <FiZap className="text-2xl" />,
    title: "Infosys Certified",
    subtitle: "AWS for Administrators",
    issuer: "Infosys — Cloud & DevOps Track",
    description: "Earned Infosys certification in AWS for Administrators, demonstrating hands-on knowledge of cloud infrastructure, IAM, EC2, S3, and DevOps practices on AWS.",
  },
  {
    id: 3,
    icon: <FiAward className="text-2xl" />,
    title: "HackIndia National Finalist",
    subtitle: "National Hackathon",
    issuer: "HackIndia",
    description: "Reached the national finalist round at HackIndia, one of India's top-tier hackathons, demonstrating strong collaborative problem-solving and rapid prototyping skills under pressure.",
    highlight: true,
  },
];

const AchievementsSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center py-12 relative z-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-5xl mx-auto">
          <div className="space-y-12">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { delay: 0.2, duration: 0.5, ease: "easeOut" },
              }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Achievements <span className="text-accent">&</span> Certificates
              </h2>
              <p className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto">
                Recognitions and certifications that reflect my commitment to continuous learning
                and delivering results under pressure.
              </p>
            </motion.div>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {achievements.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: { delay: 0.3 + index * 0.1, duration: 0.5, ease: "easeOut" },
                  }}
                  className={`relative bg-[#232329] p-8 rounded-xl border transition-all duration-300 group flex flex-col items-center text-center ${
                    item.highlight
                      ? "border-accent/40 hover:border-accent"
                      : "border-white/10 hover:border-accent/30"
                  }`}
                >
                  {item.highlight && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-primary text-xs font-bold px-3 py-1 rounded-full">
                      Featured
                    </span>
                  )}

                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 transition-colors duration-300 ${
                    item.highlight
                      ? "bg-accent/20 text-accent group-hover:bg-accent group-hover:text-primary"
                      : "bg-accent/10 text-accent group-hover:bg-accent/20"
                  }`}>
                    {item.icon}
                  </div>

                  <h3 className="text-lg font-bold mb-1 group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-accent text-sm font-medium mb-1">{item.subtitle}</p>
                  <p className="text-white/40 text-xs mb-4">{item.issuer}</p>
                  <p className="text-white/60 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-accent/3 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
};

export default AchievementsSection;
