

import React from "react";
import './footer.css'
import LinkedInIcon from './assets/linkedin.png'
const Footer = ()=>{

    return(
        <footer>
                        <nav style={{display: 'flex', justifyContent: 'center', width: '100%'}}> 
                            <a href="">Sobre nós</a>
                            <a href="">O Projeto</a>
                            <a href="">Jala University</a>
                            <a href="">
                                LinkedIn
                                <img src={LinkedInIcon} className="social-icon" alt="LinkedIn Icon" />
                            </a>
                        </nav>
                        <p>2025</p>
                    </footer>
    )

}

export default Footer