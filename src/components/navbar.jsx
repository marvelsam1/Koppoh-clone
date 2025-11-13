import React, { useEffect, useState } from "react";
// import { RiMenu3Fill } from "react-icons/ri";
import { LiaTimesSolid } from "react-icons/lia";
// import Logo from "../assets/icons/CIMD LOGO 2.png";
import { FiMenu } from "react-icons/fi";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css"; // You can also use <link> for styles
// ..
AOS.init();

const Navbar = () => {
  const navMenu = [
    { id: 1, path: "/", link: "home", text: "Home" },
    { id: 2, path: "/about", link: "about-us", text: "About Us" },
    { id: 3, path: "/solutions", link: "solutions", text: "Our Solutions" },
    { id: 4, path: "/invest", link: "invest", text: "Invest" },
    // { id: 5, path: "/blog", link: "blog", text: "Blog" },
  ];

  const [isOpen, setIsOpen] = useState(false);
  const hanldeMobileMenu = () => {
    setIsOpen(!isOpen);
  };

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Scroll to the top of the page on each navigation
    window.scrollTo(0, 0);
  }, [location.pathname]); // Triggered every time the path changes

  return (
    <div className="flex sticky top-0 bg-white z-9999 items-center lg:px-24 md:px-10 px-4 py-7 md:py-5 justify-between shadow-lg">
      <div className="lg:text-xl cursor-pointer md:text-sm text-sm flex items-center md:gap-2 gap-1">
        <img
          onClick={() => navigate("/")}
          src="data:image/png;base64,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"
          alt=""
        />
        {/* <p className="text-primaryPurple font-bold">Clear-Icon-Medical</p> */}
      </div>
      <div className="flex md:flex-row flex-col gap-10">
        <ul className="lg:flex hidden gap-12 lg:gap-10 md:gap-4  items-center">
          {navMenu?.map((menu) => (
            <NavLink
              to={menu?.path}
              className={({ isActive }) =>
                `cursor-pointer text-[1.05rem]   ${
                  isActive
                    ? "  text-[#0D2182] lg:font-semibold lg:text-[0.95rem]"
                    : " text-gray-600 "
                }`
              }
              key={menu?.id}
            >
              {menu?.text}
            </NavLink>
          ))}
        </ul>
        {/* 013C02 - <Green>0D2182</Green> */}

        <div className="flex items-center gap-5">
          <div>
            <p className="text-[#0D2182] font-semibold cursor-pointer hidden md:block">
              Login
            </p>
          </div>
          <button
            onClick={() => navigate("/book-appointment")}
            className="hidden lg:block font-semibold tracking-tight py-3 lg:px-7 md:px-5 bg-transparent text-[#0D2182] border-2 rounded-md border-[#0D2182] "
          >
            Apply Now
          </button>
        </div>
      </div>

      {/* mobile-button */}
      <div className={`block lg:hidden `} onClick={hanldeMobileMenu}>
        {isOpen ? (
          <LiaTimesSolid className="text-3xl" />
        ) : (
          <FiMenu className="text-3xl" />
        )}
      </div>

      {/* mobile-menu */}
      {isOpen && (
        <motion.div
          className="fixed top-0 inset-0 z-20 flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Overlay */}
          <div
            className="bg-black opacity-30 w-full h-full"
            onClick={() => setIsOpen(false)}
          ></div>
          <motion.section
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.4 }}
            className="bg-white px-6 h-full w-[85%] pt-4 pb-10 flex flex-col justify-between lg:hidden fixed bottom-0 left-0 z-20 top-0"
          >
            <div className="flex flex-col gap-8">
              <div
                onClick={() => navigate("/")}
                className="lg:text-xl md:text-sm text-lg flex items-center md;gap-2 gap-1"
              >
                <img
                  src="data:image/png;base64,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"
                  alt=""
                />
              </div>

              <ul className="flex flex-col gap-7">
                {navMenu?.map((menu) => (
                  <NavLink
                    to={menu?.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `cursor-pointer ${
                        isActive
                          ? " text-primaryPurple font-semibold  text-[1.2rem]"
                          : "text-[1rem]  text-gray-600"
                      }`
                    }
                    key={menu?.id}
                  >
                    {menu?.text}
                  </NavLink>
                ))}
              </ul>
            </div>

            <button
              onClick={() => {
                setIsOpen(false);
                navigate("/book-appointment");
              }}
              className="rounded-full py-3 lg:px-7 md:px-5 bg-primaryPurple text-white md:text-sm lg:text-base"
            >
              Get Started
            </button>
          </motion.section>
        </motion.div>
      )}
    </div>
  );
};
export default Navbar;
