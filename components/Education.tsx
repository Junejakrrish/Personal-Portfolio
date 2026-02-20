// export default function Education() {
//   return (
//     <section id="education" className="py-24 px-6">
//       <div className="max-w-4xl mx-auto text-center">
//         <h2 className="text-4xl font-bold mb-16">
//           <span className="text-yellow-500">Education</span>
//         </h2>

//         <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-10 rounded-xl hover:scale-105 transition duration-300">
//           <div className="text-yellow-500 text-4xl mb-6">🎓</div>

//           <h3 className="text-2xl font-semibold mb-2">
//             MBA.Tech 
//           </h3>

//           <p className="text-yellow-500 mb-2">
//              MBA,Finance & B.tech Data Science 
//           </p>

//           <p className="text-gray-400 mb-6">2021 – 2026</p>

//           <p className="text-gray-400">
//             Focused on artificial intelligence, data structures, and software
//             engineering. Active member of coding clubs and hackathon teams.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// }


import { motion } from "framer-motion";

export default function Education() {
  return (
    <section id="education" className="relative py-28 px-6 overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.06),transparent_70%)]" />

      <div className="max-w-4xl mx-auto">
        
        <h2 className="text-4xl font-bold text-center mb-20">
          <span className="text-yellow-500">Education</span>
        </h2>

        <div className="relative border-l border-white/10 ml-4 space-y-16">

          {/* MBA.Tech */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative pl-10"
          >
            {/* Dot */}
            <div className="absolute -left-[9px] top-2 w-4 h-4 bg-yellow-500 rounded-full shadow-lg shadow-yellow-500/40"></div>

            <div className="group p-[1px] rounded-2xl bg-gradient-to-r from-yellow-500/30 via-transparent to-yellow-500/30">
              <div className="bg-[#0b0f19] backdrop-blur-xl rounded-2xl p-10 border border-white/10">
                
                <h3 className="text-2xl font-semibold mb-2 group-hover:text-yellow-400 transition">
                  MBA.Tech
                </h3>

                <p className="text-yellow-500 mb-2">
                  MBA Finance & B.Tech Data Science - NMIMS University, Mumbai
                </p>

                <p className="text-gray-400 mb-4">2021 – 2026</p>

                <p className="text-gray-400 leading-relaxed">
                  A dual degree program combining Finance and technology, focused on artificial intelligence, data structures along with knowledge of business management, financial analysis, and strategic decision-making.
                </p>

              </div>
            </div>
          </motion.div>

          {/* School Education */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative pl-10"
          >
            {/* Dot */}
            <div className="absolute -left-[9px] top-2 w-4 h-4 bg-white/40 rounded-full"></div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-2xl">
              
              <h3 className="text-xl font-semibold mb-2">
                Hillwoods Academy 
              </h3>

              <p className="text-gray-400 mb-2">
                Science Stream (PCM)
              </p>

              <p className="text-gray-400">
                Completed foundational studies in Mathematics, Physics, 
                and Computer Science.
              </p>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
