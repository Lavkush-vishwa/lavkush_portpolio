import React from "react";
import images from "../../Components/about/images.jpg";
import { IoArrowForward } from "react-icons/io5";

function About1() {
  return (
    <section
      id="About"
      className="text-white py-16 px-6 md:px-20"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
          About Me
        </h2>

        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Image */}
          <div className="md:w-1/3 flex justify-center">
            <img
              src={images}
              alt="About"
              className="rounded-2xl shadow-lg w-72 md:w-96"
            />
          </div>

          {/* Content */}
          <div className="md:w-2/3 space-y-6">

            <div className="flex gap-4">
              <IoArrowForward size={28} className="mt-1 text-red-500" />
              <div>
                <h3 className="text-2xl font-semibold">
                  Full Stack Developer
                </h3>
                <p className="text-gray-300 leading-7">
                  I am a passionate Full Stack Developer with
                  <span className="text-red-400 font-semibold">
                    {" "}2+ years of professional experience
                  </span>
                  {" "}in developing scalable and responsive web applications.
                  Currently, I am working at
                  <span className="text-red-400 font-semibold">
                    {" "}Webzent Technologies
                  </span>
                  {" "}as a Full Stack Developer.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <IoArrowForward size={28} className="mt-1 text-red-500" />
              <div>
                <h3 className="text-2xl font-semibold">
                  Technologies I Work With
                </h3>
                <p className="text-gray-300 leading-7">
                  I have hands-on experience in
                  <strong> MERN Stack </strong>
                  including
                  <strong>
                    {" "}MongoDB, Express.js, React.js, Node.js
                  </strong>
                  . I also develop modern applications using
                  <strong>
                    {" "}Angular, TypeScript, JavaScript, HTML5, CSS3,
                    Tailwind CSS, Bootstrap
                  </strong>
                  and build responsive user interfaces.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <IoArrowForward size={28} className="mt-1 text-red-500" />
              <div>
                <h3 className="text-2xl font-semibold">
                  Development & Deployment
                </h3>
                <p className="text-gray-300 leading-7">
                  I have experience building secure REST APIs, implementing
                  <strong> JWT Authentication</strong>, role-based access,
                  integrating third-party APIs, and managing file uploads using
                  <strong> Cloudinary</strong>. I also deploy applications on
                  <strong> Render</strong> and
                  <strong> Vercel</strong>, while managing source code using
                  <strong> Git</strong> and
                  <strong> GitHub</strong>.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <IoArrowForward size={28} className="mt-1 text-red-500" />
              <div>
                <h3 className="text-2xl font-semibold">
                  My Goal
                </h3>
                <p className="text-gray-300 leading-7">
                  I enjoy solving real-world problems, writing clean and
                  maintainable code, and continuously learning new technologies.
                  My goal is to build high-quality, scalable, and user-friendly
                  web applications that deliver excellent user experiences.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default About1;