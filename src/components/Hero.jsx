import { useEffect, useState } from "react"
import "../styles/Hero.css"
import { MdEmail } from "react-icons/md"
import { FaLinkedin } from "react-icons/fa"
import PixelCanvas from "./PixelCanvas"

function Hero() {
    const [phase, setPhase] = useState(0)
    const desc = ["Software Engineer.", "Former BI Engineer.","Permanent problem solver.", "I make complex systems feel simple."]
    useEffect(() => {
        if (phase < 4) {
            const timer = setTimeout(() => {
                setPhase(phase+1)
            }, 1500)
            return () => clearTimeout(timer)
        }    
    }, [phase])
    return(
        <div className="hero_main " id="hero">
            <div className="hero_glow"></div>
            <div className="hero_grid"></div>
            <div className="hero_block">  
                <h1 className="hero_name">
                    Rekha<br />
                    <em>Mylav</em>
                    </h1>             
                <div className="hero_desc_container">
                    <div className="hero_desc_row">
                        <p className={`hero_desc ${phase >= 1 ? "visible" : ""}`}>{desc[0]}</p>
                        <p className={`hero_desc ${phase >= 2 ? "visible" : ""}`}>{desc[1]}</p>
                        <p className={`hero_desc ${phase >= 3 ? "visible" : ""}`}>{desc[2]}</p>
                    </div>
                    <p className={`hero_desc ${phase >= 4 ? "visible" : ""}`}>{desc[3]}</p>
                </div> 
                <div className={`hero_contact ${phase >= 4 ? "visible" : ""}`}>
                    <p>Get In Touch:</p>
                    <a href="mailto:your@email.com" className="hero_button">
                        <MdEmail />
                    </a>
                    <a href="https://linkedin.com/in/rekhamylav" target="_blank" className="hero_button">
                        <FaLinkedin />
                    </a>
                </div>                      
            </div>
            <div className="hero_right">
                <div style={{paddingBottom: "2vw", position: "relative", zIndex: 1}}>
                <PixelCanvas /> 
                </div>
                <div className="hero_stats">
                    <div className="stat">
                        <div className="stat_num">10+</div>
                        <div className="stat_label">Years Experience</div>
                    </div>
                    <div className="stat">
                        <div className="stat_num">20k+</div>
                        <div className="stat_label">Enterprise Users</div>
                    </div>
                    <div className="stat">
                        <div className="stat_num">30+</div>
                        <div className="stat_label">Technologies</div>
                    </div>
                </div>
            </div>    
        </div>
    )
}

export default Hero