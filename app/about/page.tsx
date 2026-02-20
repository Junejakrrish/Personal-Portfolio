// "use client";

// import Link from "next/link";
// import Image from "next/image";

// export default function AboutPage() {
//   return (
//     <div className="min-h-screen bg-black text-white px-6 py-16">

//       {/* Back Button */}
//       <Link href="/" className="text-gray-400 hover:text-yellow-500 transition">
//         ← Back
//       </Link>

//       <div className="max-w-6xl mx-auto mt-12 grid md:grid-cols-2 gap-16 items-center">

//         {/* Left Card with Photo */}
//         <div className="bg-white/5 border border-white/10 rounded-3xl h-[450px] flex items-center justify-center overflow-hidden">
//           <Image
//             src="/image.jpeg"
//             alt="Krrish Juneja"
//             width={400}
//             height={400}
//             className="rounded-2xl object-cover w-[80%] h-[80%]"
//           />
//         </div>

//         {/* Right Content */}
//         <div>
//           <h1 className="text-5xl font-bold mb-6">
//             About <span className="text-yellow-500">Me</span>
//           </h1>

//           <p className="text-gray-350 mb-6 leading-relaxed">
//             Hi! I’m Krrish Juneja — a Finance-focused MBA Tech student at NMIMS with a strong background in Data Science and Artificial Intelligence, 
//             driven by a deep interest in financial markets, analytics, and AI-powered innovation.
//           </p>

//           <p className="text-gray-300 mb-6 leading-relaxed">
//             I have built AI-powered solutions such as an Automatic Examination Evaluation System integrating LLMs like LLAMA 3 and Mistral, and developed a real-time Bank Nifty option chain data pipeline using Upstox API for automated derivatives analysis.
//              My experience spans financial modeling, valuation, capital budgeting, and quantitative trading strategies.
//           </p>

//           <p className="text-gray-300 mb-6 leading-relaxed">
//             Through internships at Warpbay, Marsh McLennan, and ANG Capital Quants,
//             I have worked on AI automation, financial performance evaluation, valuation modeling, and options strategy research. I am particularly passionate
//             about leveraging Generative AI and analytics to solve real-world financial and operational problems.
//           </p>

//           <p className="text-gray-350 leading-relaxed">
//             Having interned across finance and tech domains, I bring a blend of quantitative thinking, technical execution, and stakeholder collaboration. I aim to build a career in finance, consulting, or fintech where technology and financial insight intersect to create scalable impact.
//           </p>
//         </div>

//       </div>
//     </div>
//   );
// }


"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";

export default function AboutPage() {
  const router = useRouter();

  const skills = [
    "Finance",
    "Quant Trading",
    "Generative AI",
    "Data Science",
    "Valuation",
    "Options Strategy",
  ];

  const stats = [
    { number: "3+", label: "Internships" },
    { number: "5+", label: "AI Projects" },
    { number: "100%", label: "Passion Driven" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-neutral-950 to-black text-white px-6 py-20">

      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="text-gray-400 hover:text-yellow-500 transition flex items-center gap-2 group"
      >
        <span className="group-hover:-translate-x-1 transition">←</span>
        Back
      </button>

      {/* MAIN SECTION */}
      <div className="max-w-6xl mx-auto mt-16 grid md:grid-cols-2 gap-20 items-center">

        {/* LEFT SIDE - IMAGE */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>

          <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 flex items-center justify-center h-[480px]">
            <Image
              src="/image.jpeg"
              alt="Krrish Juneja"
              width={450}
              height={450}
              priority
              className="rounded-2xl object-cover w-full h-full"
            />
          </div>
        </div>

        {/* RIGHT SIDE - CONTENT */}
        <div>
          <h1 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
            About <span className="text-yellow-500">Me</span>
          </h1>

          <p className="text-gray-300 mb-6 leading-relaxed text-lg">
            Hi! I’m <span className="text-white font-semibold">Krrish Juneja</span> — a Finance-focused MBA Tech student at NMIMS with a strong background in Data Science and Artificial Intelligence, driven by deep interest in financial markets, analytics, and AI innovation.
          </p>

          <p className="text-gray-400 mb-6 leading-relaxed">
            I have built AI-powered solutions including an Automatic Examination Evaluation System integrating LLMs like LLaMA 3 and Mistral, and developed a real-time Bank Nifty option chain data pipeline using the Upstox API for automated derivatives analysis. My expertise spans financial modeling, valuation, capital budgeting, and quantitative trading strategies.
          </p>

          <p className="text-gray-400 mb-6 leading-relaxed">
            Through internships at Warpbay, Marsh McLennan, and ANG Capital Quants, I have worked on AI automation, financial performance evaluation, valuation modeling, and options strategy research. I am particularly passionate about leveraging Generative AI to solve real-world financial challenges.
          </p>
          <p className="text-gray-300 mb-6 leading-relaxed">
            Having interned across finance and tech domains, I bring a blend of quantitative thinking, technical execution, and stakeholder collaboration. I aim to build a career in finance, consulting, or fintech where technology and financial insight intersect to create scalable impact.
          </p>

          <div className="mt-8">
            <button
              onClick={() => router.push("/contact")}
              className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-6 py-3 rounded-full transition duration-300 shadow-lg hover:shadow-yellow-500/30"
            >
              Let’s Connect
            </button>
          </div>
        </div>
      </div>

      {/* SKILLS SECTION */}
      <div className="max-w-6xl mx-auto mt-24 text-center">
        <h2 className="text-3xl font-semibold mb-10">
          Core <span className="text-yellow-500">Expertise</span>
        </h2>

        <div className="flex flex-wrap gap-4 justify-center">
          {skills.map((skill, index) => (
            <span
              key={index}
              className="px-6 py-3 rounded-full border border-white/10 
              bg-white/5 backdrop-blur-md 
              text-gray-300 hover:text-yellow-400 
              hover:border-yellow-500/40 
              hover:bg-yellow-500/10
              transition duration-300 cursor-default"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* STATS SECTION */}
      <div className="max-w-6xl mx-auto mt-24">
        <div className="grid md:grid-cols-3 gap-12 text-center">

          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 
              rounded-2xl p-10 
              hover:border-yellow-500/30 
              hover:scale-105 
              transition duration-300"
            >
              <h2 className="text-5xl font-bold text-yellow-500">
                {item.number}
              </h2>
              <p className="text-gray-400 mt-4 text-lg">
                {item.label}
              </p>
            </div>
          ))}

        </div>
      </div>

    </div>
  );
}


