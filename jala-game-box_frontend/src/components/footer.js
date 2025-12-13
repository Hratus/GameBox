

import React from "react";
import './footer.css'
import LinkedInIcon from './assets/linkedin.png'
const Footer = ()=>{

    return(
        <footer>
            <div className="footer-content-wrapper">
                <div className="footer-links"> 
                    <a href="#">Sobre nós</a>
                    <a href="#">O Projeto</a>
                    <a href="#">Jala University</a>
                </div>
                
                <div className="footer-social">
                    <a href="#" aria-label="LinkedIn">
                        <img src={LinkedInIcon} className="social-icon" alt="LinkedIn Icon" />
                    </a>
                </div>
            </div>
            <p className="copyright">© 2025 Jala Gamebox. Todos os direitos reservados.</p>
        </footer>
    )

}

export default Footer