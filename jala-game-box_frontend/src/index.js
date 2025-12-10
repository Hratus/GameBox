import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";


// Importe seus componentes de página
// Certifique-se de que os nomes dos arquivos e a exportação estejam corretos
import GamePage from "./pages/login/login";
import GameboxPage from "./pages/hub/hub";
import UserProfilePage from "./pages/user/user";
import JalaGameboxHome from "./pages/homepage/jalaHomePage";
// Removendo 'App' e 'reportWebVitals' para simplificar o exemplo,
// mas você pode manter o 'App' como um layout/container se quiser.

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    {/* O BrowserRouter é necessário para habilitar o roteamento */}
    <BrowserRouter>
      {/* O componente Routes envolve todas as suas rotas */}
      <Routes>
        {/* Rota 1: Home/Página inicial (ex: http://localhost:3000/) */}
        <Route path="/" element={<GameboxPage />} />

        {/* Rota 2: Página de detalhes do jogo (ex: http://localhost:3000/quarry) */}
        <Route path="/quarry" element={<GamePage />} />
        <Route path="/user" element={<UserProfilePage/>}/>
        <Route path="/jala" element={<JalaGameboxHome/>}/>
        {/* Opcional: Rota para páginas não encontradas (404) */}
        {/* <Route path="*" element={<div>Página Não Encontrada</div>} /> */}
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

// Removendo a chamada reportWebVitals para simplificar
// reportWebVitals();
