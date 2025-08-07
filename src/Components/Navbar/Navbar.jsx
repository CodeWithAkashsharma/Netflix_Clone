import React, { useEffect, useRef } from "react";
import "./Navbar.css";
import Logo from "../../assets/logo.png";
import Search from "../../assets/search_icon.svg";
import Bell from "../../assets/bell_icon.svg";
import DownArrow from "../../assets/caret_icon.svg";
import Profile from "../../assets/profile_img.png";
import { logout } from "../../Firebase.js";

const Navbar = () => {
const navRef = useRef();

useEffect(()=>{
  window.addEventListener("scroll",()=>{
    if(window.scrollY>=100){
      navRef.current.classList.add("nav-dark");
    }else{
      navRef.current.classList.remove("nav-dark");

    }
  })
})

  return (
    <div ref={navRef} className="navbar">
      <div className="left">
        <img src={Logo} alt="Logo" />
        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>News & Popular</li>
          <li>My List</li>
          <li>Browse by Languages</li>
        </ul>
      </div>
      <div className="right">
        <img src={Search} alt="Search" />
        <p>Children</p>
        <img src={Bell} alt="Bell" />
        <div className="profile">
          <img src={Profile} alt="Profile" className="profile-icon" />
          <img src={DownArrow} alt="DownArrow" className="downarrow" />
          <div className="dropdown"><p onClick={()=>{logout()}}>Sign Out Of Netflix</p></div>
        </div>
      </div>

    </div>
  );
};

export default Navbar;
