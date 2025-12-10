import React from 'react';
import "./styleHome.css" 
import JalaLogoImage from './assets/JalaGAMEBOX.png';
import StreetFighterCover from './assets/STREETFIGHTER6_COVER.jpg';
import LinkedInIcon from './assets/icone linkedin.png';
import BG3Cover from './assets/BG3.jpg';
import CP2077Cover from './assets/CP2077.jpg';
import CS2Cover from './assets/CS 2.jpg';
import DispatchCover from './assets/DISPATCH_COVER.jpg';
import EldenRingCover from './assets/ELDEN RING.jpg';
import FC25Cover from './assets/FC25.jpg';
import FH5Cover from './assets/FH5.jpg';
import GTAVCover from './assets/GTA_V.jpg';
import MamacoCover from './assets/MAMACO.jpg';
import MarvelRivalsCover from './assets/MARVEL_RIVALS.jpg';
import OW2Cover from './assets/OW2.jpg';
import RDR2Cover from './assets/RDR2_COVER.jpg';
import TLOU2Cover from './assets/TLOU2_COVER.jpg';
import TW3Cover from './assets/TW3.jpg';
import Navbar from '../../components/navbar/navbar';
import Footer from '../../components/footer';


const JalaGameboxHome = () => {
    return (
        <div className="jala-gamebox-wrapper">
            
            <Navbar/>
            
            <div className="container">
                <div className="destaque">
                    <div className="imagem-destaque">
                        <img src={StreetFighterCover} alt="STREET FIGHTER 6" className="full-width-img" height="450px" />
                        <div className="game-overlay">
                            <h1>80%</h1>
                            <span className="score-badge"></span>
                        </div>
                        
                        <div className="indicador-carrossel">
                            <div className="bar active"></div>
                            <div className="bar"></div>
                            <div className="bar"></div>
                        </div>
                    </div>
                    <div className="desc-destaque">
                        <h1>STREET FIGHTER 6</h1>
                        <p className="description">
                            Aí vem o mais novo desafiante da Capcom! Street Fighter™ 6 será lançado no mundo inteiro em 2 de junho de 2023 e representa a próxima evolução da série Street Fighter™! Street Fighter 6 engloba três modos de jogo distintos, incluindo World Tour, Fighting Ground e Battle Hub.
                        </p>
                        <div className="tags">
                            <span>Luta</span>
                            <span>Ação</span>
                            <span>Online</span>
                        </div>
                        <p className="data-lanc">Data de lançamento: 02/jun/2023</p>
                        <div className="review-block">
                            <div className="user-rating">
                                <span className="review-user">Pedro Hatus</span>
                                <span className="stars">★★★★★</span>
                            </div>
                            <p className="review-text"> Street 6 eleva a série a um novo patamar</p>
                        </div>
                    </div>
                </div>

                <section className="games-list-section">
                    <div className="list-header">
                        <h2>JOGOS</h2>
                        <div className="filters">
                            <div className="filter-group">
                                <label>Ordenar por:</label>
                                <select>
                                    <option>Mais Recentes</option>
                                    <option>Melhor avaliados</option>
                                    <option>Mais populares</option>
                                </select>
                            </div>
                            <div className="filter-group">
                                <label>Gênero:</label>
                                <select>
                                    <option>Todos</option>
                                    <option>Ação</option>
                                    <option>Horror</option>
                                    <option>Luta</option>
                                    <option>RPG</option>
                                    <option>Estratégia</option>
                                    <option>Narrativa</option>
                                    <option>Esportes</option>
                                    <option>Corrida</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className="games-grid">
                        <div className="game-card">
                            <img src={BG3Cover} alt="Jogo 1" height="200px" />
                        </div>
                        <div className="game-card">
                            <img src={CP2077Cover} alt="Jogo 1" height="200px" />
                        </div>
                        <div className="game-card">
                            <img src={CS2Cover} alt="Jogo 1" height="200px" />
                        </div>
                        <div className="game-card">
                            <img src={DispatchCover} alt="Jogo 1" height="200px" />
                        </div>
                        <div className="game-card">
                            <img src={EldenRingCover} alt="Jogo 1" height="200px" />
                        </div>
                        <div className="game-card">
                            <img src={FC25Cover} alt="Jogo 1" height="200px" />
                        </div>
                        <div className="game-card">
                            <img src={FH5Cover} alt="Jogo 1" height="200px" />
                        </div>
                        <div className="game-card">
                            <img src={GTAVCover} alt="Jogo 1" height="200px" />
                        </div>
                        <div className="game-card">
                            <img src={MamacoCover} alt="Jogo 1" height="200px" />
                        </div>
                        <div className="game-card">
                            <img src={MarvelRivalsCover} alt="Jogo 1" height="200px" />
                        </div>
                        <div className="game-card">
                            <img src={OW2Cover} alt="Jogo 1" height="200px" />
                        </div>
                        <div className="game-card">
                            <img src={RDR2Cover} alt="Jogo 1" height="200px" />
                        </div>
                        <div className="game-card">
                            <img src={TLOU2Cover} alt="Jogo 1" height="200px" />
                        </div>
                        <div className="game-card">
                            <img src={TW3Cover} alt="Jogo 1" height="200px" />
                        </div>
                    </div>
                </section>
                
               <Footer/>
            </div>
        </div>
    );
};

export default JalaGameboxHome;