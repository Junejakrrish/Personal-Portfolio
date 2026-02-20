import { motion } from "framer-motion";

export default function Experience() {
  const experiences = [
    {
      role: "Artificial Intelligence Intern",
      company: "Warpbay Pvt Ltd",
      duration: "May 2025 – Sept 2025",
      description:
        "Developed AI-driven tools and automation for data analysis and reporting.Designed and implemented a chatbot system integrating MongoDB and LLMs for natural language queries on event attendeedata. Conducted financial performance evaluations, built valuation models, and projected future financial outcomes",
    },
    {
      role: "Actuarial Intern",
      company: "Marsh McLennan",
      duration: "June 2024 – July 2024",
      description:
        "Created an automation script using Pywinauto for the Retirement Studio application.Automated tasks including Excel anomaly filtering, name/ID searches, and application navigation.Streamlined assignment of new names to specific tasks in PMTool",
    },
    {
      role: "Research and Trading analyst Intern",
      company: "ANG Capital Qaunts Pvt Ltd",
      duration: "May 2023 – July 2023",
      description:
        "Researched timely investment opportunities in Futures & Options (F&O) using option Greeks and technical chart analysis. Applied and evaluated various options strategies to optimize returns while managing risk exposure.",
    },
  ];

  return (
    <section id="experience" className="relative py-32 px-6 overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.05),transparent_70%)]" />

      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-24">
          Professional <span className="text-yellow-500">Experience</span>
        </h2>

        <div className="relative">
          
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-[2px] bg-white/10 h-full"></div>

          <div className="space-y-20">
            {experiences.map((exp, index) => {
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className={`relative flex ${
                    isLeft ? "justify-start" : "justify-end"
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-5 h-5 bg-yellow-500 rounded-full shadow-lg shadow-yellow-500/40 z-10"></div>

                  <div className="w-full md:w-[45%]">
                    <div className="group p-[1px] rounded-2xl bg-gradient-to-b from-yellow-500/30 to-transparent hover:from-yellow-500/60 transition duration-300">
                      <div className="bg-[#0b0f19] backdrop-blur-xl border border-white/10 rounded-2xl p-8">
                        
                        <p className="text-sm text-gray-400 mb-2">
                          {exp.duration}
                        </p>

                        <h3 className="text-xl font-semibold group-hover:text-yellow-400 transition">
                          {exp.role}
                        </h3>

                        <p className="text-yellow-500 mt-1">
                          {exp.company}
                        </p>

                        <p className="text-gray-400 mt-4 text-sm leading-relaxed">
                          {exp.description}
                        </p>

                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
