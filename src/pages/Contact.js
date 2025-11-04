import React from "react";
import './Contact.css';

const Contact=()=>{
    <div className="contact" id="contact">
        <div className="footer-left">
            <h1>
                I LOVE 
                {' '}
                <br/>
                 COFFEE 
                 <br/>
                 {' '}
                 CHAT
            </h1>
        </div>
        <div className="footer-right">
            <h3>I'M ALWAYS INTERESTED ABOUT</h3>
            <div className="interests">
                <p>Frontend Development</p>
                <p>React</p>
                <p>Backend Development</p>
                <p>Ruby on Rails</p>
                <p>Startups</p>
                <p>New Opportunities</p>
                <p>Space</p>
                <p>Cricket</p>
                <p>Pizza</p>
                <hr/>
                <h3>
                    MINDING A PROJECT?
                    <span>
                        <a href="mailto:pavanesh163@gmail.com">
                            cOnTaCt mE
                        </a>
                    </span>
                </h3>
                <hr/>
                <div className="social">
                    <span>
                        <a href="https://github.com/FelixFelicis555" target="_blank" rel="noreferrer">
                            GITHUB
                        </a>
                    </span>
                    <span>
                        {' '}
                        <a href="https://www.linkedin.com/in/pavanesh-g/" target="_blank" rel="noreferrer">
                            LINKEDIN
                        </a>
                    </span>
                    <span>
                        {' '}
                        <a href="https://twitter.com/felixfelicis555" target="_blank" rel="noreferrer">
                            TWITTER
                        </a>
                    </span>
                    <span>
                        <a href="https://wellfound.com/u/saipavanesh-guggilapu-1" target="_blank" rel="noreferrer">
                            WELLFOUND
                        </a>
                    </span>
                    
                </div>
            </div>
        </div>
    </div>
};
export default Contact;