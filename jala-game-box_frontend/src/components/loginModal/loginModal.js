// components/LoginModal.jsx

import React, { useContext, useState } from "react";
import { Authcontext } from "../../context/auth";

const LoginModal = ({
  isOpen,
  onClose,
  onSwitchToRegister,
  handleOverlayClick,
}) => {
  // 1. Gerenciamento de estado para os campos do formulário
  const [username, setUsername] = useState("");
  const [password, setpassword] = useState("");
  const [isLoading, setIsLoading] = useState(false); // Opcional: para desabilitar o botão durante o login
  const {signIn} = useContext(Authcontext)
  if (!isOpen) return null;

  
  const handleSubmit = async (e) => {
    
    e.preventDefault(); 
    
  
    if (isLoading) return; 

    
    setIsLoading(true);

    try {
      
      const result = await signIn(username, password);
      
      
      if (result) {
        
        onClose(); 
        
       
        console.log("Login successful, result:", result);
      }
      
    } catch (error) {
      console.error("Login failed in component:", error);
    } finally {
     
      setIsLoading(false);
    }
  };

  return (
    <div
      id="overlay"
      className="overlay"
      onClick={(e) => handleOverlayClick(e, onClose)}
      style={{ display: "flex" }}
    >
      <div className="login-card">
        <div className="login-header">
          <h2>Login</h2>
        </div>
        
        {/* 4. Conecte a função handleSubmit ao evento onSubmit do form */}
        <form className="login-form" onSubmit={handleSubmit}>
          
          <label>Usuário</label>
          <input 
            type="text" // Alterado para 'email' ou 'text' conforme o que você espera
            placeholder="usuario" 
            value={username} // Vincula o estado ao valor do input
            onChange={(e) => setUsername(e.target.value)} // Atualiza o estado ao digitar
            required
          />

          <label>password</label>
          <input 
            type="password" 
            placeholder="password"
            value={password} // Vincula o estado ao valor do input
            onChange={(e) => setpassword(e.target.value)} // Atualiza o estado ao digitar
            required
          />

          {/* O botão agora é 'submit' e usa o estado 'isLoading' */}
          <button 
            type="submit" 
            className="login-btn"
            onClick={console.log(username, password)}
            disabled={isLoading} // Desabilita o botão enquanto a requisição estiver ativa
          >
            {isLoading ? "CARREGANDO..." : "ENTRAR"}
          </button>

          <p className="register-text">
            Não tem conta?
            <a href="#" onClick={onSwitchToRegister}>
              Registre-se
            </a>
          </p>
        </form>

        <span className="close-login" onClick={onClose}>
          ✖
        </span>
      </div>
    </div>
  );
};

export default LoginModal;