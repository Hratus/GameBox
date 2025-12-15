import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom"; // Importado useNavigate
import { buscarJogoId } from "../../services/buscarJogoId";
import { bsucaravaliacoes } from "../../services/buscarAvaliacoes";
import { enviarAvaliacao } from "../../services/enviarAvalicao";
import { Authcontext } from "../../context/auth";
import LoginModal from "../../components/loginModal/loginModal";
import RegisterModal from "../../components/registerModal/registerModal";
import "./loginstyle.css";

import Navbar from "../../components/navbar/navbar";
import Footer from "../../components/footer";

import { useFeedback } from "../../context/FeedbackContext";

import GameCover from "./assets/Jogo.png";
import ControleBlueIcon from "./assets/controle-blue.png";
import LikeBlueIcon from "./assets/like-blue.png";
import UsuarioIcon from "./assets/usuario.png";

const GameStarRating = ({ media }) => {
  const rating = parseFloat(media) || 0;
  const maxStars = 5;
  const starsArray = Array(maxStars).fill(0);

  return (
    <div className="stars-container">
      {starsArray.map((_, index) => {
        const starValue = index + 1;
        const isFilled = starValue <= rating;

        return (
          <span
            key={index}
            className={`star ${isFilled ? "star-filled" : "star-empty"}`}
          >
            ★
          </span>
        );
      })}
    </div>
  );
};

const ReviewStars = ({ score }) => {
  const rating = score || 0;
  const maxStars = 5;
  const stars = [];

  for (let i = 1; i <= maxStars; i++) {
    const isFilled = i <= rating;
    const starChar = isFilled ? "★" : "☆";
    stars.push(
      <span
        key={i}
       
        className={isFilled ? "star-filled" : "star-empty"}
      >
        {starChar}
      </span>
    );
  }
 
  return <div className="review-stars">{stars}</div>; 
};

const GamePage = () => {
  const { id } = useParams();
  const navigate = useNavigate(); 
  const [gameData, setGameData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [assessments, setAssessments] = useState([]);
  const [isAssessmentsLoading, setIsAssessmentsLoading] = useState(false);

  const [likeActive, setLikeActive] = useState(false);
  const [dislikeActive, setDislikeActive] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [reviewComment, setReviewComment] = useState("");

  const [isSending, setIsSending] = useState(false);

  const { user, token, resposta } = useContext(Authcontext);
  const { showFeedback } = useFeedback();

  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  const handleCloseLogin = () => setIsLoginOpen(false);
  const handleOpenLogin = () => setIsLoginOpen(true);
  const handleCloseRegister = () => setIsRegisterOpen(false);

  const handleOpenRegister = (e) => {
    if (e) e.preventDefault();
    setIsLoginOpen(false);
    setIsRegisterOpen(true);
  };

  const handleSwitchToLogin = (e) => {
    if (e) e.preventDefault();
    setIsRegisterOpen(false);
    setIsLoginOpen(true);
  };

  const handleOverlayClick = (e, closeModal) => {
    if (e.target.classList.contains("overlay")) {
      closeModal();
    }
  };

  const handleActionCheck = (action) => {
    if (!token) {
      showFeedback("Faça login para realizar esta ação.", "error");
      handleOpenLogin();
      return;
    }
    action();
  };

  const handleLikeClick = () => {
    handleActionCheck(() => {
      setLikeActive(true);
      setDislikeActive(false);
    });
  };

  const handleDislikeClick = () => {
    handleActionCheck(() => {
      setDislikeActive(true);
      setLikeActive(false);
    });
  };

  const handleStarClick = (value) => {
    handleActionCheck(() => {
      setUserRating(value);
    });
  };

  const handleSendAssessment = async (e) => {
    e.preventDefault();

    if (!token) {
      showFeedback(
        "Você precisa estar logado para enviar uma avaliação.",
        "error"
      );
      handleOpenLogin();
      return;
    }

    let currentUserData = user;

    if (typeof user === "string") {
      try {
        currentUserData = JSON.parse(user);
      } catch (e) {
        showFeedback(
          "Erro de autenticação: Falha ao processar dados do usuário.",
          "error"
        );
        handleOpenLogin();
        return;
      }
    }

    if (!currentUserData || !currentUserData.id) {
      showFeedback(
        "Erro de autenticação: Os dados do usuário não foram carregados completamente.",
        "error"
      );
      handleOpenLogin();
      return;
    }

    if (isSending) return;

    if (userRating === 0 || !reviewComment.trim()) {
      showFeedback(
        "Por favor, selecione uma pontuação e escreva um comentário para enviar.",
        "error"
      );
      return;
    }

    setIsSending(true);

    try {
      await enviarAvaliacao(
        currentUserData.id,
        Number(id),
        userRating,
        reviewComment,
        likeActive,
        token
      );

      setUserRating(0);
      setLikeActive(false);
      setDislikeActive(false);
      setReviewComment("");

      showFeedback("Avaliação enviada com sucesso!", "success");
    } catch (error) {
      console.error("Erro ao enviar avaliação:", error);

      let errorMessage = "Falha ao enviar avaliação. Tente novamente.";

      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }

      showFeedback(errorMessage, "error");
    } finally {
      setIsSending(false);
    }
  };

  
  const handleSearch = (query) => {
    navigate(`/?search=${query}`);
  };

  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span
          key={i}
          data-value={i}
          className={i <= userRating ? "marcada" : ""}
          onClick={() => handleStarClick(i)}
        >
          ★
        </span>
      );
    }
    return stars;
  };

  const formatarData = (dataString) => {
    if (!dataString) return "Data Indisponível";
    const date = new Date(dataString);
    return date.toLocaleDateString("pt-BR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };

  useEffect(() => {
    const fetchGameData = async () => {
      if (!id) {
        setError("ID do jogo não fornecido.");
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        const data = await buscarJogoId(Number(id));
        setGameData(data);
        setError(null);
      } catch (err) {
        console.error("Erro ao carregar detalhes do jogo:", err);
        setError("Não foi possível carregar os detalhes deste jogo.");
        setGameData(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchGameData();
  }, [id]);

  useEffect(() => {
    const fetchAssessments = async () => {
      if (!id) return;

      try {
        setIsAssessmentsLoading(true);
        const data = await bsucaravaliacoes(Number(id));
        setAssessments(data);
      } catch (err) {
        console.error("Erro ao buscar avaliações:", err);
      } finally {
        setIsAssessmentsLoading(false);
      }
    };

    if (id) {
      fetchAssessments();
    }
  }, [id]);

  if (error && !isLoading) {
    return (
      <div>
        <Navbar onSearch={handleSearch} /> 
        <div
          className="error-page"
          style={{ textAlign: "center", padding: "100px", color: "white" }}
        >
          {error || "Jogo não encontrado."}
        </div>
        <Footer />
      </div>
    );
  }

  const { name, sinopse, background_image, genero, data_lancamento, media } =
    gameData || {};

  const ratingGeral = parseFloat(media) || 0;
  const mediaPorcentagem = ((ratingGeral / 5) * 100).toFixed(0);

  return (
    <div>
      <Navbar onSearch={handleSearch} /> 

      {isLoading && (
        <div className="loading-overlay">
          <div className="loading-modal-box">
            <div className="loading-spinner"></div>
          </div>
        </div>
      )}

      <main
        style={{
          filter: isLoading ? "blur(3px)" : "none",
          transition: "filter 0.3s",
        }}
      >
        {!isLoading && gameData && (
          <>
            <section className="banner">
              <div
                  className="bg-behind"
                  style={{
                    backgroundImage: `url(${background_image || GameCover})`
                  }}
              ></div>
              <div className="banner-content">
                <img
                  src={background_image || GameCover}
                  className="game-cover"
                  alt={`Capa do Jogo: ${name}`}
                />

                <div className="game-info">
                  <h1 className="game-title">{name}</h1>
                  <p className="game-desc">{sinopse}</p>

                  <div className="tags">
                    {genero &&
                      genero.map((tag, index) => (
                        <span key={index}>{tag}</span>
                      ))}
                  </div>

                  <div className="rating-line">
                    <div className="stars-container">
                      <GameStarRating media={media} />
                    </div>

                    <span className="release-date">
                      {formatarData(data_lancamento)}
                    </span>
                    <span className="score">
                      {media !== "0.0" ? `${mediaPorcentagem}%` : "Novo"}
                    </span>
                  </div>
                </div>

                <div className="review-box">
                  <h3>Avalie</h3>
                  <div className="like-dislike">
                    <span
                      className={`like ${likeActive ? "ativo" : ""}`}
                      onClick={handleLikeClick}
                    >
                      <img
                        src={ControleBlueIcon}
                        className="icon-review"
                        alt="Gostei"
                      />
                    </span>
                    <span
                      className={`dislike ${dislikeActive ? "ativo" : ""}`}
                      onClick={handleDislikeClick}
                    >
                      <img
                        src={LikeBlueIcon}
                        className="icon-review"
                        alt="Não gostei"
                      />
                    </span>
                  </div>
                  <div className="stars-box">{renderStars()}</div>
                  <div className="user-info">
                    <img
                      src={UsuarioIcon}
                      alt="Usuário"
                      className="user-icon"
                    />
                   
                    <span className="user-name">
                      {resposta?.username || "Faça Login"}
                    </span>
                  </div>
                  <textarea
                    className="review-text"
                    placeholder={
                      token ? "Sua avaliação..." : "Faça login para avaliar..."
                    }
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    disabled={!token} 
                  ></textarea>
                  <button
                    className="send-btn"
                    onClick={handleSendAssessment}
                    disabled={!token || isSending} 
                  >
                    {isSending ? "ENVIANDO..." : "Enviar"}
                  </button>
                </div>
              </div>
            </section>

            <section className="reviews-header">
              <h2>Avaliações ({assessments.length})</h2>
              <div className="order">
                <span>Ordenar por:</span>
                <select>
                  <option>Mais recentes</option>
                  <option>Melhores notas</option>
                  <option>Piores notas</option>
                </select>
              </div>
            </section>

            <section className="reviews-list">
              {isAssessmentsLoading ? (
                <p>Carregando avaliações...</p>
              ) : assessments.length > 0 ? (
                assessments.slice(0, 5).map((assessment) => (
                  <div key={assessment.id} className="review-item">
                    <div className="review-top">
                      <img
                        src={UsuarioIcon}
                        alt="Usuário"
                        className="review-user-icon"
                      />
                      <div className="review-user-info">
                        <div className="review-username-stars">
                          <span className="review-username">
                            {assessment.user?.username ||
                              "Usuário Desconhecido"}
                          </span>
                          <ReviewStars score={assessment.score} />
                        </div>
                        <span className="review-date">
                          Publicada: {formatarData(assessment.createdAt)}
                        </span>
                      </div>
                      <div className="review-status">
                        <img src={ControleBlueIcon}  className="icon-review"/>
                      </div>
                    </div>
                    <div className="review-body">
                      {assessment.comment || "Nenhum comentário fornecido."}
                    </div>
                  </div>
                ))
              ) : (
                <p>Seja o primeiro a avaliar este jogo!</p>
              )}
            </section>
          </>
        )}
      </main>

      <Footer />

      
      <LoginModal
        isOpen={isLoginOpen}
        onClose={handleCloseLogin}
        onSwitchToRegister={handleOpenRegister}
        handleOverlayClick={handleOverlayClick}
      />

      <RegisterModal
        isOpen={isRegisterOpen}
        onClose={handleCloseRegister}
        onSwitchToLogin={handleSwitchToLogin}
        handleOverlayClick={handleOverlayClick}
      />
    </div>
  );
};

export default GamePage;