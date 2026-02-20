import { motion } from "framer-motion";

export default function Achievements() {
  const impacts = [
    "High Commendation at Narsee Monjee Model United Nation -2023",
    "Placement coordinator NMIMS – 2023",
    "Google Development Student Club Member",
  ];

  return (
    <section
      id="social"
      className="relative py-32 px-6 overflow-hidden"
    >
      {/* Subtle Glow Background */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.06),transparent_70%)]" />

      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-24">
          Achievements and  <span className="text-yellow-500">Position of Responsibility</span>
        </h2>

        <div className="space-y-12">
          {impacts.map((headline, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="group relative p-[1px] rounded-3xl 
                         bg-gradient-to-r from-yellow-500/30 via-transparent to-yellow-500/30 
                         hover:from-yellow-500/70 hover:to-yellow-500/70
                         transition-all duration-300"
            >
              <div className="bg-[#0b0f19] border border-white/10 backdrop-blur-xl 
                              rounded-3xl px-12 py-14 text-center">
                
                <h3 className="text-2xl md:text-3xl font-semibold leading-snug 
                               group-hover:text-yellow-400 
                               group-hover:scale-[1.02] 
                               transition duration-300">
                  {headline}
                </h3>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
