import React, { useContext, useEffect, useState } from "react"; 
import { useNavigate } from 'react-router-dom'; // Importado useNavigate
import "./userStyle.css";
import logoUser from "./images/user/aae713bfd52731aef77cc5ad541960a1.jpg";
import Footer from "../../components/footer";
import Navbar from "../../components/navbar/navbar";
import { Authcontext } from "../../context/auth";
import { bsucaravaliacoesID } from "../../services/buscarAvaliacaoID";
import PlaceholderImage from "../homepage/assets/JalaGAMEBOX.png"; //

const GameScoreStars = ({ score }) => {
    const rating = score || 0;
    const maxStars = 5;
    const stars = [];

    for (let i = 1; i <= maxStars; i++) {
        const isFilled = i <= rating;
        stars.push(
            <span 
                key={i} 
                className={isFilled ? "star-filled" : "star-empty"}
            >
                ★
            </span>
        );
    }
    return <div className="user-rating-stars">{stars}</div>;
};


export default function UserProfile() {
  
  const { resposta } = useContext(Authcontext);
  const navigate = useNavigate(); // Chamada do hook useNavigate
  const [evaluatedGames, setEvaluatedGames] = useState([]);
  const [isLoadingGames, setIsLoadingGames] = useState(true);
  const [gamesError, setGamesError] = useState(null);

  const handleSearch = (query) => {
      navigate(`/?search=${query}`);
  };


  useEffect(() => {
    const fetchEvaluatedGames = async () => {
        if (!resposta || !resposta.id) {
            setIsLoadingGames(false);
            return;
        }

        try {
            setIsLoadingGames(true);
            setGamesError(null);
            
            const data = await bsucaravaliacoesID(resposta.id); 
            
            if (Array.isArray(data)) {
                
                const uniqueGamesMap = new Map();
    
                data.forEach(assessment => {
                    const gameId = assessment.game.id;
                    
                    if (!uniqueGamesMap.has(gameId)) {
                        uniqueGamesMap.set(gameId, assessment);
                    } else {
                        const existingAssessment = uniqueGamesMap.get(gameId);
                        const currentTimestamp = new Date(assessment.createdAt).getTime();
                        const existingTimestamp = new Date(existingAssessment.createdAt).getTime();
                        
                        if (currentTimestamp > existingTimestamp) {
                            uniqueGamesMap.set(gameId, assessment);
                        }
                    }
                });

                const uniqueEvaluations = Array.from(uniqueGamesMap.values());
                
                setEvaluatedGames(uniqueEvaluations); 
            } else {
                console.error("Dados recebidos não são um array de avaliações:", data);
                setGamesError("Erro ao carregar avaliações. Formato de dados inválido.");
                setEvaluatedGames([]);
            }

        } catch (e) {
            console.error("Falha ao buscar jogos avaliados:", e);
            setGamesError("Não foi possível carregar seus jogos avaliados.");
            setEvaluatedGames([]);
        } finally {
            setIsLoadingGames(false);
        }
    };

    fetchEvaluatedGames();
    
  }, [resposta]); 
  
  
  if ( !resposta) {
    return (
      <div>
        <Navbar onSearch={handleSearch} /> 
        <main className="app-container">
          <section className="user-profile-header">
             <div className="user-details" style={{padding: '50px', textAlign: 'center'}}>
             </div>
          </section>
        </main>
        <Footer />
      </div>
    );
  }


  return (
    <div>
      <Navbar onSearch={handleSearch} /> 
      
      <main className="app-container">
        <section className="user-profile-header">
          <div className="user-profile-info">
            <div className="user-profile-avatar-large">
              <img src={logoUser} alt="Avatar user" />
            </div>
            <div className="user-details">
              
              <h1 className="user-profile-username">{resposta.username}</h1>
              <p className="user-profile-id">{resposta.discord}</p>
            </div>
          </div>
          <button className="user-profile-edit-btn">EDITAR PERFIL</button>
        </section>
        <section className="user-games-liked-section">
          <h2 className="user-games-section-title">Jogos Avaliados</h2> {/* Título corrigido */}

          <div className="user-games-section-divider"></div>

          {isLoadingGames ? (
            <div style={{textAlign: 'center', padding: '50px', color: 'var(--text-secondary)'}}>
                Carregando jogos avaliados...
            </div>
          ) : gamesError ? (
            <div className="error-state" style={{textAlign: 'center', padding: '50px', color: 'red'}}>
                {gamesError}
            </div>
          ) : evaluatedGames.length === 0 ? (
            <div className="empty-state" style={{textAlign: 'center', padding: '50px', color: 'var(--text-secondary)'}}>
                Nenhum jogo avaliado encontrado.
            </div>
          ) : (
            <div className="user-games-grid">
              {evaluatedGames.map((assessment) => (
                <div key={assessment.game.id} className="user-game-card">
                  <img 
                    src={assessment.game.background_image || PlaceholderImage} 
                    alt={assessment.game.name} 
                  /> 
                  <div className="user-card-content">
                    <h4>{assessment.game.name}</h4>
                    <div className="user-card-info">
                      <span className="user-score-badge-small">{assessment.score} / 5</span> 
                      
                      <GameScoreStars score={assessment.score} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          
        </section>
      </main>
      <Footer />
    </div>
  );
}