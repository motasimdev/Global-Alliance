import React from "react";
import { NavLink } from "react-router";
import logo from "/src/assets/logo/logo.svg";
import Container from "../Container";
import PBase from "../PBase";
import { FaFacebookF, FaLinkedin } from "react-icons/fa6";
import { IoLogoYoutube } from "react-icons/io";
import { FaInstagram } from "react-icons/fa";
import Psm from "../Psm";

const Footer = () => {
  return (
    <>
      <footer className="pt-10 lg:pt-17">
        <Container>
          <div className="">
            {/* Logo */}
            <NavLink
              to={"/"}
              className="flex justify-center"
              
            >
              <img
                src={logo}
                alt="Global Alliance"
                className="w-32 lg:w-42 h-full"
                loading="lazy"
                decoding="async"
              />
            </NavLink>
            {/* Logo */}

            {/* menu list  */}
            <ul className="flex flex-row flex-wrap items-center md:space-x-8 justify-center my-4 lg:my-10">
              <li>
                <NavLink to="/">
                  <PBase
                    text={"Home"}
                    className={
                      "font-semibold py-1.5 px-2 text-secondary hover:text-primary transition duration-300"
                    }
                  />
                </NavLink>
              </li>
              <li>
                <NavLink to="/about-us">
                  <PBase
                    text={"About Us"}
                    className={
                      "font-semibold py-1.5 px-2 text-secondary hover:text-primary transition duration-300"
                    }
                  />
                </NavLink>
              </li>
              <li>
                <NavLink to="/destination">
                  <PBase
                    text={"Destination"}
                    className={
                      "font-semibold py-1.5 px-2 text-secondary hover:text-primary transition duration-300"
                    }
                  />
                </NavLink>
              </li>
              <li>
                <NavLink to="/university">
                  <PBase
                    text={"Universities"}
                    className={
                      "font-semibold py-1.5 px-2 text-secondary hover:text-primary transition duration-300"
                    }
                  />
                </NavLink>
              </li>
              <li>
                <NavLink to="/recruiter">
                  <PBase
                    text={"Recruiter"}
                    className={
                      "font-semibold py-1.5 px-2 text-secondary hover:text-primary transition duration-300"
                    }
                  />
                </NavLink>
              </li>
              <li>
                <NavLink to="/blogs">
                  <PBase
                    text={"Blog"}
                    className={
                      "font-semibold py-1.5 px-2 text-secondary hover:text-primary transition duration-300"
                    }
                  />
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact">
                  <PBase
                    text={"Contact"}
                    className={
                      "font-semibold py-1.5 px-2 text-secondary hover:text-primary transition duration-300"
                    }
                  />
                </NavLink>
              </li>
            </ul>
            {/* menu list  */}

            {/* =========icon list========== */}
            <div className="flex items-center justify-center gap-x-3 pt-2 pb-8 lg:pb-15">
              <NavLink
                to={"https://www.facebook.com/"}
                target="_blank"
                aria-label="Facebook Page"
              >
                <div className="group hover:bg-gray-300 hover:-translate-y-1 transition duration-300 py-3 px-3 bg-secondary rounded-full ">
                  <FaFacebookF className="text-white group-hover:text-primary transition duration-300" />
                </div>
              </NavLink>
              <NavLink to={"https://www.youtube.com"} target="_blank" aria-label="Youtube Channel">
                <div className="group hover:bg-gray-300 hover:-translate-y-1 transition duration-300 py-3 px-3 bg-secondary rounded-full ">
                  <IoLogoYoutube className="text-white group-hover:text-primary transition duration-300" />
                </div>
              </NavLink>
              <NavLink to={"https://www.instagram.com"} target="_blank" aria-label="Instagram Account">
                <div className="group hover:bg-gray-300 hover:-translate-y-1 transition duration-300 py-3 px-3 bg-secondary rounded-full ">
                  <FaInstagram className="text-white group-hover:text-primary transition duration-300" />
                </div>
              </NavLink>
              <NavLink to={"https://www.linkedin.com"} target="_blank" aria-label="Linkedin Account">
                <div className="group hover:bg-gray-300 hover:-translate-y-1 transition duration-300 py-3 px-3 bg-secondary rounded-full ">
                  <FaLinkedin className="text-white group-hover:text-primary transition duration-300" />
                </div>
              </NavLink>
            </div>
            {/* =========icon list========== */}
          </div>
        </Container>
        <div className="py-3 bg-secondary w-full text-center">
          <Psm
            text={" ©2026 All Rights Reserved By Global Alliance"}
            className={"text-white"}
          />
        </div>
      </footer>
    </>
  );
};

export default Footer;
