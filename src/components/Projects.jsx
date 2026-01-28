import { motion } from "framer-motion";

function ProjectCard({ title, desc, tech }) {
  return (
    <motion.div
      className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-md hover:shadow-xl transition-transform transform hover:-translate-y-2"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <h3 className="text-2xl font-semibold text-white mb-3">{title}</h3>
      <p className="text-gray-400 mb-4">{desc}</p>

      <div className="flex flex-wrap gap-2">
        {tech.map((t) => (
          <span
            key={t}
            className="text-sm bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white px-3 py-1 rounded-full"
          >
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-24">
      <motion.h2
        className="text-4xl font-bold text-black mb-12 inline-block relative"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Projects
        <span className="block w-24 h-1 mt-2 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 rounded-full animate-pulse"></span>
      </motion.h2>

      {/* ================= PERSONAL PROJECTS ================= */}
      <div className="mb-16">
        <h3 className="text-2xl font-semibold text-blue-400 mb-6">
          Personal Projects
        </h3>

        <div className="grid md:grid-cols-2 gap-8">
          <ProjectCard
            title="Video Streaming Platform"
            desc="Built a highly optimized end-to-end video streaming platform with advanced search and debounced input to reduce unnecessary API calls."
            tech={["React", "Redux", "Tailwind CSS", "REST APIs"]}
          />

          <ProjectCard
            title="Netflix GPT"
            desc="Developed a Netflix-inspired UI with GPT-powered content recommendations to enhance user engagement."
            tech={["React", "Redux", "Tailwind CSS", "OpenAI API"]}
          />

          <ProjectCard
            title="DevTinder"
            desc="Developer networking application with authentication and full CRUD functionality for connection requests."
            tech={["React", "Node.js", "Express", "MongoDB"]}
          />
        </div>
      </div>

      {/* ================= COMPANY PROJECTS ================= */}
      <div>
        <h3 className="text-2xl font-semibold text-blue-400 mb-6">
          Company Projects
        </h3>

        <div className="grid md:grid-cols-2 gap-8">
          <ProjectCard
            title="Complit – Security & Compliance Platform"
            desc="Contributed to building a scalable security and compliance web application with responsive dashboards and reusable components."
            tech={["React", "Material UI", "REST APIs"]}
          />

          <ProjectCard
            title="HirePanda – Smart Hiring Platform"
            desc="Built dynamic and responsive user interfaces to streamline hiring workflows and improve recruiter efficiency."
            tech={["React", "Tailwind CSS", "API Integration"]}
          />
        </div>
      </div>
    </section>
  );
}
