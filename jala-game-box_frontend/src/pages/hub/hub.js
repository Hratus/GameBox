import React from "react";

import "./hubstyle.css";
import JalaLogoImage from "./JalaGAMEBOX.png";
import DispatchCover from "./DISPATCH_COVER.jpg";
import MetacriticImage from "./Capturar.JPG";
import Footer from "../../components/footer";
import Navbar from "../../components/navbar/navbar";

const GameboxPage = () => {
  return (
    <div>
      <Navbar />

      <div className="hub-hot-section">
        <a
          href="https://store.steampowered.com/app/2592160/Dispatch"
          target="_blank"
        >
          <img
            src={DispatchCover}
            className="hub-destaque-img"
            alt="Capa do Jogo Dispatch"
          />
        </a>

        <div className="hub-sinopse-destaque">
          <h2>DISPATCH</h2>
          <p>
            Dispatch é uma comédia sobre o ambiente de trabalho de super-heróis{" "}
            <br />
            onde as suas escolhas importam. Gerencie uma equipe de heróis e
            <br />
            planeje quem enviar para as emergências, tudo enquanto equilibra
            <br />
            a política do escritório, relacionamentos pessoais e sua própria
            <br />
            jornada para se tornar um herói.
          </p>
          <br />

          <div>
            <a href="">LIGHT NOVEL</a>/<a href="">AÇÃO</a>/
            <a href="">NARRATIVA</a>
          </div>
          <br />
          <br />

          <a
            href="https://www.metacritic.com/game/dispatch/?ftag=MCD-06-10aaa1f"
            target="_blank"
          >
            <img
              src={MetacriticImage}
              className="hub-avaliacao-img"
              alt="Avaliação Metacritic"
            />
          </a>
        </div>
      </div>

      <div className="hub-games-section">
        <div className>
          {" "}
          <h2>
            <a href="">JOGOS</a>
          </h2>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default GameboxPage;
