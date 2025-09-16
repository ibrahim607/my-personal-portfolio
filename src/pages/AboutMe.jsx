import React from "react";
import { Link } from "react-router-dom";
import CvToggle from "../components/CvToggle";

export default function AboutMe() {
  return (
    <div className="min-h-screen backdrop-blur-sm bg-grey/100 text-white px-4 py-16 flex flex-col items-center">
      <div className="max-w-3xl text-center">
        <h1 className="text-4xl font-bold mb-6">About Me</h1>

        {/* === Summary === */}
        <p className="text-lg text-white leading-relaxed mb-10">
          I’m Ibrahim — a freelance full-stack developer focused on building
          robust backend systems and responsive frontend interfaces. I
          specialize in Java + Spring Boot for backend APIs and React.js for
          dynamic user experiences. I love working on real-world solutions and
          taking projects from concept to deployment.
        </p>

        {/* === CV Buttons === */}

        {/* === Skills === */}
       <div className="mb-12">
  <h2 className="text-2xl font-semibold mb-4">Skills</h2>
  <ul className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-white">
    <li>React.js</li>
    <li>Angular</li>
    <li>TypeScript</li>
    <li>Java</li>
    <li>Spring Boot</li>
    <li>Oracle SQL</li>
    <li>Supabase</li>
    <li>REST APIs</li>
    <li>Authentication & Authorization</li>
    <li>Microservices</li>
    <li>Kubernetes</li>
    <li>CI/CD</li>
    <li>Git & GitHub</li>
    <li>Scrum</li>
  </ul>
</div>
        {/* === Experience === */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Experience</h2>
          <div className="space-y-6 text-left text-white">
            <div>
              <h3 className="text-lg font-bold text-white">
                Team Lead — Medical Reservation System (Graduation Project)
              </h3>
              <p>
                Led a team of 5 to build a full-stack healthcare appointment and
                consultation platform using React and Spring Boot with Oracle
                DB. Designed backend architecture, handled validation, error
                handling, and authentication for internal employee access.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                Full-Stack Developer — The Wild Oasis (Personal Project)
              </h3>
              <p>
                Built a fully functional hotel management dashboard from
                scratch, first using Supabase and later upgraded to a custom
                Spring Boot + Oracle backend for enterprise-grade performance.
                Implemented secure role-based access, complete CRUD operations,
                and a clean, responsive user interface with React.js and
                Tailwind CSS. Designed the system to be easily adaptable for
                hotels, rental platforms, or property management clients.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                Freelance Projects
              </h3>
              <p>
                Working on freelance gigs focusing on building fast, responsive,
                and functional websites using modern stacks. Always looking to
                help businesses turn their ideas into scalable web applications.
              </p>
            </div>
          </div>
        </div>
        <CvToggle />
        <div className="flex flex-col space-x-4 mb-12 items-center mt-5">
          <a
            href="/1.pdf"
            download
            className="px-6 py-2 w-36 bg-purple-700 hover:text-black transition duration-300 ease-in-out shadow text-white font-bold rounded-md mb-5"
          >
            Download Résumé
          </a>
          <Link
            to="/projects"
            className="px-6 mr-4 py-2 w-36 bg-purple-700 hover:text-black transition duration-300 ease-in-out shadow text-white font-bold rounded-md"
          >
            View My Projects
          </Link>
        </div>
      </div>
    </div>
  );
}
