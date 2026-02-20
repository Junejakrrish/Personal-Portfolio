"use client";

import Link from "next/link";

export default function EntrepreneurPage() {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-16">

      {/* Back */}
      <Link href="/" className="text-gray-400 hover:text-yellow-500 transition">
        ← Back
      </Link>

      <div className="max-w-6xl mx-auto mt-12">

        <h1 className="text-5xl font-bold text-center mb-4">
          <span className="text-yellow-500">Entrepreneur</span>
        </h1>

        <p className="text-gray-400 text-center mb-16">
          Ideas I’m currently building & exploring
        </p>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Idea One */}
          <div className="bg-white/5 border border-yellow-500/30 p-8 rounded-2xl hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4">
              Synx Analytics
            </h3>

            <p className="text-gray-400 mb-6">
             Our AI startup builds vertical-focused RAG (Retrieval-Augmented Generation) and 
             automation systems that help businesses centralize knowledge, streamline workflows, and reduce repetitive operational tasks. By integrating securely with internal documents, policies, communication tools, and databases, we create intelligent copilots that deliver accurate, context-aware responses and automate routine processes such as onboarding, compliance checks, reporting, and internal support. Instead of generic AI solutions, we focus on industry-specific implementations that improve efficiency,
              lower operational costs, and enable teams to work faster with reliable, data-driven insights.
            </p>

            <div className="flex gap-3 flex-wrap">
              <span className="px-4 py-1 bg-yellow-500/20 rounded-full text-yellow-500 text-sm">AI</span>
              <span className="px-4 py-1 bg-yellow-500/20 rounded-full text-yellow-500 text-sm">Automation</span>
              <span className="px-4 py-1 bg-yellow-500/20 rounded-full text-yellow-500 text-sm">Analytics</span>
              <span className="px-4 py-1 bg-yellow-500/20 rounded-full text-yellow-500 text-sm">Prediction</span>
            </div>
          </div>

          {/* Idea Two */}
          <div className="bg-white/5 border border-yellow-500/30 p-8 rounded-2xl hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4">
              SecureGo
            </h3>

            <p className="text-gray-400 mb-6">
              Urban bike/scooty taxi platforms have made commuting faster and more affordable, but safety perception and rider comfort—especially for women—remain major concerns.
               Many female riders hesitate to use two-wheeler taxis due to lack of control over captain matching and limited trust-based safeguards, while female captains often face restricted earning opportunities within traditional systems. 
               Our platform addresses this gap by prioritizing female-to-female ride matching by default, giving riders greater comfort and control without enforcing rigid segregation. If a female captain is unavailable, riders are offered a consent-based option to proceed with a highly vetted, top-rated captain selected through a dynamic trust scoring system that evaluates behavior, reliability, and safety history—not just ratings. By combining preference-driven matching, behavioral trust algorithms, and transparent ride allocation, the platform redefines urban mobility around safety, accountability, and user empowerment rather than just speed or price.
            </p>

            <div className="flex gap-3 flex-wrap">
              <span className="px-4 py-1 bg-yellow-500/20 rounded-full text-yellow-500 text-sm">Safety-First Mobility</span>
              <span className="px-4 py-1 bg-yellow-500/20 rounded-full text-yellow-500 text-sm">Preference-Driven Rides</span>
              <span className="px-4 py-1 bg-yellow-500/20 rounded-full text-yellow-500 text-sm">Trust-Based Matching</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
