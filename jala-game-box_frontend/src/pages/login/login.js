// pages/GamePage.jsx (ou o nome original do arquivo)

import React, { useState } from 'react';
import './loginstyle.css'

// Importa o NOVO componente que contém a Navbar e os Modais
import Navbar from '../../components/navbar/navbar';
import Footer from '../../components/footer';

// Importações de Imagem para o CONTEÚDO da página
import GameCover from './assets/Jogo.png'
import ControleBlueIcon from './assets/controle-blue.png'
import LikeBlueIcon from './assets/like-blue.png'
import UsuarioIcon from './assets/usuario.png'


const GamePage = () => {
    // ***** A LÓGICA DE MODAL FOI REMOVIDA DAQUI *****
    
    // Apenas estados de interação da página:
    const [likeActive, setLikeActive] = useState(false);
    const [dislikeActive, setDislikeActive] = useState(false);
    const [userRating, setUserRating] = useState(0); 
    
    // ... (Mantendo as funções de manipulação de Like/Dislike e Estrelas) ...
    const handleLikeClick = () => {
        setLikeActive(true);
        setDislikeActive(false);
    };

    const handleDislikeClick = () => {
        setDislikeActive(true);
        setLikeActive(false);
    };

    const handleStarClick = (value) => {
        setUserRating(value);
    };

    const renderStars = () => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <span
                    key={i}
                    data-value={i}
                    className={i <= userRating ? 'marcada' : ''}
                    onClick={() => handleStarClick(i)}
                >
                    ★
                </span>
            );
        }
        return stars;
    };


    return (
        <body>
            {/* Usa o componente reutilizável */}
            <Navbar /> 

            <main>
                {/* ===== BANNER PRINCIPAL (Restante do Conteúdo da Página) ===== */}
                <section className="banner">
                    <div className="bg-behind"></div>
                    <div className="banner-content">
                        <img src={GameCover} className="game-cover" alt="Capa do Jogo" />

                        <div className="game-info">
                            <h1 className="game-title">The Quarry</h1>
                            <p className="game-desc">
                                Ao anoitecer do último dia do acampamento de verão, nove monitores são jogados em uma imprevisível noite de horrores.
                                A única coisa pior que os moradores locais sanguinários e as criaturas sinistras que estão caçando eles são as escolhas que você vai ter que fazer para eles sobreviverem.
                            </p>

                            <div className="tags">
                                <span>Terror</span>
                                <span>Decisões</span>
                                <span>Vários finais</span>
                                <span>Drama</span>
                            </div>

                            <div className="rating-line">
                                <div className="stars">★ ★ ★ ★ ★</div>
                                <span className="release-date">20/Set/2024</span>
                                <span className="score">80%</span>
                            </div>
                        </div>

                        {/* ===== CARD DE AVALIAÇÃO LATERAL ===== */}
                        <div className="review-box">
                            <h3>Avalie</h3>
                            <div className="like-dislike">
                                <span className={`like ${likeActive ? 'ativo' : ''}`} onClick={handleLikeClick}>
                                    <img src={ControleBlueIcon} className="icon-review" alt="Gostei" />
                                </span>

                                <span className={`dislike ${dislikeActive ? 'ativo' : ''}`} onClick={handleDislikeClick}>
                                    <img src={LikeBlueIcon} className="icon-review" alt="Não gostei" />
                                </span>
                            </div>
                            <div className="stars-box">
                                {renderStars()}
                            </div>
                            <div className="user-info">
                                <img src={UsuarioIcon} alt="Usuário" className="user-icon" />
                                <span className="user-name">Usuário</span>
                            </div>
                            <textarea className="review-text" placeholder="Sua avaliação..."></textarea>
                            <button className="send-btn">Enviar</button>
                        </div>
                    </div>
                </section>

                {/* ===== CABEÇALHO E LISTA DE AVALIAÇÕES ===== */}
                <section className="reviews-header">
                    <h2>Avaliações</h2>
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
                    {/* ... (o JSX das avaliações permanece aqui) ... */}
                    <div className="review-item">
                        <div className="review-top">
                            <img src={UsuarioIcon} alt="Usuário" className="review-user-icon" />
                            <div className="review-user-info">
                                <div className="review-username-stars">
                                    <span className="review-username">username</span>
                                    <span className="review-stars">★ ★ ★ ★ ☆</span>
                                </div>
                                <span className="review-date">Publicada: 06/out/2025</span>
                            </div>
                            <div className="review-status">
                                <i className="fa-solid fa-gamepad"></i>
                            </div>
                        </div>
                        <div className="review-body">
                            Adorei o jogo, gráficos incríveis e a história prende bastante. Recomendo para quem gosta de decisões difíceis!
                        </div>
                    </div>

                    <div className="review-item">
                        <div className="review-top">
                            <img src={UsuarioIcon} alt="Usuário" className="review-user-icon" />
                            <div className="review-user-info">
                                <div className="review-username-stars">
                                    <span className="review-username">username2</span>
                                    <span className="review-stars">★ ★ ★ ☆ ☆</span>
                                </div>
                                <span className="review-date">Publicada: 05/out/2025</span>
                            </div>
                            <div className="review-status status-red">
                                <i className="fa-solid fa-gamepad"></i>
                            </div>
                        </div>
                        <div className="review-body">
                            Achei o jogo interessante, mas senti que alguns finais foram previsíveis.
                        </div>
                    </div>

                    <div className="review-item">
                        <div className="review-top">
                            <img src={UsuarioIcon} alt="Usuário" className="review-user-icon" />
                            <div className="review-user-info">
                                <div className="review-username-stars">
                                    <span className="review-username">username3</span>
                                    <span className="review-stars">★ ★ ★ ☆ ☆</span>
                                </div>
                                <span className="review-date">Publicada: 05/out/2025</span>
                            </div>
                            <div className="review-status status-red">
                                <i className="fa-solid fa-gamepad"></i>
                            </div>
                        </div>
                        <div className="review-body">
                            Achei o jogo mais ou menos, às vezes sentia que era meio sem conteúdo para alguns finais.
                        </div>
                    </div>
                </section>
            </main>

            <Footer/>
        </body>
    );
};

export default GamePage;