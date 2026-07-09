import React from "react";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiExpress,
  SiMongodb,
  SiJavascript,
  SiTypescript,
  SiAngular,
  SiTailwindcss,
  SiCloudinary,
  SiRender,
  SiVercel,
} from "react-icons/si";

const Experience = () => {
  const skills = [
    { icon: <FaHtml5 size={40} color="#E34F26" />, name: "HTML5" },
    { icon: <FaCss3Alt size={40} color="#1572B6" />, name: "CSS3" },
    { icon: <SiJavascript size={40} color="#F7DF1E" />, name: "JavaScript" },
    { icon: <SiTypescript size={40} color="#3178C6" />, name: "TypeScript" },
    { icon: <FaReact size={40} color="#61DAFB" />, name: "React.js" },
    { icon: <SiAngular size={40} color="#DD0031" />, name: "Angular" },
    { icon: <FaNodeJs size={40} color="#339933" />, name: "Node.js" },
    { icon: <SiExpress size={40} color="white" />, name: "Express.js" },
    { icon: <SiMongodb size={40} color="#47A248" />, name: "MongoDB" },
    { icon: <SiTailwindcss size={40} color="#38BDF8" />, name: "Tailwind" },
    { icon: <FaBootstrap size={40} color="#7952B3" />, name: "Bootstrap" },
    { icon: <FaGitAlt size={40} color="#F05032" />, name: "Git" },
    { icon: <FaGithub size={40} color="white" />, name: "GitHub" },
    { icon: <SiCloudinary size={40} color="#3448C5" />, name: "Cloudinary" },
    { icon: <SiRender size={40} color="#46E3B7" />, name: "Render" },
    { icon: <SiVercel size={40} color="white" />, name: "Vercel" },
  ];

  return (
    <section id="Experience" className="py-16 px-6 md:px-20 text-white">
      <h1 className="text-4xl font-bold text-center mb-12">
        Experience & Skills
      </h1>

      <div className="grid md:grid-cols-2 gap-12">

        {/* Skills */}
        <div>
          <h2 className="text-2xl font-semibold mb-6">
            Technical Skills
          </h2>

          <div className="grid grid-cols-3 md:grid-cols-4 gap-5">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-zinc-900 hover:bg-red-600 transition duration-300 rounded-xl p-5 flex flex-col items-center gap-2"
              >
                {skill.icon}
                <span className="text-sm">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div>
          <h2 className="text-2xl font-semibold mb-6">
            Professional Experience
          </h2>

          <div className="bg-zinc-900 rounded-xl p-6 border-l-4 border-red-500 shadow-lg">

            <h3 className="text-2xl font-bold text-red-400">
              Full Stack Developer
            </h3>

            <p className="text-lg font-semibold mt-1">
              Webzent Technologies
            </p>

            <p className="text-gray-400 mb-5">
              July 2024 - Present | 2+ Years Experience
            </p>

            <ul className="space-y-3 text-gray-300 list-disc ml-5">

              <li>
                Developed scalable web applications using MERN Stack.
              </li>

              <li>
                Built responsive UI using React.js, Angular,
                Tailwind CSS and Bootstrap.
              </li>

              <li>
                Developed secure REST APIs using Node.js and Express.js.
              </li>

              <li>
                Implemented JWT Authentication and Role-Based Access Control.
              </li>

              <li>
                Integrated MongoDB database and Cloudinary for image uploads.
              </li>

              <li>
                Deployed applications on Render and Vercel.
              </li>

              <li>
                Used Git and GitHub for version control and team collaboration.
              </li>

            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;