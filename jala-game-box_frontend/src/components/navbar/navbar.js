// components/AuthNavbar.jsx

import React, { useContext, useState } from "react";
import "./navbar.css";
import LoginModal from "../loginModal/loginModal";
import RegisterModal from "../registerModal/registerModal";
import { useNavigate } from "react-router-dom"; // <-- NOVO

import JalaLogoImage from "./assets/JalaLogo.png";
import { Authcontext } from "../../context/auth";

const Navbar = () => {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  
  // 1. Obter token do contexto e inicializar navigate
  const { token } = useContext(Authcontext);
  const navigate = useNavigate(); // <-- NOVO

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

  // 2. Lógica Condicional no Clique do Perfil
  const handleProfileClick = () => {
    if (token) {
      // Logado: Redireciona para /user
      navigate("/user");
      handleCloseLogin();
    } else {
      // Não Logado: Abre o modal de login (comportamento padrão)
      handleOpenLogin();
    }
  };

  return (
    <header>
      <nav className="navbar">
        {/* ... (restante do código da navbar) ... */}
        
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
            {/* ... (SVG) ... */}
          </button>
        </div>

        <div className="user-profile" onClick={handleProfileClick}>
          <div className="avatar"></div>
          <div className="profile-arrow">▼</div>
        </div>
      </nav>

      {/* Modais */}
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