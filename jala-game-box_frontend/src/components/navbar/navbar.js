import React, { useContext, useState } from "react"; 
import LoginModal from "../loginModal/loginModal";
import RegisterModal from "../registerModal/registerModal";
import { useNavigate } from "react-router-dom"; 

import JalaLogoImage from "./assets/JalaLogo.png";
import { Authcontext } from "../../context/auth";


const Navbar = ({ onSearch }) => {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(""); 
  
  const { token } = useContext(Authcontext);
  const navigate = useNavigate(); 

 
  const executeSearch = (e) => {
    e.preventDefault(); 
    if(onSearch) {
        onSearch(searchTerm); 
    }
  };


  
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