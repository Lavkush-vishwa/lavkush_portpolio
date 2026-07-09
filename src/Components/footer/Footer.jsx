import React from "react";
import { CiLinkedin } from "react-icons/ci";
import { FaGithub, FaPhoneAlt } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";

const Footer = () => {
  return (
    <footer
      id="footer"
      className="bg-gradient-to-r from-orange-700 to-orange-900 text-white py-10 px-6"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Left Side */}
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            Contact Me
          </h1>
          <p className="text-gray-200 text-lg max-w-md">
            Feel free to reach out for freelance projects, job opportunities,
            or collaborations. I'd love to hear from you.
          </p>
        </div>

        {/* Right Side */}
        <div>
          <ul className="space-y-4 text-base md:text-lg">
            {/* Email */}
            <li className="flex items-center gap-3 hover:text-yellow-300 transition duration-300">
              <MdOutlineEmail size={24} />
              <a href="mailto:kushvishwa0@gmail.com">
                kushvishwa0@gmail.com
              </a>
            </li>

            {/* Phone */}
            <li className="flex items-center gap-3 hover:text-yellow-300 transition duration-300">
              <FaPhoneAlt size={20} />
              <a href="tel:+919876543210">
                +91 8810432970
              </a>
            </li>

            {/* LinkedIn */}
            <li className="flex items-center gap-3 hover:text-yellow-300 transition duration-300">
              <CiLinkedin size={26} />
              <a
                href="https://www.linkedin.com/in/lavkushvish"
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/lavkushvish
              </a>
            </li>

            {/* GitHub */}
            <li className="flex items-center gap-3 hover:text-yellow-300 transition duration-300">
              <FaGithub size={22} />
              <a
                href="https://github.com/Lavkush-vishwa"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/Lavkush-vishwa
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-orange-500 mt-8 pt-5 text-center text-gray-300 text-sm">
        © {new Date().getFullYear()} Lavkush Vishwakarma. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;