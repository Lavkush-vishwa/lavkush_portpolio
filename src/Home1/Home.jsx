import React from "react";
import avtarimg from "../Home1/avtarimg.webp";
import TextChanger from "../TextChanger";

function Home() {
  return (
    <div className="text-white flex flex-col-reverse md:flex-row items-center justify-between w-full p-8 md:p-20 gap-10">
      
      {/* Left Section */}
      <div className="md:w-2/4">
        <h1 className="text-3xl md:text-5xl font-bold leading-tight">
          <TextChanger />
        </h1>

        <p className="mt-6 text-base md:text-xl leading-8 text-gray-300">
          Hi, I'm <span className="font-semibold text-white">Lavkush Vishwakarma</span>, 
          a passionate <span className="text-red-400 font-semibold">Full Stack Developer,</span> 
             with <span className="text-red-400 font-semibold">2 years of experience</span> 
          in MERN Stack development. Currently, I am working at{" "}
          <span className="text-red-400 font-semibold">
            Webzent Technologies
          </span>{" "}
          as a Full Stack Developer, where I build scalable and responsive web
          applications using <strong>React.js, Node.js, Express.js, MongoDB,</strong>{" "}
          and modern frontend technologies.

          <br />
          <br />

          I completed my <strong>Master of Computer Applications (MCA)</strong>{" "}
          from the International Institute for Special Education, affiliated
          with <strong>Dr. A. P. J. Abdul Kalam Technical University</strong>,
          graduating with a <strong>7.9 CGPA</strong>.

          <br />
          <br />

          I enjoy solving real-world problems, developing high-quality web
          applications, and continuously learning new technologies to improve my
          skills.
        </p>
       <div className="mt-8">
  <a href="#footer" className="mt-8 px-8 py-3 bg-red-600 rounded-full font-semibold hover:bg-red-700 transition duration-300 hover:scale-105">
          Contact Me
        </a>
       </div>
      
      </div>

      {/* Right Section */}
      {/* <div className="md:w-2/5 flex justify-center">
        <img
          className="w-72 md:w-96 drop-shadow-2xl"
          src={avtarimg}
          alt="Lavkush Vishwakarma"
        />
      </div> */}



      <div className="flex justify-center">
  <img
    src={avtarimg}
    alt="Lavkush Vishwakarma"
    className="w-80 h-80 object-cover rounded-full
    border-4 border-red-500
    shadow-[0_0_40px_rgba(239,68,68,0.5)]
    hover:scale-105 duration-300"
  />
</div>
    </div>
  );
}

export default Home;