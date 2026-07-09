import React from "react";
import BannerImg from "../../Components/Projects/BannerImg.jpg";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const ProjectCard = ({
  title,
  description,
  tech,
  github,
  demo,
}) => {
  return (
    <div className="bg-zinc-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-red-500/20 hover:-translate-y-2 duration-300">

      <img
        src={BannerImg}
        alt={title}
        className="w-full h-48 object-cover"
      />

      <div className="p-6">

        <h2 className="text-2xl font-bold mb-3">
          {title}
        </h2>

        <p className="text-gray-300 text-sm leading-6">
          {description}
        </p>

        <span className="inline-block mt-4 bg-red-600 px-3 py-1 rounded-full text-sm">
          {tech}
        </span>

        <div className="flex gap-4 mt-6">

          <a
            href={demo}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 duration-300"
          >
            <FaExternalLinkAlt />
            Live Demo
          </a>

          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-lg hover:bg-black duration-300"
          >
            <FaGithub />
            Code
          </a>

        </div>

      </div>
    </div>
  );
};

export default ProjectCard;