import "../styles/Hero.css"
import { MdEmail } from "react-icons/md"
import { FaLinkedin } from "react-icons/fa"
import PixelCanvas from "./PixelCanvas"

function Hero() {
    return(
        <div className="hero_main">
            <div className="hero_block">
                <h1 className="hero_name">Rekha Mylav</h1>
                <p className="hero_desc">Senior Software Engineer. Former BI Engineer. Permanent problem solver. I make complex systems feel simple.</p>
                <div className="desc_buttons">
                    <p> Get In Touch:</p>
                    <a href="mailto:r.mylav@gmail.com" className="hero_button">
                        <MdEmail style={{marginRight: "10px"}}/> 
                    </a>
                    <a href="https://linkedin.com/in/rekhamylav" target="_blank" className="hero_button">
                    <FaLinkedin style={{marginRight: "6px"}} />
                     </a>
                </div>       
            </div>  
            <PixelCanvas />  
        </div>
    )
}

export default Hero