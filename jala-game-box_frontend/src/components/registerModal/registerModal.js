// components/RegisterModal.jsx

import React, { useState } from "react";
import { registerUser } from "../../services/registeruser";
import { useFeedback } from "../../context/FeedbackContext"; // Hook para feedback

const RegisterModal = ({
  isOpen,
  onClose,
  onSwitchToLogin,
  handleOverlayClick,
}) => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [discord, setDiscord] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isPublic, setIsPublic] = useState(true);

  const { showFeedback } = useFeedback(); 

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLoading) return;

  
    if (!userName || !password || !email) {
      showFeedback(
        "Preencha os campos obrigatórios: Usuário, E-mail e Senha.",
        "error"
      );
      return;
    }

    setIsLoading(true);

    try {
  
      await registerUser(
        userName,
        password,
        firstName,
        lastName,
        email,
        discord
      );

      onClose();
      showFeedback(
        "Conta criada com sucesso! Faça login para continuar.",
        "success"
      );
      onSwitchToLogin();
    } catch (error) {
      console.error("Falha ao registrar usuário:", error);

      let errorMessage = "Erro ao tentar registrar. Tente novamente.";

      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        if (typeof error.response.data.message === "string") {
          errorMessage = error.response.data.message;
        } else if (Array.isArray(error.response.data.message)) {
          errorMessage = error.response.data.message.join(", ");
        }
      } else if (error.message) {
        errorMessage = error.message;
      }

      showFeedback(errorMessage, "error");
    } finally {
      setIsLoading(false);
    }
  };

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

        <form className="register-form" onSubmit={handleSubmit}>
          <label>Usuário</label>
          <input
            type="text"
            placeholder="nome de usuário"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            required
          />

          <label>E-mail</label>
          <input
            type="email"
            placeholder="endereço de E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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

          <label>First Name</label>
          <input
            type="text"
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <label>Last Name</label>
          <input
            type="text"
            placeholder="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
          <label>Discord</label>
          <input
            type="text"
            placeholder="usuário do discord"
            value={discord}
            onChange={(e) => setDiscord(e.target.value)}
          />

          <label style={{ marginTop: "10px" }}>Preferências</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="pref"
                checked={isPublic === true}
                onChange={() => setIsPublic(true)}
              />{" "}
              Perfil público
            </label>
            <label>
              <input
                type="radio"
                name="pref"
                checked={isPublic === false}
                onChange={() => setIsPublic(false)}
              />{" "}
              Perfil privado
            </label>
          </div>

          <button type="submit" className="register-btn" disabled={isLoading}>
            {isLoading ? "REGISTRANDO..." : "REGISTRAR"}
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
