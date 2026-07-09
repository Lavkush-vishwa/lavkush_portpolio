import React from "react";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "SingleRequest.io",
    description:
      "Designed and developed the complete frontend using Angular 21 and Bootstrap. Built responsive dashboards, employee management, invoice, expense and dynamic form modules with API integration.",

    tech: "Angular 21 • Bootstrap • TypeScript",

    github: "#",
    demo: "https://singlerequest.io/",
  },

  {
    title: "Workferry",
    description:
      "Developed a complete HR Management System using MERN Stack with JWT Authentication, Role-Based Access Control and Employee Management.",

    tech: "React • Node • Express • MongoDB",

    github: "#",
    demo: "https://workferry.com/",
  },

  {
    title: "Hospital Management",
    description:
      "Developed hospital management modules including patient records, appointments, responsive UI and API integration.",

    tech: "Angular • Node.js • MongoDB",

    github: "#",
    demo: "#",
  },

  {
    title: "Book Store App",
    description:
      "Full Stack Book Store application with CRUD operations and responsive design.",

    tech: "React • Node.js • MongoDB",

    github: "https://github.com/Lavkush-vishwa/BookStore-App",
    demo: "#",
  },

  {
    title: "Barcode Generator",
    description:
      "Generate barcode instantly from text using JavaScript with responsive UI.",

    tech: "React • JavaScript",

    github: "#",
    demo: "#",
  },

  {
    title: "Local Service Finder",
    description:
      "Platform to search nearby services with authentication and admin dashboard.",

    tech: "MERN Stack",

    github: "#",
    demo: "#",
  },
];

const Project = () => {
  return (
    <section id="Project" className="py-16 px-6 md:px-20 text-white">

      <h1 className="text-4xl font-bold text-center mb-12">
        Featured Projects
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}

      </div>

    </section>
  );
};

export default Project;