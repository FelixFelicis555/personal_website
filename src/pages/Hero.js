import React from 'react';
import './Hero.css';
import {Link} from 'react-scroll';
import Imu from '../assets/imu.jpeg';

const Hero=()=>{
    <div className="hero" id="home">
        <div className="hero-overlay">
            <div className="description">
                <h2 className="title">
                    hELLO. i aM PAVANESH
                </h2>
                <h3 className="tagline">
                    Breaking keyboards and pushing since 2018
                </h3>
                <p className="paragraph">
                    I'm passionate about crafting exceptional digital experiences. I bring ideas to life in the virtual realm with a keyboard as my paintbrush and lines of code as my canvas. Let's join forces and bring your digital dreams to fruition. Get in touch , and let's embark on this exciting journey together!
                </p>
                <div className="hero-btns">
                    <button className="hire-me">
                    <a href="https://drive.google.com/file/d/1XcQ-XNlVNSUMhZcmvFBZqGn3QIEKXFEh/view?usp=drive_link" target="_blank" rel="noreferrer">
                        GET MY CV
                    </a>
                    </button>
                    <button className="lets-talk">
                        <Link spy smooth offset={50} duration={500} to="contact">
                        LET'S talk
                        </Link>

                    </button>
                </div>
            </div>
            <img src={Imu} alt="pavanesh" className="hero-image"/>
        </div>
        <div className="social-icons">
            <a href="https://github.com/FelixFelicis555" target="_blank" rel="noreferrer">
                <i className="fa-brands fa-github"/>
            </a>
            <a href="https://wellfound.com/u/saipavanesh-guggilapu-1" target="_blank" rel="noreferrer">
                <i className="fa-brands fa-angellist"/>
            </a>
            <a href="https://www.linkedin.com/in/pavanesh-g/" target="_blank" rel="noreferrer">
                <i className="fa-brands fa-linkedin-in"/>
            </a>
            <a href="https://twitter.com/felixfelicis555" target="_blank" rel="noreferrer">
                <i className="fa-brands fa-twitter"/>
            </a>
            <a href="https://www.youtube.com/@Pavanesh9666" target="_blank" rel="noreferrer">
                <i className="fa-brands fa-youtube"/>
            </a>
        </div>
            </div>
};
export default Hero;