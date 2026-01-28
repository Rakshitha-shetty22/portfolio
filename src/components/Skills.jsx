import { motion } from "framer-motion";

const skills = [
 "Javascript" , "React", "Redux", "Tailwind CSS", "Material UI",
  "Node.js", "MongoDB", "Docker", "Redis", "REST APIs"
];

export default function Skills() {
  return (
    <section id="skills" className="bg-gray-950 py-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Heading */}
        <motion.h2
          className="text-4xl font-bold text-white mb-12 relative inline-block"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Skills
          <span className="block w-24 h-1 mt-2 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 rounded-full animate-pulse"></span>
        </motion.h2>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill}
              className="bg-gray-800 rounded-xl p-6 text-center text-white font-semibold shadow-md cursor-pointer transform transition-all hover:scale-105 hover:shadow-xl hover:bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
