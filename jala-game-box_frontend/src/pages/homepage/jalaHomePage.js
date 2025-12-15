import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from 'react-router-dom'; 
import "./styleHome.css";
import { capturaJogos } from "../../services/capturarjogos"; 
import { buscarPorNome } from "../../services/buscarPorNome";
import { buscarPorAno } from "../../services/buscarPorAno"; 
import { buscarPorGenero } from "../../services/buscarPorGenero"; 
import { buscarJogoId } from "../../services/buscarJogoId"; 
import Navbar from "../../components/navbar/navbar";
import Footer from "../../components/footer";
import PlaceholderImage from "./assets/JalaGAMEBOX.png"; 

const normalizeString = (str) => {
    if (!str) return str;
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
};

const JalaGameboxHome = () => {
    const [gameList, setGameList] = useState([]);
    const [highlightData, setHighlightData] = useState(null); 
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [highlightError, setHighlightError] = useState(null); 
    const [selectedYear, setSelectedYear] = useState(''); 
    const [selectedGenre, setSelectedGenre] = useState(''); 
    
   
    const navigate = useNavigate();
    const location = useLocation(); 

  
    const urlParams = new URLSearchParams(location.search);
 
    const searchQuery = urlParams.get('search') || ''; 

    
    const handleSearch = (query) => { 
       
        navigate(query ? `/?search=${query}` : location.pathname, { replace: true });
        
       
        if (query.trim() !== '') {
            setSelectedYear('');
            setSelectedGenre('');
        }
    }

    
    const handleYearFilter = (event) => {
        const year = event.target.value;
        setSelectedYear(year);
      
        navigate(location.pathname, { replace: true });
    }
    
    
    const handleGenreFilter = (event) => {
        const genre = event.target.value;
        setSelectedGenre(genre);
      
        navigate(location.pathname, { replace: true }); 
        setSelectedYear(''); 
    }


    
    useEffect(() => {
        const fetchHighlight = async () => {
            try {
               
                const data = await buscarJogoId(8); 
                setHighlightData(data);
            } catch (e) {
                console.error("Erro ao carregar destaque:", e);
                setHighlightError("Não foi possível carregar o destaque.");
            }
        };
        fetchHighlight();
    }, []); 


    
    useEffect(()=>{
        const fetchGames = async ()=>{
            try{
                setError(null)
                setIsLoading(true)

                let data;
                
                
                if (searchQuery.trim() !== '') { 
                   
                    data = await buscarPorNome(searchQuery); 
                } else if (selectedYear !== '') { 
                    data = await buscarPorAno(selectedYear); 
                } else if (selectedGenre !== '') { 
                    
                    const apiCallGenre = normalizeString(selectedGenre); 
                    data = await buscarPorGenero(apiCallGenre); 
                } else { 
                    data = await capturaJogos()
                }

                let gamesArray = [];
                
                if (Array.isArray(data)) {
                    gamesArray = data;
                } else if (data && typeof data === 'object' && Object.keys(data).length > 0) {
                    gamesArray = Object.values(data);
                }

                if (Array.isArray(gamesArray)) { 
                    setGameList(gamesArray);
                } else {
                    console.error("Formato de dados recebido não é array e não pôde ser convertido:", data);
                    setError("Formato de dados inesperado. Tente novamente.");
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
    }, [searchQuery, selectedYear, selectedGenre]) 


    
    const isHighlightReady = !highlightError && highlightData; 
    const isFilterActive = searchQuery.trim() !== '' || selectedYear !== '' || selectedGenre !== ''; 

    
    const { name, sinopse, background_image, genero, data_lancamento } =
        highlightData || {};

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
            <Navbar onSearch={handleSearch} />

           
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
                                onClick={() => handleGameClick(highlightData.id)} 
                            >
                            
                                <img
                                    src={background_image || PlaceholderImage} 
                                    alt={`Capa do jogo: ${name}`}
                                    className="full-width-img"
                                    height="450px"
                                />
                                <div className="game-overlay">
                                
                                    <span className="score-badge"></span>
                                </div>

                                <div className="indicador-carrossel">
                                    <div className="bar active"></div>
                                    <div className="bar"></div>
                                    <div className="bar"></div>
                                </div>
                            </div>
                            
                        
                            <div className="desc-destaque">
                                <h1>{name}</h1>
                                <p className="description">
                                    {sinopse}
                                </p>
                                <div className="tags">
                                    {genero && genero.map((tag, index) => (
                                        <span key={index}>{tag}</span>
                                    ))}
                                </div>
                                <p className="data-lanc">
                                    Data de lançamento: {formatarData(data_lancamento)}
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
                            {highlightError || "Carregando destaque..."} 
                        </div>
                    )}
                </div>
                

                <section className="games-list-section">
                    <div className="list-header">
                        <h2>{searchQuery.trim() !== '' ? `RESULTADOS PARA "${searchQuery}"` : "JOGOS"}</h2>
                        <div className="filters">
                            <div className="filter-group">
                                <label>Ano de lançamento:</label>
                                <select
                                    value={selectedYear}
                                    onChange={handleYearFilter}
                                    disabled={searchQuery.trim() !== ''} 
                                >
                                    <option value="">Todos os anos</option> 
                                    <option value="2024">2024</option>
                                    <option value="2025">2025</option>
                                    
                                </select>
                            </div>
                            
                          
                            <div className="filter-group">
                                <label>Gênero:</label>
                                <select
                                    value={selectedGenre}
                                    onChange={handleGenreFilter}
                                    disabled={searchQuery.trim() !== ''} 
                                >
                                    <option value="">Todos os Gêneros</option> 
                                    <option value="ACAO">Ação</option> 
                                    <option value="RPG">RPG</option>
                                    <option value="AVENTURA">Aventura</option>
                                    <option value="ESTRATEGIA">Estratégia</option>
                                    <option value="ESPORTES">Esportes</option>
                                    <option value="LUTA">Luta</option>
                                    <option value="FPS">FPS</option>
                                    <option value="INDIE">INDIE</option>
                                    <option value="MULTIPLAYER">MULTIPLAYER</option>
                                    <option value="PLATAFORMA">PLATAFORMA</option>
                                    <option value="HORROR">HORROR</option>
                                    <option value="CORRIDA">Corrida</option>
                                    <option value="NARRATIVA">Narrativa</option>
                                    <option value="ROGUELIKE">ROGUELIKE</option>
                                    <option value="KOJIMA">KOJIMA</option>
                                    <option value="FURTIVO">FURTIVO</option>
                                    <option value="HACK_N_SLASH">HACK_N_SLASH</option>
                                    
                                </select>
                            </div>
                            
                        </div>
                    </div>

                    
                    {error ? (
                        <div className="error-state">{error}</div> 
                    ) : gameList.length === 0 ? (
                        <div className="empty-state">
                            {isFilterActive 
                                ? "Nenhum jogo encontrado para o filtro/busca ativo." 
                                : "Nenhum jogo encontrado."} 
                        </div>
                    ) : (
                        <div className="games-grid">
                            {gameList.map((game) => (
                                <div 
                                    key={game.id} 
                                    className="game-card"
                                    onClick={() => handleGameClick(game.id)}
                                >
                                    <img
                                        src={game.background_image || PlaceholderImage} // Fallback de imagem
                                        alt={`Capa do jogo: ${game.name}`}
                                    />
                                   
                                    <p className="game-card-title">{game.name}</p>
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