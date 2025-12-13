
import React, { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import "./styleHome.css";
import { capturaJogos } from "../../services/capturarjogos";
import Navbar from "../../components/navbar/navbar";
import Footer from "../../components/footer";

const JalaGameboxHome = () => {
    const [gameList, setGameList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    
   
    const navigate = useNavigate();

    useEffect(()=>{
        const fetchGames = async ()=>{
            try{
                setError(null)
                setIsLoading(true)

                const data = await capturaJogos()

                if (Array.isArray(data)) {
                    setGameList(data);
                } else {
                    console.error("Dados recebidos do backend não são um array:", data);
                    setError("Formato de dados inválido. Tente novamente.");
                    setGameList([]);
                }
            }catch(e){
               
                console.error("Erro ao carregar jogos", e);
                setError("Não foi possível carregar a lista de jogos.")
                setGameList([])
            }finally{
                setIsLoading(false)
            }
        }
        fetchGames();
    }, [])


    const highlightedGame = gameList.find(game => game.id === 8);
    const isHighlightReady = !isLoading && !error && highlightedGame;

    const formatarData = (dataString) => {
        if (!dataString) return 'Aguardando';
        const [ano, mes, dia] = dataString.split('-');
        return `${dia}/${mes}/${ano}`;
    };

   
    const handleGameClick = (id) => {
       
        navigate(`/game/${id}`);
    };


    return (
        <div className="jala-gamebox-wrapper">
            <Navbar />

           
            {isLoading && (
                <div className="loading-overlay">
                    <div className="loading-modal-box">
                        <div className="loading-spinner"></div>
                       
                    </div>
                </div>
            )}

            <div className="container">
                <div className="destaque">
                    {isHighlightReady ? (
                        <> 
                            <div 
                                className="imagem-destaque" 
                                onClick={() => handleGameClick(highlightedGame.id)} // 🛑 AÇÃO DE CLIQUE
                            >
                              
                                <img
                                    src={highlightedGame.background_image}
                                    alt={`Capa do jogo: ${highlightedGame.name}`}
                                    className="full-width-img"
                                    height="450px"
                                />
                                <div className="game-overlay">
                                    <h1>{highlightedGame.media !== "0.0" ? `${highlightedGame.media}%` : "Novo"}</h1>
                                    <span className="score-badge"></span>
                                </div>

                                <div className="indicador-carrossel">
                                    <div className="bar active"></div>
                                    <div className="bar"></div>
                                    <div className="bar"></div>
                                </div>
                            </div>
                            
                           
                            <div className="desc-destaque">
                                <h1>{highlightedGame.name}</h1>
                                <p className="description">
                                    {highlightedGame.sinopse}
                                </p>
                                <div className="tags">
                                    {highlightedGame.genero.map((tag, index) => (
                                        <span key={index}>{tag}</span>
                                    ))}
                                </div>
                                <p className="data-lanc">
                                    Data de lançamento: {formatarData(highlightedGame.data_lancamento)}
                                </p>
                                <div className="review-block">
                                    <div className="user-rating">
                                        <span className="review-user">Pedro Hatus</span>
                                        <span className="stars">★★★★★</span>
                                    </div>
                                    <p className="review-text">
                                        {" "}
                                        "O novo título mais aguardado de 2025!"
                                    </p>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="placeholder-destaque">
                            {error ? "Destaque não encontrado devido a um erro." : "Carregando destaque..."} 
                        </div>
                    )}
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

                    {/* RENDERIZAÇÃO CONDICIONAL DA LISTA - Removendo a div.loading-state */}
                    {error ? (
                        <div className="error-state">{error}</div> // Erro exibido INLINE
                    ) : gameList.length === 0 ? (
                        <div className="empty-state">Nenhum jogo encontrado.</div>
                    ) : (
                        <div className="games-grid">
                            {Array.isArray(gameList) && gameList.map((game) => (
                                <div 
                                    key={game.id} 
                                    className="game-card"
                                    onClick={() => handleGameClick(game.id)} // 🛑 AÇÃO DE CLIQUE
                                >
                                    <img
                                        src={game.background_image}
                                        alt={`Capa do jogo: ${game.name}`}
                                        height="200px"
                                    />
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>
            
            
            <Footer />
        </div>
    );
};

export default JalaGameboxHome;