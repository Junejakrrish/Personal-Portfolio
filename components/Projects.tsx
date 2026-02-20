export default function Projects() {
  const projects = [
    {
      title: "Automatic Examination Evaluation System",
      description:
        "Built an AI-powered grading system using the streamlit, OCR, and LLMs to extract clean, and evaluate handwritten test papers.Integrated LLAMA 3 and mistral models for intelligent scoring,report generation.",
      tech: ["LLAMA3", "AI", "Mistral", "OCR"],
    },
    {
      title: "Real Time Option Chain Data Pipeline",
      description:
        ":Built a real-time Bank Nifty option chain pipeline using Upstox API, enabling dynamic strike price filtering and automated export of option data and Greeks to Excel for instant analysis",
      tech: ["Python", "Upstox API", "Excel"],
    },
    {
      title: "Comparative Financial Analysis",
      description:
        "Analyzed the Indian Automobile Industry using the financial ratios and common sizestatements, benchmarking the TVS against five competitors to asses relative performance",
      tech: ["Ratios Analysis", "Financial Statements"],
    },
  ];

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">
          Personal <span className="text-yellow-500">Projects</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-xl hover:scale-105 transition duration-300"
            >
              <h3 className="text-xl font-semibold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400 mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-sm bg-white/10 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
