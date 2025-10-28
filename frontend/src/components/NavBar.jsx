import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink } from "react-router-dom";
import SearchIcon from "@mui/icons-material/SearchSharp";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import LocalMallOutlinedIcon from "@mui/icons-material/LocalMallOutlined";
import MenuSharpIcon from "@mui/icons-material/MenuSharp";
import CloseIcon from "@mui/icons-material/Close";
import { ShopContext } from "../context/ShopContext";

const NavBar = () => {
  const [visible, setVisible] = useState(false);
  const {setShowSearch, getCartCount, navigate, token, setToken, setCartItems} = useContext(ShopContext);

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setCartItems({});
    navigate('/login');
  }

  
  return (
    <div className="flex items-center justify-between py-5 font-medium">
      <img src={assets.logo} onClick={() => navigate('/')} className="w-36 cursor-pointer" alt="" />
      <ul className="hidden sm:flex gap-5 text-sm">
        <NavLink
          to="/"
          className={() => `group flex flex-col items-center gap-1`}
        >
          {({ isActive }) => (
            <>
              <p>HOME</p>
              <hr
                className={`h-[1.5px] bg-gray-700 rounded border-none self-start transition-all duration-300 ease-in-out ${
                  isActive ? "w-2/2" : "w-0 group-hover:w-2/2"
                }`}
              />
            </>
          )}
        </NavLink>
        <NavLink
          to="/collection"
          className={() => `group flex flex-col items-center gap-1`}
        >
          {({ isActive }) => (
            <>
              <p>COLLECTION</p>
              <hr
                className={`h-[1.5px] bg-gray-700 rounded border-none self-start transition-all duration-300 ease-in-out ${
                  isActive ? "w-2/2" : "w-0 group-hover:w-2/2"
                }`}
              />
            </>
          )}
        </NavLink>
        <NavLink
          to="/about"
          className={() => `group flex flex-col items-center gap-1`}
        >
          {({ isActive }) => (
            <>
              <p>ABOUT</p>
              <hr
                className={`h-[1.5px] bg-gray-700 rounded border-none self-start transition-all duration-300 ease-in-out ${
                  isActive ? "w-2/2" : "w-0 group-hover:w-2/2"
                }`}
              />
            </>
          )}
        </NavLink>
        <NavLink
          to="/contact"
          className={() => `group flex flex-col items-center gap-1`}
        >
          {({ isActive }) => (
            <>
              <p>CONTACT</p>
              <hr
                className={`h-[1.5px] bg-gray-700 rounded border-none self-start transition-all duration-300 ease-in-out ${
                  isActive ? "w-2/2" : "w-0 group-hover:w-2/2"
                }`}
              />
            </>
          )}
        </NavLink>
      </ul>

      <div className="flex items-center gap-6">
        <SearchIcon onClick={() => setShowSearch(true)} className="w-6 cursor-pointer" />
        <div className="group relative">
          <PersonOutlineOutlinedIcon onClick={() => token ? null : navigate('/login')} className="w-6 cursor-pointer" />
            {/* ------------DropDown-------------- */}
          {token &&
          <div className="absolute right-0 pt-4 hidden group-hover:block z-50">
            <div className="flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded shadow-md">
              <p className="cursor-pointer hover:text-black" onClick={() => navigate('/profile')}>My Profile</p>
              <p className="cursor-pointer hover:text-black" onClick={() => navigate('/orders')}>Orders</p>
              <p className="cursor-pointer hover:text-black" onClick={logout} >LogOut</p>
            </div>
          </div>}
        </div>
        <Link to="/cart" className="relative">
          <LocalMallOutlinedIcon className="w-5 min-w-5" />
          <p className="absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]">
            {getCartCount()}
          </p>
        </Link>
        <div
          onClick={() => setVisible(true)}
          className="block sm:hidden cursor-pointer"
        >
          <MenuSharpIcon className="w-5" />
        </div>
      </div>

      {/*Sidebar Menu for Small Screen*/}
      <div className={`absolute top-0 right-0 bottom-0 transition-all duration-1000 ease-in-out           backdrop-blur-sm bg-white/30 rounded ${visible ? "w-full" : "w-0 overflow-hidden"}`}>
        <div onClick={() => setVisible(false)}className="p-4 flex flex-row-reverse cursor-pointer">
          <CloseIcon className="" />
        </div>
        <div onClick={() => setVisible(false)}>
          <NavLink className={"py-2 pl-6 border-b block"} to="/">Home</NavLink>
          <NavLink className={"py-2 pl-6 border-b block"} to="/collections">Collection</NavLink>
          <NavLink className={"py-2 pl-6 border-b block"} to="/about">About</NavLink>
          <NavLink className={"py-2 pl-6 border-b block"} to="/contact">Contact</NavLink>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
