// components/RegisterModal.jsx

import React, { useRef } from "react";

const RegisterModal = ({
  isOpen,
  onClose,
  onSwitchToLogin,
  handleOverlayClick,
}) => {
  if (!isOpen) return null;

  return (
    <div
      id="register-overlay"
      className="overlay"
      onClick={(e) => handleOverlayClick(e, onClose)}
      style={{ display: "flex" }}
    >
      <div className="register-card">
        <div className="register-header">
          <h2>Registre-se!</h2>
        </div>

        <form className="register-form">
          <label>Usuário</label>
          <input type="text" placeholder="nome de usuário" />

          <label>E-mail</label>
          <input type="email" placeholder="endereço de E-mail" />

          <label>Senha</label>
          <input type="password" placeholder="password" />

          <label>Discord</label>
          <input type="text" placeholder="usuário do discord" />

          <label style={{ marginTop: "10px" }}>Preferências</label>
          <div className="radio-group">
            <label>
              <input type="radio" name="pref" /> Perfil público
            </label>
            <label>
              <input type="radio" name="pref" /> Perfil privado
            </label>
          </div>

          <button type="button" className="register-btn">
            REGISTRAR
          </button>

          <p className="login-text">
            Já tem uma conta?
            <a href="#" className="open-login" onClick={onSwitchToLogin}>
              Faça Login!
            </a>
          </p>
        </form>

        <span className="close-register" onClick={onClose}>
          ✖
        </span>
      </div>
    </div>
  );
};

export default RegisterModal;
