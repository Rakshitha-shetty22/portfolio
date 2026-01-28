import { motion } from "framer-motion";

export default function Experience() {
  const techStack = ["React", "Redux", "Tailwind CSS", "Material UI", "REST APIs"];

  return (
    <section
      id="experience"
      className="bg-gradient-to-b from-gray-900 to-gray-950 py-24"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Heading */}
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold text-white mb-2">Experience</h2>
          <p className="text-gray-400">Where I’ve worked and what I’ve built</p>
        </motion.div>

        {/* Experience Card */}
        <motion.div
          className="relative bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-md hover:shadow-xl transition-transform transform hover:-translate-y-2"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <span className="absolute -top-4 left-6 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white text-sm px-4 py-1 rounded-full animate-pulse">
            Current
          </span>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-2xl font-semibold text-white">
                Junior Software Developer
              </h3>
              <p className="text-blue-400 mt-1">Technomers · Mangalore</p>
            </div>

            <p className="text-gray-400 mt-3 md:mt-0">
              June 2023 – Present
            </p>
          </div>

          <hr className="border-gray-800 my-6" />

          {/* Responsibilities */}
          <ul className="space-y-3 text-gray-300">
            {[
              "Built scalable and reusable React components for dashboards",
              "Integrated multiple REST APIs and managed UI state efficiently",
              "Optimized performance by reducing re-renders and load time",
              "Improved UI/UX and mobile responsiveness across devices",
            ].map((task, idx) => (
              <li key={idx} className="flex gap-3">
                <span className="text-blue-500 animate-pulse">▹</span>
                {task}
              </li>
            ))}
          </ul>

          {/* Tech Stack */}
          <div className="mt-6 flex flex-wrap gap-3">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="text-sm bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white px-3 py-1 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
