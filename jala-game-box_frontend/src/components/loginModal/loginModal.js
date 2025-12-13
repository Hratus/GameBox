import React, { useState, useContext } from "react";

import { Authcontext } from "../../context/auth";
import { useFeedback } from "../../context/FeedbackContext";

const LoginModal = ({
  isOpen,
  onClose,
  onSwitchToRegister,
  handleOverlayClick,
}) => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { signIn } = useContext(Authcontext);

  const { showFeedback } = useFeedback();

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLoading) return;

    if (!userName || !password) {
      showFeedback("Preencha o usuário e a senha.", "error");
      return;
    }

    setIsLoading(true);

    try {
      await signIn(userName, password);

      onClose();
      showFeedback(`Bem-vindo, ${userName}!`, "success");
    } catch (error) {
      console.error("Falha ao fazer login:", error);

      let errorMessage = "Erro ao tentar fazer login. Tente novamente.";

      if (error.message) {
        errorMessage = error.message;
      }

      showFeedback(errorMessage, "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      id="login-overlay"
      className="overlay"
      onClick={(e) => handleOverlayClick(e, onClose)}
      style={{ display: "flex" }}
    >
      <div className="login-card">
        <div className="login-header">
          <h2>LOGIN</h2>
        </div>
        <form className="login-form" onSubmit={handleSubmit}>
          <label>Usuário</label>
          <input
            type="text"
            placeholder="nome de usuário"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            required
          />
          <label>Senha</label>
          <input
            type="password"
            placeholder="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="login-btn" disabled={isLoading}>
            {isLoading ? "CARREGANDO..." : "ENTRAR"}
          </button>
          <p className="register-text">
            Não tem uma conta?
            <a href="#" className="open-register" onClick={onSwitchToRegister}>
              Registre-se!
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
