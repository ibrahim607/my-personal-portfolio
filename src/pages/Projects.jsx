import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "Wild Oasis — Front End",
    description:
      "React SPA for hotel management: dashboards, CRUD, auth & real-time updates. Connected to a Spring Boot API.",
    warning: " This is a Desktop only app it doesnt work properly on phones!!!!",
    github: "https://github.com/ibrahim607/The-wild-oasis",
    demo: "https://the-wild-oasis-app-react.netlify.app",
  },
  {
    title: "Coffee Menu",
    description:
      "Get ready to level up your coffee game! Dive into our fun menu and find your next favorite brew. Just tap on any drink to unlock its secret ingredients and easy-to-follow instructions. It's like having a personal barista in your pocket, minus the apron!",
    github: "https://github.com/ibrahim607/coffee-menu-app",
    demo: "https://coffeemenuibrahimyasin.netlify.app/menu", 
  },
  {
    title: "Wild Oasis — Back End",
    description:
      "Spring Boot REST API with Oracle DB, JWT authentication, validation, and complete CRUD powering Wild Oasis.",
    github: "https://github.com/ibrahim607/Wild-oasis-Spring-boot-backend",
    demo: null,
  },
  {
    title: "WorldWise",
    description:
      "An interactive map-based travel tracking app built with React, custom hooks, and global state. Easily log and view trips around the globe.",
    github: "https://github.com/ibrahim607/worldwise",
    demo: null,
  },
];

export default function Projects() {
  return (
    <div className="flex flex-col">
      <section
        id="projects"
        className="w-full max-w-5xl mx-auto px-4 py-16 flex flex-col gap-10"
      >
        <h2 className="text-3xl font-bold text-amber-50 text-center">
          Projects
        </h2>

        <div className="grid sm:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-black/70 text-white p-6 rounded-2xl shadow-md backdrop-blur-md hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-sm text-gray-300 mb-4">
                {project.description}
              </p>

              <p className="mb-5 text-red-400">{project.warning? project.warning : ""}</p>

              <div className="flex gap-3">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 transition text-sm"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>
                )}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded bg-gray-800 hover:bg-gray-900 transition text-sm"
                >
                  <FaGithub />
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Link
        to="/contact"
        className="inline-block mx-auto px-6 py-3 bg-purple-700 hover:text-black transition duration-300 ease-in-out shadow text-white font-bold rounded-md"
      >
        Contact Me!
      </Link>
    </div>
  );
}
