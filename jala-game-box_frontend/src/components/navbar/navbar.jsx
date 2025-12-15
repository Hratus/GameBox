import React, { useContext, useState, useEffect, useRef } from "react"; // CORRIGIDO: Adicionado useEffect e useRef
import LoginModal from "../loginModal/loginModal";
import RegisterModal from "../registerModal/registerModal";
import { useNavigate } from "react-router-dom"; 
import './navbar.css'
import JalaLogoImage from "./assets/JalaLogo.png";
import { Authcontext } from "../../context/auth"; 
import userAvatar from './assets/usuario.png'

const Navbar = ({ onSearch }) => {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(""); 
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null); 
  
  const { token, logout, resposta } = useContext(Authcontext);
  const navigate = useNavigate(); 

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownRef]);
 
  const executeSearch = (e) => {
    e.preventDefault(); 
    if(onSearch) {
        onSearch(searchTerm); 
        setIsDropdownOpen(false); 
    }
  };


  const handleOpenLogin = (e) => {
    if (e) e.preventDefault();
    setIsRegisterOpen(false);
    setIsLoginOpen(true);
    setIsDropdownOpen(false);
  };

  const handleOpenRegister = (e) => {
    if (e) e.preventDefault();
    setIsLoginOpen(false);
    setIsRegisterOpen(true);
    setIsDropdownOpen(false);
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
      setIsDropdownOpen(prev => !prev); 
    } else {
      handleOpenLogin();
    }
  };


  const handleLogout = () => {
    logout(); 
    setIsDropdownOpen(false);
  }


  const handleGoToProfile = () => {
    setIsDropdownOpen(false);
    navigate("/user");
  }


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

        <form className="search-bar" onSubmit={executeSearch}> 
          <input 
            type="text" 
            placeholder="Buscar jogos..." 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit" className="search-btn"> 
            🔍
          </button>
        </form>

      
        <div className="profile-area" ref={dropdownRef}> 

            <div className="user-profile" onClick={handleProfileClick}>
              <div className="avatar">
                <img src={userAvatar} className="user_avatar" alt="Avatar do Usuário"/>
              </div>
              <div className="profile-arrow">▼</div>
            </div>
            
          
            {token && isDropdownOpen && (
                <div className="profile-dropdown">
             
                    <span className="dropdown-username">{resposta?.username || "Usuário"}</span>
                    
                    <button onClick={handleGoToProfile} className="dropdown-button">
                        Meu Perfil
                    </button>
                    <button onClick={handleLogout} className="dropdown-button logout-btn">
                        Sair
                    </button>
                </div>
            )}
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