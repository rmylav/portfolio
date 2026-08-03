import "../styles/About.css"
function About() {
    return (
        <div className="about_full section_container" id="about">
            <div className="about_content">
                <div className="about_label">
                    <h2 className="about_header">about</h2>
                    <div className="about_vline"></div>
                </div>
                <div className="about_main">
                    
                    <div className="about_grid">
                        <div className="about_body">
                            <p>I'm a Senior Software Engineer with <strong>10+ years of experience</strong> building scalable, high-performance web applications and microservices.</p>
                            <p>My journey — from Business Intelligence Engineering to full-stack cloud development — gives me a rare ability to bridge <strong>data-driven thinking</strong> with modern engineering practices.</p>
                            <p>At SAP Concur, I served <strong>20,000+ enterprise users</strong> across analytics products, led global localization initiatives, and drove security and CI/CD modernization from the ground up.</p>
                            <p>I care deeply about clean architecture, mentoring teammates, and building things that last.</p>
                        </div>
                        <div className="about_highlights">
                            <div className="hi">
                                <div className="hi_label">Location</div>
                                <div className="hi_val">Seattle, Washington</div>
                            </div>
                            <div className="hi">
                                <div className="hi_label">Education</div>
                                <div className="hi_val">M.S. Computer Science · Texas Tech University<br/>B.E. Information Technology · Andhra University</div>
                            </div>
                            <div className="hi">
                                <div className="hi_label">Specialization</div>
                                <div className="hi_val">React · Node.js · AWS · Analytics · Microservices</div>
                            </div>
                            <div className="hi">
                                <div className="hi_label">Experience</div>
                                <div className="hi_val">SAP Concur · Ironside Group</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About