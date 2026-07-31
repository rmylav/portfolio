import "../styles/Hero.css"
function Hero() {
    return(
        <div className="hero_main">
            <div className="hero_block">
                <h1 className="hero_name">Rekha Mylav</h1>
                <p className="hero_title">Senior Software Engineer</p>
                <p className="hero_desc">I'm a Senior Software Engineer with 10+ years of experience building 
                scalable, high-performance web applications and microservices. My journey — from Business 
                Intelligence Engineering to full-stack cloud development — gives me a rare ability to 
                bridge data-driven thinking with modern engineering practices.
                I thrive at the intersection of complex backend systems and responsive, user-focused 
                interfaces. At SAP Concur, I served 20,000+ enterprise users across 
                analytics products, led global localization initiatives, and drove security and CI/CD 
                modernization from the ground up. I care deeply about clean architecture, mentoring 
                teammates, and building things that last.</p>
                <div className="desc_buttons">
                    <button className="hero_button">View My Work</button>
                    <button className="hero_button">Recommendations</button>
                </div>       
            </div>    
        </div>
    )
}

export default Hero