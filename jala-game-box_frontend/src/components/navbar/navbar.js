import React, { useContext, useState } from "react";
import "./navbar.css";
import LoginModal from "../loginModal/loginModal";
import RegisterModal from "../registerModal/registerModal";
import { useNavigate } from "react-router-dom"; 

import JalaLogoImage from "./assets/JalaLogo.png";
import { Authcontext } from "../../context/auth";


const Navbar = () => {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  
  
  const { token } = useContext(Authcontext);
  const navigate = useNavigate(); 

 
  
  const handleOpenLogin = (e) => {
    if (e) e.preventDefault();
    setIsRegisterOpen(false);
    setIsLoginOpen(true);
  };

  const handleOpenRegister = (e) => {
    if (e) e.preventDefault();
    setIsLoginOpen(false);
    setIsRegisterOpen(true);
  };

  const handleCloseLogin = () => setIsLoginOpen(false);
  const handleCloseRegister = () => setIsRegisterOpen(false);


  const handleOverlayClick = (e, closeModal) => {
    if (e.target.classList.contains("overlay")) {
      closeModal();
    }
  };

  const handleProfileClick = () => {
    if (token) {
      navigate("/user");
      handleCloseLogin();
    } else {
      handleOpenLogin();
    }
  };

  return (
    <header>
      <nav className="navbar">
        <a href="/" className="logo-link">
          <img
            src={JalaLogoImage}
            alt="logo Jala Gamebox"
            className="logo-img"
          />
        </a>

        <div className="search-bar">
          <input type="text" placeholder="Buscar jogos..." />
          <button className="search-btn">
           
            🔍
          </button>
        </div>

        <div className="user-profile" onClick={handleProfileClick}>
          <div className="avatar"></div>
          <div className="profile-arrow">▼</div>
        </div>
      </nav>

     
      <LoginModal
        isOpen={isLoginOpen}
        onClose={handleCloseLogin}
        onSwitchToRegister={handleOpenRegister}
        handleOverlayClick={handleOverlayClick}
        
      />

      <RegisterModal
        isOpen={isRegisterOpen}
        onClose={handleCloseRegister}
        onSwitchToLogin={handleOpenLogin}
        handleOverlayClick={handleOverlayClick}

      />
      
     
    </header>
  );
};

export default Navbar;