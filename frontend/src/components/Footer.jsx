import React from "react";
import { assets } from "../assets/assets";
import { NavLink, useLocation } from "react-router-dom";
import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

const Footer = () => {
  const { navigate } = useContext(ShopContext);
  const location = useLocation();
  const isActive = location.pathname === "/whatsapp" || "/email" || "/linkedin";

  return (
    <div>
      <hr className="border-gray-300 rounded" />
      <div className="mb-5 flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 mt-20 text-sm">
        <div>
          <img src={assets.logo} onClick={() => navigate('/')} className="w-36 mb-5 cursor-pointer" />
          <p className="text-gray-600 w-full md:w-2/3">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis et
            quasi quibusdam tenetur temporibus, impedit quaerat autem fugiat
            optio dolore aspernatur ut veniam accusantium? Reiciendis velit
            alias distinctio expedita soluta!
          </p>
        </div>
        <div>
          <p className="text-xl font-medium mb-5 ">COMPANY</p>
          <ul className="text-gray-600 flex flex-col gap-1">
            <NavLink to={"/"} className={"hover:underline"}>
              Home
            </NavLink>
            <NavLink to={"/about"} className={"hover:underline"}>
              About
            </NavLink>
            <NavLink className={"hover:underline"}>Delivery</NavLink>
            <NavLink to={"/privacyandpolicy"} className={"hover:underline"}>
              Privacy & policy
            </NavLink>
          </ul>
        </div>
        <div>
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="text-gray-600 flex flex-col gap-1">
            <a
              href="https://wa.me/923131647722?text=Hello%20I%20want%20more%20info%20about%20product."
              target="_blank"
              rel="noopener noreferrer"
              className={`hover:underline ${
                isActive ? "active-navlink" : "inactive-navlink"
              }`}
            >
              <WhatsAppIcon/> +92-313-1647722
            </a>
            <a
              href="mailto:khubaibashraf09@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`hover:underline flex ${
                isActive ? "active-navlink" : "inactive-navlink"
              }`}
            >
              <EmailIcon/>khubaibashraf09@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/khubaib-ashraf-049760331/"
              target="_blank"
              rel="noopener noreferrer"
              className={`hover:underline ${
                isActive ? "active-navlink" : "inactive-navlink"
              }`}
            >
              <LinkedInIcon />LinkedIn
            </a>
          </ul>
        </div>
      </div>
      <div>
        <hr className="border-gray-300 rounded" />
        <p className="py-5 text-sm text-center">
          © Copyright 2025@ genztech.dev - All Right Reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
