// "use client";

// import Link from "next/link";

// export default function ContactPage() {
//   return (
//     <div className="min-h-screen bg-black text-white px-6 py-16">

//       {/* Back Button */}
//       <Link href="/" className="text-gray-400 hover:text-yellow-500 transition">
//         ← Back
//       </Link>

//       <div className="max-w-6xl mx-auto mt-10 grid md:grid-cols-2 gap-16">

//         {/* Left Form */}
//         <div>
//           <h1 className="text-5xl font-bold mb-4">
//             Get in <span className="text-yellow-500">Touch</span>
//           </h1>

//           <p className="text-gray-400 mb-10">
//             Have something to discuss? I’d love to hear from you.
//           </p>

//           <div className="space-y-6">

//             <input
//               type="text"
//               placeholder="Your name"
//               className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-yellow-500"
//             />

//             <input
//               type="email"
//               placeholder="your@email.com"
//               className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-yellow-500"
//             />

//             <textarea
//               placeholder="Tell me about your project, idea, or anything..."
//               rows={6}
//               className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-yellow-500"
//             />

//             <button className="w-full bg-yellow-500 text-black py-4 rounded-xl font-semibold hover:scale-105 transition">
//               Send Message
//             </button>

//           </div>
//         </div>

//         {/* Right Contact Info */}
//         <div>
//           <h2 className="text-2xl font-semibold mb-8">
//             Or reach me directly
//           </h2>

//           <div className="space-y-6">

//             <div className="bg-white/5 border border-white/10 p-6 rounded-xl">
//               <p className="text-gray-400">Email</p>
//               <p className="text-lg">krrishjuneja2003@gmail.com</p>
//             </div>

//             <div className="bg-white/5 border border-white/10 p-6 rounded-xl">
//               <p className="text-gray-400">Phone</p>
//               <p className="text-lg">+91 7217829303</p>
//             </div>

//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }




"use client";

import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-16">

      {/* Back Button */}
      <Link href="/" className="text-gray-400 hover:text-yellow-500 transition">
        ← Back
      </Link>

      <div className="max-w-6xl mx-auto mt-10 grid md:grid-cols-2 gap-16">

        {/* Left Form */}
        <div>
          <h1 className="text-5xl font-bold mb-4">
            Get in <span className="text-yellow-500">Touch</span>
          </h1>

          <p className="text-gray-400 mb-10">
            Have something to discuss? I’d love to hear from you.
          </p>

          <form
            action="https://formspree.io/f/xqedddyz"
            method="POST"
            className="space-y-6"
          >
            <input
              type="text"
              name="name"
              placeholder="Your name"
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-yellow-500"
            />

            <input
              type="email"
              name="email"
              placeholder="your@email.com"
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-yellow-500"
            />

            <textarea
              name="message"
              placeholder="Tell me about your project, idea, or anything..."
              rows={6}
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-yellow-500"
            />

            <button
              type="submit"
              className="w-full bg-yellow-500 text-black py-4 rounded-xl font-semibold hover:scale-105 transition"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Right Contact Info */}
        <div>
          <h2 className="text-2xl font-semibold mb-8">
            Or reach me directly
          </h2>

          <div className="space-y-6">

            <div className="bg-white/5 border border-white/10 p-6 rounded-xl">
              <p className="text-gray-400">Email</p>
              <p className="text-lg">krrishjuneja2003@gmail.com</p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-xl">
              <p className="text-gray-400">Phone</p>
              <p className="text-lg">+91 7217829303</p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
