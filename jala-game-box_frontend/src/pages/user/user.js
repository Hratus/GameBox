import "./userStyle.css";
import logoUser from "./images/user/aae713bfd52731aef77cc5ad541960a1.jpg";
import jalaGameBox from "./images/JalaGAMEBOX.png"; // Importação não utilizada, mas mantida
import BG3 from "./images/game-grid/BG3.jpg";
import Cp2077 from "./images/game-grid/CP2077.jpg";
import CS from "./images/game-grid/CS 2.jpg";
import Dispatch from "./images/game-grid/DISPATCH_COVER.jpg";
import ELDEN from "./images/game-grid/ELDEN RING.jpg";
import FC2025 from "./images/game-grid/FC25.jpg";
import Footer from "../../components/footer";
import Navbar from "../../components/navbar/navbar";
import { useContext } from "react";
import { Authcontext } from "../../context/auth";

export default function UserProfile() {
  // Puxa 'resposta' (dados do usuário) e 'loading' (do AuthProvider)
  const { resposta } = useContext(Authcontext);

  // 💡 Correção: Renderização Condicional
  // Se ainda estiver carregando a aplicação, ou se 'resposta' for null (usuário não logado/dados não carregados)
  if ( !resposta) {
    return (
      <div>
        <Navbar />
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

  // O componente completo só renderiza quando 'resposta' tem valor
  return (
    <div>
      <Navbar />
      
      <main className="app-container">
        <section className="user-profile-header">
          <div className="user-profile-info">
            <div className="user-profile-avatar-large">
              <img src={logoUser} alt="Avatar user" />
            </div>
            <div className="user-details">
              {/* Agora é seguro acessar as propriedades */}
              <h1 className="user-profile-username">{resposta.username}</h1>
              <p className="user-profile-id">{resposta.nickname}</p>
            </div>
          </div>
          <button className="user-profile-edit-btn">EDITAR PERFIL</button>
        </section>
        <section className="user-games-liked-section">
          <h2 className="user-games-section-title">Jogos Curtidos</h2>

          <div className="user-games-section-divider"></div>

          <div className="user-games-grid">
            <div className="user-game-card">
              <img src={BG3} alt="Baldur's Gate 3" />
              <div className="user-card-content">
                <h4>Baldur's Gate III</h4>
                <div className="user-card-info">
                  <span className="user-score-badge-small">90%</span>

                  <div className="user-rating-stars">
                    <span className="star-filled">★</span>
                    <span className="star-filled">★</span>
                    <span className="star-filled">★</span>
                    <span className="star-filled">★</span>
                    <span className="star-filled">★</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="user-game-card">
              <img src={Cp2077} alt="Cyberpunk 2077" />
              <div className="user-card-content">
                <h4>Cyberpunk 2077</h4>
                <div className="user-card-info">
                  <span className="user-score-badge-small">93%</span>
                  <div className="user-rating-stars">
                    <span className="star-filled">★</span>
                    <span className="star-filled">★</span>
                    <span className="star-filled">★</span>
                    <span className="star-filled">★</span>
                    <span className="star-filled">★</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="user-game-card">
              <img src={CS} alt="Counter-Strike 2" />
              <div className="user-card-content">
                <h4>Counter-Strike 2</h4>
                <div className="user-card-info">
                  <span className="user-score-badge-small">84%</span>
                  <div className="user-rating-stars">
                    <span className="star-filled">★</span>
                    <span className="star-filled">★</span>
                    <span className="star-filled">★</span>
                    <span className="star-filled">★</span>
                    <span className="star-empty">★</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="user-game-card">
              <img src={Dispatch} alt="DISPATCH" />
              <div className="user-card-content">
                <h4>Dispatch</h4>
                <div className="user-card-info">
                  <span className="user-score-badge-small">91%</span>
                  <div className="user-rating-stars">
                    <span className="star-filled">★</span>
                    <span className="star-filled">★</span>
                    <span className="star-filled">★</span>
                    <span className="star-filled">★</span>
                    <span className="star-filled">★</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="user-game-card">
              <img src={ELDEN} alt="ELDEN RING" />
              <div className="user-card-content">
                <h4>ELDEN RING</h4>
                <div className="user-card-info">
                  <span className="user-score-badge-small">97%</span>
                  <div className="user-rating-stars">
                    <span className="star-filled">★</span>
                    <span className="star-filled">★</span>
                    <span className="star-filled">★</span>
                    <span className="star-filled">★</span>
                    <span className="star-filled">★</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="user-game-card">
              <img src={FC2025} alt="FC 25" />
              <div className="user-card-content">
                <h4>EA Sports FC 25</h4>
                <div className="user-card-info">
                  <span className="user-score-badge-small">74%</span>
                  <div className="user-rating-stars">
                    <span className="star-filled">★</span>
                    <span className="star-filled">★</span>
                    <span className="star-filled">★</span>
                    <span className="star-empty">★</span>
                    <span className="star-empty">★</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}