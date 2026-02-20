// export default function Certifications() {
//   const certifications = [
//     {
//       title: "Generative AI - Udemy",
//     },
//     {
//       title: "Future Trading - Zerodha Varsity",
//     },
//     {
//       title: "Algorithmic Trading Strategies in Python - Udemy",
//     },
//     {
//       title: "Deep Learning Specialization – Coursera",
//     },
//   ];

//   return (
//     <section id="certifications" className="py-24 px-6">
//       <div className="max-w-6xl mx-auto">
//         <h2 className="text-4xl font-bold text-center mb-16">
//           <span className="text-yellow-500">Certifications</span>
//         </h2>

//         <div className="grid md:grid-cols-2 gap-8">
//           {certifications.map((cert, index) => (
//             <div
//               key={index}
//               className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-xl hover:scale-105 transition duration-300"
//             >
//               <div className="flex items-center gap-4">
//                 <div className="w-10 h-10 flex items-center justify-center rounded-full bg-yellow-500/20 text-yellow-500 text-xl">
//                   🏅
//                 </div>
//                 <h3 className="text-lg font-semibold">{cert.title}</h3>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

import { motion } from "framer-motion";

export default function Certifications() {
  const certifications = [
    { title: "Generative AI", issuer: "Udemy" },
    { title: "Future Trading", issuer: "Zerodha Varsity" },
    { title: "Algorithmic Trading Strategies in Python", issuer: "Udemy" },
    { title: "Deep Learning Specialization", issuer: "Coursera" },
  ];

  return (
    <section
      id="certifications"
      className="relative py-28 px-6 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(234,179,8,0.08),transparent_70%)]" />

      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-20">
          <span className="text-yellow-500">Certifications</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative p-[1px] rounded-2xl bg-gradient-to-r 
                         from-yellow-500/30 via-transparent to-yellow-500/30 
                         hover:from-yellow-500/60 hover:to-yellow-500/60 
                         transition-all duration-300"
            >
              <div className="bg-[#0b0f19] rounded-2xl p-8 backdrop-blur-xl">
                <h3 className="text-xl font-semibold 
                               group-hover:text-yellow-400 
                               transition-colors duration-300">
                  {cert.title}
                </h3>
                <p className="text-gray-400 mt-2 text-sm">
                  {cert.issuer}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

