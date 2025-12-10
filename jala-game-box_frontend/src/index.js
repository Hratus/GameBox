import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import GamePage from "./pages/login/login";
import GameboxPage from "./pages/hub/hub";
import UserProfilePage from "./pages/user/user";
import JalaGameboxHome from "./pages/homepage/jalaHomePage";


const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
  
    <BrowserRouter>
     
      <Routes>
      
        <Route path="/" element={<GameboxPage />} />
        <Route path="/quarry" element={<GamePage />} />
        <Route path="/user" element={<UserProfilePage/>}/>
        <Route path="/jala" element={<JalaGameboxHome/>}/>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

// Removendo a chamada reportWebVitals para simplificar
// reportWebVitals();
