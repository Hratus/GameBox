// components/LoginModal.jsx

import React, { useRef } from "react";

const LoginModal = ({
  isOpen,
  onClose,
  onSwitchToRegister,
  handleOverlayClick,
}) => {
  if (!isOpen) return null;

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

        <form className="login-form">
          <label>Usuário</label>
          <input type="text" placeholder="Email" />

          <label>Senha</label>
          <input type="password" placeholder="password" />

          <button type="button" className="login-btn">
            ENTRAR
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
