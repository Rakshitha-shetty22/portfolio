import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-center px-6 overflow-hidden">
      
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 animate-gradient-bg"></div>

      {/* Background Shapes */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-white rounded-full opacity-10 animate-pulse"></div>
        <div className="absolute -bottom-32 -right-24 w-96 h-96 bg-white rounded-full opacity-10 animate-pulse"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-5xl md:text-6xl font-extrabold text-white">
          Rakshitha R
        </h1>

        <motion.p
          className="mt-4 text-xl text-gray-200 font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Junior Software Developer · MERN Stack
        </motion.p>

        <motion.p
          className="mt-6 max-w-2xl mx-auto text-gray-200"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Building scalable, performant, and clean web applications
          with React, Node.js, and modern frontend tools.
        </motion.p>

        <motion.div
          className="mt-8 flex justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <a
            href="https://github.com/Rakshitha-shetty22"
            target="_blank"
            className="px-6 py-3 bg-white bg-opacity-20 text-white rounded-lg shadow-lg hover:bg-opacity-40 hover:scale-105 transition transform"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/rakshitha-r-shetty-678a5521a"
            target="_blank"
            className="px-6 py-3 border border-white rounded-lg text-white hover:bg-white hover:text-gray-900 hover:scale-105 transition transform"
          >
            LinkedIn
          </a>
        </motion.div>
      </motion.div>

      {/* Tailwind Gradient Animation */}
      <style jsx>{`
        @keyframes gradient-bg {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-bg {
          background-size: 200% 200%;
          animation: gradient-bg 8s ease infinite;
        }
      `}</style>
    </section>
  );
}
