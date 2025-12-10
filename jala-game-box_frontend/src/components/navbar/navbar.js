// components/AuthNavbar.jsx

import React, { useState } from "react";
import "./navbar.css";
import LoginModal from "../loginModal/loginModal";
import RegisterModal from "../registerModal/registerModal";

import JalaLogoImage from "./assets/JalaLogo.png";

const Navbar = () => {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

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
    handleOpenLogin();
  };

  return (
    <header>
      <nav className="navbar">
        <a href="#" className="logo-link">
          <img
            src={JalaLogoImage}
            alt="logo Jala Gamebox"
            className="logo-img"
          />
        </a>

        <div className="search-bar">
          <input type="text" placeholder="Buscar jogos..." />
          <button className="search-btn">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z" />
            </svg>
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
